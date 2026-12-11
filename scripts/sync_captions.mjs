import fs from "node:fs";
import path from "node:path";

const storyboard = JSON.parse(fs.readFileSync(path.resolve("storyboard.json"), "utf8"));
const phrases = [];

for (const scene of storyboard.scenes) {
  const words = scene.vo.split(/\s+/).filter(Boolean);
  // Split into 1-2 line chunks (~6-8 words per caption phrase)
  const chunkSize = 7;
  const numChunks = Math.ceil(words.length / chunkSize);
  const sceneStart = scene.startSec + 0.2;
  const sceneDur = Math.max(1.5, scene.endSec - scene.startSec - 0.35);
  const chunkDur = sceneDur / numChunks;

  for (let c = 0; c < numChunks; c++) {
    const slice = words.slice(c * chunkSize, (c + 1) * chunkSize);
    const pStart = sceneStart + c * chunkDur;
    const pEnd = pStart + chunkDur;
    const wDur = chunkDur / slice.length;

    phrases.push({
      startSec: Number(pStart.toFixed(2)),
      endSec: Number(pEnd.toFixed(2)),
      words: slice.map((w, idx) => ({
        word: w,
        startSec: Number((pStart + idx * wDur).toFixed(2)),
        endSec: Number((pStart + (idx + 1) * wDur).toFixed(2)),
      })),
    });
  }
}

const outPath = path.resolve("src/data/captions.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(phrases, null, 2));
console.log(`Wrote ${phrases.length} synced caption phrases -> ${outPath}`);
