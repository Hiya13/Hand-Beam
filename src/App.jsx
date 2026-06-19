import { useRef } from "react";

import Webcam from "./components/Webcam";
import useHandTracking from "./hooks/useHandTracking";

import EnergyBeam from "./components/EnergyBeam";
import LightningBeam from "./components/LightningBeam";

import { Canvas } from "@react-three/fiber";

import {
  EffectComposer,
  Bloom,
} from "@react-three/postprocessing";

export default function App() {
  const videoRef = useRef();

  useHandTracking(videoRef);

  return (
    <>
      <Webcam videoRef={videoRef} />

      <Canvas
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
        }}
        camera={{
          position: [0, 0, 30],
          fov: 50,
        }}
      >
        <ambientLight intensity={5} />

        <EnergyBeam />
        <LightningBeam />

        <EffectComposer>
          <Bloom
            intensity={2}
            luminanceThreshold={0.4}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>
      </Canvas>
    </>
  );
}