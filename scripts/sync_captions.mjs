import fs from "node:fs";
import path from "node:path";

const timing = JSON.parse(fs.readFileSync(path.resolve("src/data/timing.json"), "utf8"));
const fps = timing.fps || 30;
const phrases = [];

for (const scene of timing.scenes) {
  const words = scene.vo.split(/\s+/).filter(Boolean);
  const chunkSize = 7;
  const numChunks = Math.ceil(words.length / chunkSize);

  const voStartSec = (scene.startFrame + scene.voOffsetFrames) / fps;
  const totalChars = words.reduce((acc, w) => acc + w.length, 0) || 1;

  // Distribute word durations proportionally by character length so captions stay locked to speech
  let tCursor = voStartSec;
  const timedWords = words.map((w) => {
    const wDur = (w.length / totalChars) * scene.voDurationSec;
    const obj = {
      word: w,
      startSec: Number(tCursor.toFixed(3)),
      endSec: Number((tCursor + wDur).toFixed(3)),
    };
    tCursor += wDur;
    return obj;
  });

  for (let c = 0; c < numChunks; c++) {
    const slice = timedWords.slice(c * chunkSize, (c + 1) * chunkSize);
    phrases.push({
      startSec: slice[0].startSec,
      endSec: slice[slice.length - 1].endSec,
      words: slice,
    });
  }
}

const outPath = path.resolve("src/data/captions.json");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(phrases, null, 2));
console.log(`Wrote ${phrases.length} audio-locked caption phrases -> ${outPath}`);
