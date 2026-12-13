import { Component, lazy, type ReactNode, Suspense, useState } from "react";
import { BottomProgressBar } from "./components/layout/BottomProgressBar";
import { MenuOverlay } from "./components/layout/MenuOverlay";
import { TopBar } from "./components/layout/TopBar";
import { AboutSection } from "./components/sections/AboutSection";
import { AiToolkitSection } from "./components/sections/AiToolkitSection";
import { ContactSection } from "./components/sections/ContactSection";
import { HeroSection } from "./components/sections/HeroSection";
import { JourneySection } from "./components/sections/JourneySection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useScrollProgress } from "./hooks/useScrollProgress";
import { useTheme } from "./hooks/useTheme";

const SceneCanvas = lazy(() => import("./components/three/SceneCanvas"));

class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("3D Canvas failed to initialize:", error);
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export function App() {
  const { theme, setTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const { progress, activeSectionIndex, activeSectionId, scrollToSection } =
    useScrollProgress(reducedMotion);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  return (
    <div className="relative min-h-screen">
      <CanvasErrorBoundary>
        <Suspense fallback={null}>
          <SceneCanvas
            progress={progress}
            activeSectionIndex={activeSectionIndex}
            activeProjectIndex={activeProjectIndex}
            theme={theme}
            reducedMotion={reducedMotion}
          />
        </Suspense>
      </CanvasErrorBoundary>

      <TopBar
        onOpenMenu={() => setMenuOpen(true)}
        onLogoClick={() => scrollToSection("hero")}
      />

      <MenuOverlay
        isOpen={menuOpen}
        activeSectionId={activeSectionId}
        theme={theme}
        onClose={() => setMenuOpen(false)}
        onSelectSection={scrollToSection}
        onChangeTheme={setTheme}
      />

      <main className="relative z-10">
        <HeroSection onNavigate={scrollToSection} />
        <AboutSection />
        <SkillsSection />
        <AiToolkitSection />
        <ProjectsSection
          activeIndex={activeProjectIndex}
          onChangeIndex={setActiveProjectIndex}
        />
        <JourneySection />
        <ContactSection />
      </main>

      <BottomProgressBar
        progress={progress}
        activeSectionIndex={activeSectionIndex}
        theme={theme}
        onSelectSection={scrollToSection}
        onChangeTheme={setTheme}
      />
    </div>
  );
}

export default App;
