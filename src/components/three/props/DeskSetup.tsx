import { RoundedBox } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";
import { PropStage } from "./PropStage";

interface DeskSetupProps {
  progress: number;
  reducedMotion: boolean;
}

function createMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 512, 256);

    // Top bar dots
    ctx.fillStyle = "#ec4899";
    ctx.beginPath();
    ctx.arc(24, 22, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#b8f227";
    ctx.beginPath();
    ctx.arc(42, 22, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#8b5cf6";
    ctx.beginPath();
    ctx.arc(60, 22, 5, 0, Math.PI * 2);
    ctx.fill();

    // Left code lines
    const lineWidths = [120, 160, 95, 145, 110, 150];
    lineWidths.forEach((w, i) => {
      ctx.fillStyle = i % 2 === 0 ? "#8b5cf6" : "#475569";
      ctx.fillRect(28, 52 + i * 26, w, 10);
    });

    // Right analytics bars
    const heights = [60, 110, 85, 140, 105];
    const colors = ["#7c3aed", "#b8f227", "#ec4899", "#8b5cf6", "#b8f227"];
    heights.forEach((h, i) => {
      ctx.fillStyle = colors[i];
      ctx.fillRect(255 + i * 44, 210 - h, 28, h);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function DeskSetup({ progress, reducedMotion }: DeskSetupProps) {
  const screenTex = useMemo(() => createMonitorTexture(), []);
  const { size } = useThree();
  const isMobile = size.width < 768;
  const deskX = isMobile ? -1.45 * 0.28 : -1.45;

  return (
    <PropStage sectionIndex={1} progress={progress} reducedMotion={reducedMotion}>
      <group position={[deskX, 0, -0.15]} rotation={[0, Math.PI - 0.55, 0]}>
        {/* Tabletop */}
        <RoundedBox
          args={[1.45, 0.06, 0.72]}
          radius={0.025}
          smoothness={4}
          position={[0, 0.74, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#f8fafc" roughness={0.45} />
        </RoundedBox>

        {/* Desk legs */}
        {[
          [-0.62, 0.37, -0.28],
          [0.62, 0.37, -0.28],
          [-0.62, 0.37, 0.28],
          [0.62, 0.37, 0.28],
        ].map((pos, i) => (
          <mesh
            key={i}
            position={pos as [number, number, number]}
            castShadow
          >
            <cylinderGeometry args={[0.025, 0.025, 0.74, 12]} />
            <meshStandardMaterial color="#1e293b" roughness={0.5} />
          </mesh>
        ))}

        {/* Monitor stand + screen */}
        <mesh position={[0, 0.84, 0.14]} castShadow>
          <cylinderGeometry args={[0.03, 0.04, 0.2, 12]} />
          <meshStandardMaterial color="#334155" roughness={0.45} />
        </mesh>
        <RoundedBox
          args={[0.96, 0.52, 0.04]}
          radius={0.02}
          smoothness={4}
          position={[0, 1.12, 0.14]}
          castShadow
        >
          <meshStandardMaterial color="#18181b" roughness={0.4} />
        </RoundedBox>
        <mesh position={[0, 1.12, 0.115]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.88, 0.44]} />
          <meshBasicMaterial map={screenTex} />
        </mesh>

        {/* Keyboard & Mug */}
        <RoundedBox
          args={[0.42, 0.02, 0.15]}
          radius={0.008}
          smoothness={3}
          position={[0, 0.78, -0.14]}
          castShadow
        >
          <meshStandardMaterial color="#6d28d9" roughness={0.45} />
        </RoundedBox>
        <mesh position={[0.48, 0.82, -0.08]} castShadow>
          <cylinderGeometry args={[0.045, 0.04, 0.1, 16]} />
          <meshStandardMaterial color="#ec4899" roughness={0.4} />
        </mesh>

        {/* Office / Gaming Chair under seated avatar */}
        <group position={[0, 0, -0.55]}>
          {/* 5-star caster base */}
          {[0, 1, 2, 3, 4].map((idx) => {
            const angle = (idx * Math.PI * 2) / 5;
            return (
              <group key={idx} rotation={[0, angle, 0]}>
                <mesh position={[0, 0.06, 0.16]} rotation={[0.14, 0, 0]} castShadow>
                  <boxGeometry args={[0.045, 0.035, 0.32]} />
                  <meshStandardMaterial color="#1e293b" roughness={0.45} />
                </mesh>
                <mesh position={[0, 0.028, 0.3]} rotation={[0, 0, Math.PI / 2]} castShadow>
                  <cylinderGeometry args={[0.028, 0.028, 0.03, 12]} />
                  <meshStandardMaterial color="#0f172a" roughness={0.5} />
                </mesh>
              </group>
            );
          })}

          {/* Gas-lift column */}
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.035, 0.04, 0.36, 14]} />
            <meshStandardMaterial color="#0f172a" roughness={0.4} />
          </mesh>

          {/* Seat cushion */}
          <RoundedBox
            args={[0.52, 0.09, 0.5]}
            radius={0.035}
            smoothness={4}
            position={[0, 0.43, 0.02]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#18181b" roughness={0.55} />
          </RoundedBox>

          {/* Backrest */}
          <RoundedBox
            args={[0.46, 0.66, 0.08]}
            radius={0.035}
            smoothness={4}
            position={[0, 0.78, -0.22]}
            rotation={[-0.08, 0, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#18181b" roughness={0.55} />
          </RoundedBox>
          {/* Subtle purple accent strip on backrest */}
          <RoundedBox
            args={[0.36, 0.04, 0.02]}
            radius={0.01}
            smoothness={3}
            position={[0, 0.96, -0.27]}
            rotation={[-0.08, 0, 0]}
          >
            <meshStandardMaterial color="#7c3aed" roughness={0.4} />
          </RoundedBox>

          {/* Armrests */}
          {[-0.28, 0.28].map((armX) => (
            <group key={armX} position={[armX, 0.56, -0.02]}>
              <mesh position={[0, -0.06, 0]} castShadow>
                <cylinderGeometry args={[0.02, 0.02, 0.14, 10]} />
                <meshStandardMaterial color="#334155" roughness={0.45} />
              </mesh>
              <RoundedBox
                args={[0.07, 0.035, 0.28]}
                radius={0.015}
                smoothness={3}
                position={[0, 0.02, 0.02]}
                castShadow
              >
                <meshStandardMaterial color="#1e293b" roughness={0.5} />
              </RoundedBox>
            </group>
          ))}
        </group>
      </group>
    </PropStage>
  );
}
