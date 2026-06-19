import { Sphere } from "@react-three/drei";
import { useHandStore } from "../store/handStore";

export default function EnergyBeam() {
  const left = useHandStore((s) => s.leftHand);
  const right = useHandStore((s) => s.rightHand);

  return (
    <>
      {left && (
        <Sphere position={left} args={[0.25]}>
          <meshStandardMaterial
            color="white"
            emissive="#00ffff"
            emissiveIntensity={5}
          />
        </Sphere>
      )}

      {right && (
        <Sphere position={right} args={[0.25]}>
          <meshStandardMaterial
            color="white"
            emissive="#00ffff"
            emissiveIntensity={5}
          />
        </Sphere>
      )}
    </>
  );
}