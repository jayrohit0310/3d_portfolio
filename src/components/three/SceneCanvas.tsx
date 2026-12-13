import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import type { ThemeMode } from "../../data/content";
import { CameraRig } from "./CameraRig";
import { Character } from "./Character";
import { ContactKeycap } from "./props/ContactKeycap";
import { DeskSetup } from "./props/DeskSetup";
import { FloatingIcons } from "./props/FloatingIcons";
import { HeroKeycaps } from "./props/HeroKeycaps";
import { JourneySignposts } from "./props/JourneySignposts";
import { ProjectFrame } from "./props/ProjectFrame";
import { SceneEnvironment } from "./SceneEnvironment";

interface SceneCanvasProps {
  progress: number;
  activeSectionIndex: number;
  activeProjectIndex: number;
  theme: ThemeMode;
  reducedMotion: boolean;
}

export default function SceneCanvas({
  progress,
  activeSectionIndex,
  activeProjectIndex,
  theme,
  reducedMotion,
}: SceneCanvasProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 1.45, 4.2], fov: 40, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <SceneEnvironment theme={theme} />
        <CameraRig progress={progress} reducedMotion={reducedMotion} />
        <Suspense fallback={null}>
          <Character
            progress={progress}
            activeSectionIndex={activeSectionIndex}
            reducedMotion={reducedMotion}
          />
          <HeroKeycaps progress={progress} reducedMotion={reducedMotion} />
          <DeskSetup progress={progress} reducedMotion={reducedMotion} />
          <FloatingIcons progress={progress} reducedMotion={reducedMotion} />
          <ProjectFrame
            progress={progress}
            activeProjectIndex={activeProjectIndex}
            reducedMotion={reducedMotion}
          />
          <JourneySignposts progress={progress} reducedMotion={reducedMotion} />
          <ContactKeycap progress={progress} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
}
