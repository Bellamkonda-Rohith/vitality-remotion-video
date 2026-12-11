import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Scene01 } from "./scenes/Scene01";
import { Scene02 } from "./scenes/Scene02";
import { Scene03 } from "./scenes/Scene03";
import { Scene04 } from "./scenes/Scene04";
import { Scene05 } from "./scenes/Scene05";
import { Scene06 } from "./scenes/Scene06";
import { CaptionOverlay } from "./components/CaptionOverlay";
import timing from "./data/timing.json";

const SCENE_COMPONENTS = [Scene01, Scene02, Scene03, Scene04, Scene05, Scene06];

export const VitalityVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const total = timing.totalFrames;

  // Dynamic music envelope: -22 dB (~0.08) under VO, swelling briefly at scene transitions
  const transitionFrames = timing.scenes.slice(1).map((s) => s.startFrame);
  let musicVol = 0.08;
  for (const tf of transitionFrames) {
    if (Math.abs(frame - tf) <= 12) {
      musicVol = 0.16;
      break;
    }
  }
  if (frame > total - 45) {
    musicVol = interpolate(frame, [total - 45, total], [0.1, 0], { extrapolateRight: "clamp" });
  }

  return (
    <AbsoluteFill>
      {timing.scenes.map((scene, idx) => {
        const Comp = SCENE_COMPONENTS[idx];
        return (
          <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationFrames}>
            <Comp />
            <Sequence from={scene.voOffsetFrames}>
              <Audio src={staticFile(scene.audioFile)} volume={1.0} />
            </Sequence>
            {idx > 0 && (
              <Sequence from={0} durationInFrames={35}>
                <Audio
                  src={staticFile(idx === 4 ? "sfx/deep_sub_swell.wav" : "sfx/paper_whoosh.wav")}
                  volume={idx === 4 ? 0.17 : 0.13}
                />
              </Sequence>
            )}
          </Sequence>
        );
      })}

      {/* Hook click & orb pop */}
      <Sequence from={10} durationInFrames={25}>
        <Audio src={staticFile("sfx/soft_mouse_click.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={26} durationInFrames={25}>
        <Audio src={staticFile("sfx/crisp_ui_pop.wav")} volume={0.14} />
      </Sequence>

      <CaptionOverlay />

      {/* Dynamic Music Bed */}
      <Audio src={staticFile("music/bed.mp3")} volume={musicVol} />
    </AbsoluteFill>
  );
};
