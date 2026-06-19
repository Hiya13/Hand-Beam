import { useMemo } from "react";
import { Line } from "@react-three/drei";
import { useHandStore } from "../store/handStore";

export default function LightningBeam() {
  const left = useHandStore((s) => s.leftHand);
  const right = useHandStore((s) => s.rightHand);

  const { beam1, beam2 } = useMemo(() => {
    if (!left || !right)
      return {
        beam1: [],
        beam2: [],
      };

    const distance = Math.sqrt(
      (left[0] - right[0]) ** 2 +
      (left[1] - right[1]) ** 2 +
      (left[2] - right[2]) ** 2
    );

    const waveAmount = Math.min(distance * 0.15, 1.5);

    const p1 = [];
    const p2 = [];

    for (let i = 0; i <= 40; i++) {
      const t = i / 40;

      const baseX =
        left[0] + (right[0] - left[0]) * t;

      const baseY =
        left[1] + (right[1] - left[1]) * t;

      const baseZ =
        left[2] + (right[2] - left[2]) * t;

      p1.push([
        baseX +
          Math.sin(i * 2.3) * waveAmount,
        baseY +
          Math.cos(i * 2.3) * waveAmount,
        baseZ,
      ]);

      p2.push([
        baseX +
          Math.cos(i * 2.8) *
            waveAmount *
            0.7,
        baseY +
          Math.sin(i * 2.8) *
            waveAmount *
            0.7,
        baseZ,
      ]);
    }

    return {
      beam1: p1,
      beam2: p2,
    };
  }, [left, right]);

  if (!left || !right) return null;

  return (
    <>
      {/* Outer Glow */}
      <Line
        points={beam1}
        color="#00ffff"
        lineWidth={6}
      />

      {/* Beam Body */}
      <Line
        points={beam1}
        color="#7df9ff"
        lineWidth={4}
      />

      {/* White Core */}
      <Line
        points={beam1}
        color="white"
        lineWidth={2}
      />

      {/* Secondary Lightning Strand */}
      <Line
        points={beam2}
        color="#00ffff"
        lineWidth={2}
      />
    </>
  );
}