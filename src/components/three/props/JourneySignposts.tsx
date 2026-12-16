import { RoundedBox } from "@react-three/drei";
import { JOURNEY_CONTENT } from "../../../data/content";
import { PropStage } from "./PropStage";

interface JourneySignpostsProps {
  progress: number;
  reducedMotion: boolean;
}

const ACCENT_HEX: Record<"purple" | "lime" | "pink", string> = {
  purple: "#7c3aed",
  lime: "#b8f227",
  pink: "#ec4899",
};

export function JourneySignposts({
  progress,
  reducedMotion,
}: JourneySignpostsProps) {
  const items = JOURNEY_CONTENT.items;

  return (
    <PropStage sectionIndex={5} progress={progress} reducedMotion={reducedMotion}>
      <group position={[0, 0, -0.15]}>
        {/* Horizontal purple timeline rail */}
        <RoundedBox
          args={[3.6, 0.05, 0.08]}
          radius={0.02}
          smoothness={3}
          position={[0, 0.04, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#6d28d9" roughness={0.4} />
        </RoundedBox>

        {/* Milestone nodes & signposts */}
        {items.map((item, idx) => {
          const step = items.length > 1 ? 2.4 / (items.length - 1) : 0;
          const x = items.length > 1 ? -1.2 + idx * step : 0;
          const color = ACCENT_HEX[item.accent];
          return (
            <group key={item.id} position={[x, 0, 0]}>
              {/* Rail node sphere */}
              <mesh position={[0, 0.06, 0]} castShadow>
                <sphereGeometry args={[0.09, 16, 16]} />
                <meshStandardMaterial color={color} roughness={0.35} />
              </mesh>

              {/* Signpost pole */}
              <mesh position={[0, 0.52, -0.25]} castShadow>
                <cylinderGeometry args={[0.022, 0.025, 0.95, 12]} />
                <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
              </mesh>

              {/* Rounded diamond signpost */}
              <RoundedBox
                args={[0.32, 0.32, 0.1]}
                radius={0.06}
                smoothness={4}
                position={[0, 1.05, -0.25]}
                rotation={[0, 0, Math.PI / 4]}
                castShadow
              >
                <meshStandardMaterial color={color} roughness={0.38} />
              </RoundedBox>
            </group>
          );
        })}
      </group>
    </PropStage>
  );
}
