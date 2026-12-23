import { RoundedBox } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { PropStage } from "./PropStage";

interface ContactKeycapProps {
  progress: number;
  reducedMotion: boolean;
}

export function ContactKeycap({ progress, reducedMotion }: ContactKeycapProps) {
  const { size } = useThree();
  const isMobile = size.width < 768;
  const x = isMobile ? 1.05 * 0.28 : 1.05;

  return (
    <PropStage sectionIndex={6} progress={progress} reducedMotion={reducedMotion}>
      <group position={[x, 0.12, 0.1]} rotation={[0, -0.35, 0]}>
        {/* Lime keycap base */}
        <RoundedBox
          args={[1.2, 0.28, 1.05]}
          radius={0.1}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#94cf16" roughness={0.45} />
        </RoundedBox>
        {/* Lime keycap top */}
        <RoundedBox
          args={[1.02, 0.16, 0.88]}
          radius={0.08}
          smoothness={4}
          position={[0, 0.16, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#b8f227" roughness={0.4} />
        </RoundedBox>

        {/* Small pink/purple accent prop on the corner */}
        <RoundedBox
          args={[0.24, 0.08, 0.18]}
          radius={0.025}
          smoothness={3}
          position={[0.36, 0.28, 0.22]}
          rotation={[0, 0.25, 0]}
          castShadow
        >
          <meshStandardMaterial color="#ec4899" roughness={0.4} />
        </RoundedBox>
      </group>
    </PropStage>
  );
}
