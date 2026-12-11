import React from "react";
import { Composition } from "remotion";
import { VitalityVideo } from "./VitalityVideo";
import timing from "./data/timing.json";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VitalityReels"
        component={VitalityVideo}
        durationInFrames={timing.totalFrames}
        fps={timing.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="VitalityYouTube"
        component={VitalityVideo}
        durationInFrames={timing.totalFrames}
        fps={timing.fps}
        width={1920}
        height={1080}
      />
    </>
  );
};
