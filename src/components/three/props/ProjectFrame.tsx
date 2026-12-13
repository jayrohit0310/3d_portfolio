import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { PROJECTS_CONTENT, type ProjectItem } from "../../../data/content";
import { damp } from "../../../utils/math";
import { PropStage } from "./PropStage";

interface ProjectFrameProps {
  progress: number;
  activeProjectIndex: number;
  reducedMotion: boolean;
}

const ACCENT_CYCLE = ["#6d28d9", "#b8f227", "#ec4899"];

function createProjectScreenTexture(
  project: ProjectItem,
  total: number,
  accentColor: string,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Soft dark-slate screen background
    ctx.fillStyle = "#111827";
    ctx.fillRect(0, 0, 1024, 640);

    // Subtle accent glow block
    ctx.fillStyle = accentColor;
    ctx.globalAlpha = 0.16;
    ctx.beginPath();
    ctx.roundRect(48, 48, 928, 544, 36);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Top badge
    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.roundRect(84, 88, 136, 44, 22);
    ctx.fill();

    ctx.fillStyle = accentColor === "#b8f227" ? "#111216" : "#ffffff";
    ctx.font = "700 22px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${project.indexLabel} / 0${total}`, 152, 111);

    // Status pill
    ctx.fillStyle = "rgba(255,255,255,0.1)";
    ctx.beginPath();
    ctx.roundRect(700, 88, 240, 44, 22);
    ctx.fill();
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "600 18px 'JetBrains Mono', monospace";
    ctx.fillText(project.status, 820, 111);

    // Title
    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 44px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    const titleText =
      project.title.length > 34
        ? `${project.title.slice(0, 34)}…`
        : project.title;
    ctx.fillText(titleText, 84, 190);

    // Subtitle
    ctx.fillStyle = accentColor === "#b8f227" ? "#b8f227" : "#c4b5fd";
    ctx.font = "600 24px 'JetBrains Mono', monospace";
    ctx.fillText(project.subtitle, 84, 256);

    // Decorative preview bars
    const barWidths = [560, 420, 640];
    barWidths.forEach((w, i) => {
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.beginPath();
      ctx.roundRect(84, 340 + i * 38, w, 18, 9);
      ctx.fill();
    });

    // Tags at bottom
    let tagX = 84;
    project.tags.forEach((tag) => {
      const width = Math.max(110, tag.length * 14 + 36);
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.beginPath();
      ctx.roundRect(tagX, 504, width, 40, 12);
      ctx.fill();
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "600 18px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tag, tagX + width / 2, 525);
      tagX += width + 16;
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function ProjectFrame({
  progress,
  activeProjectIndex,
  reducedMotion,
}: ProjectFrameProps) {
  const frameRef = useRef<THREE.Group>(null);
  const flipTargetRef = useRef(0);
  const items = PROJECTS_CONTENT.items;
  const safeIndex = Math.max(0, Math.min(items.length - 1, activeProjectIndex));

  const textures = useMemo(
    () =>
      items.map((item, idx) =>
        createProjectScreenTexture(
          item,
          items.length,
          ACCENT_CYCLE[idx % ACCENT_CYCLE.length],
        ),
      ),
    [items],
  );

  // Subtle tilt pulse when switching projects
  useEffect(() => {
    if (!reducedMotion) {
      flipTargetRef.current += Math.PI * 0.08;
    }
  }, [safeIndex, reducedMotion]);

  useFrame((state, delta) => {
    const group = frameRef.current;
    if (!group) return;
    const baseRotY = -0.18;
    const floatY = reducedMotion
      ? 1.08
      : 1.08 + Math.sin(state.clock.elapsedTime * 1.3) * 0.03;

    flipTargetRef.current = damp(flipTargetRef.current, 0, 7, delta);
    group.position.y = floatY;
    group.rotation.y = baseRotY + flipTargetRef.current;
  });

  return (
    <PropStage sectionIndex={4} progress={progress} reducedMotion={reducedMotion}>
      <group ref={frameRef} position={[-0.08, 1.08, 0.15]} rotation={[0, -0.18, 0]}>
        {/* Rounded outer bezel */}
        <RoundedBox
          args={[2.05, 1.32, 0.1]}
          radius={0.09}
          smoothness={5}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#e7e5df" roughness={0.42} />
        </RoundedBox>

        {/* Inner screen plane */}
        <mesh position={[0, 0, 0.055]}>
          <planeGeometry args={[1.86, 1.14]} />
          <meshBasicMaterial map={textures[safeIndex]} />
        </mesh>
      </group>
    </PropStage>
  );
}
