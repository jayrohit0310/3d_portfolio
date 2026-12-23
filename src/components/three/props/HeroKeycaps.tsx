import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { PropStage } from "./PropStage";

interface HeroKeycapsProps {
  progress: number;
  reducedMotion: boolean;
}

function createKeycapTexture(
  letter: string,
  bgColor: string,
  textColor: string,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = textColor;
    ctx.font = "800 132px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(letter, 128, 134);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface FloatingKeySpec {
  letter: string;
  position: [number, number, number];
  rotation: [number, number, number];
  bg: string;
  ink: string;
  phase: number;
}

const KEY_SPECS: FloatingKeySpec[] = [
  {
    letter: "J",
    position: [-1.25, 1.45, -0.65],
    rotation: [0.58, 0.32, -0.12],
    bg: "#b8f227",
    ink: "#111216",
    phase: 0,
  },
  {
    letter: "A",
    position: [0.05, 1.82, -0.95],
    rotation: [0.55, -0.06, 0.06],
    bg: "#f8fafc",
    ink: "#111216",
    phase: 1.7,
  },
  {
    letter: "Y",
    position: [1.28, 1.4, -0.6],
    rotation: [0.58, -0.34, 0.12],
    bg: "#ec4899",
    ink: "#ffffff",
    phase: 3.1,
  },
];

export function HeroKeycaps({ progress, reducedMotion }: HeroKeycapsProps) {
  const keyRefs = useRef<(THREE.Group | null)[]>([]);

  const textures = useMemo(
    () => KEY_SPECS.map((k) => createKeycapTexture(k.letter, k.bg, k.ink)),
    [],
  );

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    keyRefs.current.forEach((group, idx) => {
      if (!group) return;
      const spec = KEY_SPECS[idx];
      group.position.y = spec.position[1] + Math.sin(t * 1.4 + spec.phase) * 0.08;
      group.rotation.z = spec.rotation[2] + Math.cos(t * 1.1 + spec.phase) * 0.04;
    });
  });

  return (
    <PropStage sectionIndex={0} progress={progress} reducedMotion={reducedMotion}>
      {/* Purple rounded seat keycap under character */}
      <group position={[0, 0.3, 0]}>
        <RoundedBox
          args={[1.05, 0.28, 1.05]}
          radius={0.1}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#5b21b6" roughness={0.45} />
        </RoundedBox>
        <RoundedBox
          args={[0.88, 0.16, 0.88]}
          radius={0.08}
          smoothness={4}
          position={[0, 0.17, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#7c3aed" roughness={0.4} />
        </RoundedBox>
      </group>

      {/* Floating J A Y keycaps */}
      {KEY_SPECS.map((spec, idx) => (
        <group
          key={spec.letter}
          ref={(el) => {
            keyRefs.current[idx] = el;
          }}
          position={spec.position}
          rotation={spec.rotation}
        >
          <RoundedBox
            args={[0.62, 0.26, 0.62]}
            radius={0.08}
            smoothness={4}
            castShadow
          >
            <meshStandardMaterial color={spec.bg} roughness={0.42} />
          </RoundedBox>
          <mesh position={[0, 0.135, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.44, 0.44]} />
            <meshBasicMaterial map={textures[idx]} transparent />
          </mesh>
        </group>
      ))}
    </PropStage>
  );
}
