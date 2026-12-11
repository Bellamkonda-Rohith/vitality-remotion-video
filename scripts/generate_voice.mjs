import { GoogleGenAI } from "@google/genai";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const storyboard = JSON.parse(fs.readFileSync(path.resolve("storyboard.json"), "utf8"));
const fullScript = storyboard.scenes.map((s) => s.vo).join(" ");
const outPath = path.resolve("public/audio/voiceover.wav");
fs.mkdirSync(path.dirname(outPath), { recursive: true });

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

async function main() {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (apiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey, apiVersion: "v1beta" });
      const interaction = await ai.interactions.create({
        model: "gemini-3.8-flash-tts",
        input: fullScript,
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
              console.log(`Generated Gemini TTS voiceover -> ${outPath} (${out.length} bytes)`);
              return;
            }
          }
        }
      }
    } catch (err) {
      console.warn("Gemini TTS failed, falling back to edge-tts:", err.message);
    }
  }

  // Fallback: edge-tts CLI
  const tmpMp3 = path.resolve("public/audio/voiceover_tmp.mp3");
  execSync(`edge-tts --voice en-US-AriaNeural --text ${JSON.stringify(fullScript)} --write-media "${tmpMp3}"`, {
    stdio: "inherit",
  });
  execSync(`ffmpeg -y -i "${tmpMp3}" -ar 24000 -ac 1 "${outPath}"`, { stdio: "inherit" });
  fs.unlinkSync(tmpMp3);
  console.log(`Generated edge-tts fallback voiceover -> ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
