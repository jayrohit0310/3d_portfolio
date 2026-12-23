import { RoundedBox } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { PropStage } from "./PropStage";

interface FloatingIconsProps {
  progress: number;
  reducedMotion: boolean;
}

export function FloatingIcons({ progress, reducedMotion }: FloatingIconsProps) {
  const skillsOrbitRef = useRef<THREE.Group>(null);
  const aiOrbitRef = useRef<THREE.Group>(null);
  const { size } = useThree();
  const isMobile = size.width < 768;
  const orbitX = isMobile ? -0.55 : -1.35;

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (skillsOrbitRef.current) {
      skillsOrbitRef.current.position.y = 1.45 + Math.sin(t * 1.5) * 0.07;
      skillsOrbitRef.current.rotation.y = Math.sin(t * 0.6) * 0.25;
    }
    if (aiOrbitRef.current) {
      aiOrbitRef.current.position.y = 1.48 + Math.cos(t * 1.6) * 0.07;
      aiOrbitRef.current.rotation.y = t * 0.35;
    }
  });

  return (
    <>
      {/* Section 2: Skills floating rounded chart & code blocks */}
      <PropStage sectionIndex={2} progress={progress} reducedMotion={reducedMotion}>
        <group ref={skillsOrbitRef} position={[orbitX, 1.45, 0.35]}>
          {/* Rounded bar chart trio */}
          <RoundedBox args={[0.14, 0.28, 0.14]} radius={0.04} position={[-0.22, -0.06, 0]} castShadow>
            <meshStandardMaterial color="#6d28d9" roughness={0.4} />
          </RoundedBox>
          <RoundedBox args={[0.14, 0.44, 0.14]} radius={0.04} position={[-0.03, 0.02, 0.06]} castShadow>
            <meshStandardMaterial color="#b8f227" roughness={0.4} />
          </RoundedBox>
          <RoundedBox args={[0.14, 0.34, 0.14]} radius={0.04} position={[0.16, -0.03, -0.04]} castShadow>
            <meshStandardMaterial color="#ec4899" roughness={0.4} />
          </RoundedBox>

          {/* Floating rounded node ring */}
          <mesh position={[0.25, 0.32, 0.1]} rotation={[0.6, 0.4, 0]} castShadow>
            <torusGeometry args={[0.14, 0.045, 16, 28]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.35} />
          </mesh>
        </group>
      </PropStage>

      {/* Section 3: AI Toolkit floating sparkle & bot/orb shapes */}
      <PropStage sectionIndex={3} progress={progress} reducedMotion={reducedMotion}>
        <group ref={aiOrbitRef} position={[orbitX, 1.48, 0.4]}>
          {/* Central AI crystal/orb */}
          <mesh position={[0, 0.05, 0]} castShadow>
            <octahedronGeometry args={[0.2, 1]} />
            <meshStandardMaterial color="#8b5cf6" roughness={0.3} metalness={0.1} />
          </mesh>
          {/* Orbiting accent spheres */}
          <mesh position={[-0.32, 0.22, 0.1]} castShadow>
            <sphereGeometry args={[0.1, 18, 18]} />
            <meshStandardMaterial color="#b8f227" roughness={0.4} />
          </mesh>
          <mesh position={[0.32, -0.08, 0.12]} castShadow>
            <sphereGeometry args={[0.11, 18, 18]} />
            <meshStandardMaterial color="#ec4899" roughness={0.4} />
          </mesh>
          <RoundedBox args={[0.22, 0.22, 0.22]} radius={0.06} position={[0.18, 0.3, -0.1]} rotation={[0.4, 0.6, 0.2]} castShadow>
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </RoundedBox>
        </group>
      </PropStage>
    </>
  );
}
