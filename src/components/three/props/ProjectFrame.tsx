import { RoundedBox } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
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

function drawRoundedImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
) {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = (img.height - sh) / 2;
  }

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.clip();
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  ctx.restore();
}

function drawProceduralScreen(
  ctx: CanvasRenderingContext2D,
  project: ProjectItem,
  total: number,
  accentColor: string,
) {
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

  // Status pill (auto-fit text)
  const shortStatus =
    project.status.length > 20
      ? `${project.status.slice(0, 19)}…`
      : project.status;
  ctx.font = "600 18px 'JetBrains Mono', monospace";
  const statusWidth = Math.min(320, Math.max(160, ctx.measureText(shortStatus).width + 44));
  const statusX = 940 - statusWidth;
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.beginPath();
  ctx.roundRect(statusX, 88, statusWidth, 44, 22);
  ctx.fill();
  ctx.fillStyle = "#e2e8f0";
  ctx.fillText(shortStatus, statusX + statusWidth / 2, 111);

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
  const subtitleText =
    project.subtitle.length > 52
      ? `${project.subtitle.slice(0, 52)}…`
      : project.subtitle;
  ctx.fillText(subtitleText, 84, 256);

  // Decorative preview bars
  const barWidths = [560, 420, 640];
  barWidths.forEach((w, i) => {
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath();
    ctx.roundRect(84, 340 + i * 38, w, 18, 9);
    ctx.fill();
  });

  // Tags at bottom (clip before overflowing right margin)
  let tagX = 84;
  for (const tag of project.tags) {
    const width = Math.max(100, tag.length * 13 + 32);
    if (tagX + width > 940) break;
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath();
    ctx.roundRect(tagX, 504, width, 40, 12);
    ctx.fill();
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 18px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(tag, tagX + width / 2, 525);
    tagX += width + 14;
  }
}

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
    drawProceduralScreen(ctx, project, total, accentColor);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  if (ctx && project.screenshot) {
    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = "#0b1120";
      ctx.fillRect(0, 0, 1024, 640);

      // Framed project screenshot (2:1 viewport matches uploaded screenshots)
      drawRoundedImageCover(ctx, img, 24, 24, 976, 488, 22);

      // Subtle border around screenshot
      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(24, 24, 976, 488, 22);
      ctx.stroke();

      // Bottom info bar
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.roundRect(24, 540, 118, 44, 22);
      ctx.fill();

      ctx.fillStyle = accentColor === "#b8f227" ? "#111216" : "#ffffff";
      ctx.font = "700 20px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${project.indexLabel} / 0${total}`, 83, 563);

      // Project title
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 28px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      const titleText =
        project.title.length > 36
          ? `${project.title.slice(0, 36)}…`
          : project.title;
      ctx.fillText(titleText, 162, 563);

      // Compact status pill on the right
      const shortStatus =
        project.status.toLowerCase().includes("completed")
          ? "Completed"
          : project.status.length > 16
            ? `${project.status.slice(0, 15)}…`
            : project.status;
      ctx.font = "600 17px 'JetBrains Mono', monospace";
      const pillW = Math.max(130, ctx.measureText(shortStatus).width + 36);
      const pillX = 1000 - pillW;
      ctx.fillStyle = "rgba(255,255,255,0.1)";
      ctx.beginPath();
      ctx.roundRect(pillX, 542, pillW, 40, 20);
      ctx.fill();
      ctx.fillStyle = "#e2e8f0";
      ctx.textAlign = "center";
      ctx.fillText(shortStatus, pillX + pillW / 2, 563);

      tex.needsUpdate = true;
    };
    img.src = project.screenshot;
  }

  return tex;
}

export function ProjectFrame({
  progress,
  activeProjectIndex,
  reducedMotion,
}: ProjectFrameProps) {
  const frameRef = useRef<THREE.Group>(null);
  const flipTargetRef = useRef(0);
  const { size } = useThree();
  const isDesktop = size.width >= 1024;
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
      <group
        ref={frameRef}
        visible={isDesktop}
        position={[-0.48, 1.05, 0.15]}
        rotation={[0, -0.14, 0]}
        scale={0.92}
      >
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
