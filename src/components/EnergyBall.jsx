import { Sphere } from "@react-three/drei";
import { useHandStore } from "../store/handStore";

export default function EnergyBall() {
  const left = useHandStore((s) => s.leftHand);
  const right = useHandStore((s) => s.rightHand);

  if (!left || !right) return null;

  const center = [
    (left[0] + right[0]) / 2,
    (left[1] + right[1]) / 2,
    (left[2] + right[2]) / 2,
  ];

  const distance = Math.sqrt(
    (left[0] - right[0]) ** 2 +
    (left[1] - right[1]) ** 2 +
    (left[2] - right[2]) ** 2
  );

  return (
    <Sphere
      position={center}
      scale={Math.max(distance * 0.6, 1)}
    >
      <meshStandardMaterial
        color="#ffffff"
        emissive="#00ffff"
        emissiveIntensity={20}
      />
    </Sphere>
  );
}