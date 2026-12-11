import React from "react";
import { Composition } from "remotion";
import { VitalityVideo } from "./VitalityVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VitalityReels"
        component={VitalityVideo}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VitalityYouTube"
        component={VitalityVideo}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
