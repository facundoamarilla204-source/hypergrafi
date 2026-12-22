import { Composition } from "remotion";
import { FitAdmiPromo } from "./FitAdmiPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FitAdmiPromo"
        component={FitAdmiPromo}
        durationInFrames={750}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
