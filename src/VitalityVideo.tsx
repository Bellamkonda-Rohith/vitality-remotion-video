import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Scene01 } from "./scenes/Scene01";
import { Scene02 } from "./scenes/Scene02";
import { Scene03 } from "./scenes/Scene03";
import { Scene04 } from "./scenes/Scene04";
import { Scene05 } from "./scenes/Scene05";
import { Scene06 } from "./scenes/Scene06";
import { CaptionOverlay } from "./components/CaptionOverlay";
import { SOUND_MAP } from "./audio/soundMap";

export const VitalityVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic music envelope: -22 dB (~0.08) under VO, swelling to -14 dB (~0.20) on transitions
  const musicVol = interpolate(
    frame,
    [0, 15, 75, 95, 290, 310, 770, 790, 1250, 1275, 1580, 1605, 1740, 1800],
    [0.16, 0.08, 0.08, 0.06, 0.07, 0.14, 0.08, 0.16, 0.08, 0.19, 0.10, 0.18, 0.12, 0.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={90}>
        <Scene01 />
      </Sequence>
      <Sequence from={90} durationInFrames={210}>
        <Scene02 />
      </Sequence>
      <Sequence from={300} durationInFrames={480}>
        <Scene03 />
      </Sequence>
      <Sequence from={780} durationInFrames={480}>
        <Scene04 />
      </Sequence>
      <Sequence from={1260} durationInFrames={330}>
        <Scene05 />
      </Sequence>
      <Sequence from={1590} durationInFrames={210}>
        <Scene06 />
      </Sequence>

      <CaptionOverlay />

      {/* Voiceover */}
      <Sequence from={6}>
        <Audio src={staticFile("audio/voiceover.wav")} volume={1.0} />
      </Sequence>

      {/* Dynamic Music Bed */}
      <Audio src={staticFile("music/bed.mp3")} volume={musicVol} />

      {/* Frame-accurate CC0 Human/Mechanical Foley SFX */}
      {SOUND_MAP.map((sfx) => (
        <Sequence key={sfx.id} from={sfx.frame} durationInFrames={45}>
          <Audio src={staticFile(sfx.file)} volume={sfx.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
