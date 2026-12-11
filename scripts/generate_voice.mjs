import { GoogleGenAI } from "@google/genai";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const storyboard = JSON.parse(fs.readFileSync(path.resolve("storyboard.json"), "utf8"));
const audioDir = path.resolve("public/audio");
fs.mkdirSync(audioDir, { recursive: true });

function wrapPcmAsWav(pcmBuffer, sampleRate = 24000, channels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([header, pcmBuffer]);
}

function getWavDurationSec(filePath) {
  try {
    const out = execSync(
      `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${filePath}"`,
      { encoding: "utf8" }
    ).trim();
    const d = parseFloat(out);
    if (!Number.isNaN(d) && d > 0) return d;
  } catch {}
  const bytes = fs.statSync(filePath).size - 44;
  return bytes / (24000 * 2);
}

async function synthClip(ai, text, outPath) {
  if (ai) {
    try {
      const interaction = await ai.interactions.create({
        model: "gemini-3.8-flash-tts",
        input: text,
        response_modalities: ["audio"],
        generation_config: {
          speech_config: [{ voice: "Kore", language: "en-US" }],
        },
      });
      for (const step of interaction.steps || []) {
        if (step.type === "model_output") {
          for (const content of step.content || []) {
            if (content.type === "audio" && content.data) {
              const raw = Buffer.from(content.data, "base64");
              const isWav = raw.slice(0, 4).toString("ascii") === "RIFF";
              const out = isWav ? raw : wrapPcmAsWav(raw, 24000, 1, 16);
              fs.writeFileSync(outPath, out);
              return;
            }
          }
        }
      }
    } catch (err) {
      console.warn("Gemini TTS failed for clip, falling back to edge-tts:", err.message);
    }
  }
  const tmpMp3 = outPath.replace(/\.wav$/, ".mp3");
  execSync(`edge-tts --voice en-US-AriaNeural --text ${JSON.stringify(text)} --write-media "${tmpMp3}"`, {
    stdio: "inherit",
  });
  execSync(`ffmpeg -y -i "${tmpMp3}" -ar 24000 -ac 1 "${outPath}"`, { stdio: "inherit" });
  fs.unlinkSync(tmpMp3);
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey, apiVersion: "v1beta" }) : null;
  const fps = 30;
  let cursorFrame = 0;
  const timingScenes = [];

  for (let i = 0; i < storyboard.scenes.length; i++) {
    const s = storyboard.scenes[i];
    const fileName = `vo_0${i + 1}.wav`;
    const outPath = path.join(audioDir, fileName);
    await synthClip(ai, s.vo, outPath);
    const voDurationSec = getWavDurationSec(outPath);
    // 4 frames pre-roll + exact VO + 12 frames breathing room after VO finishes
    const voOffsetFrames = 4;
    const durationFrames = Math.ceil(voDurationSec * fps) + voOffsetFrames + 12;

    timingScenes.push({
      id: s.id,
      audioFile: `audio/${fileName}`,
      startFrame: cursorFrame,
      durationFrames,
      voOffsetFrames,
      voDurationSec: Number(voDurationSec.toFixed(3)),
      vo: s.vo,
    });
    console.log(`${s.id}: start=${cursorFrame}f, dur=${durationFrames}f (VO=${voDurationSec.toFixed(2)}s)`);
    cursorFrame += durationFrames;
  }

  const timing = { fps, totalFrames: cursorFrame, scenes: timingScenes };
  const timingPath = path.resolve("src/data/timing.json");
  fs.mkdirSync(path.dirname(timingPath), { recursive: true });
  fs.writeFileSync(timingPath, JSON.stringify(timing, null, 2));
  console.log(`Wrote exact per-scene timing -> ${timingPath} (total=${cursorFrame}f / ${(cursorFrame / fps).toFixed(2)}s)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
