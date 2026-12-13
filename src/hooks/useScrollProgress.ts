import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { SECTIONS, type SectionId } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export function useScrollProgress(reducedMotion: boolean) {
  const [progress, setProgress] = useState(0);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: reducedMotion ? 0.01 : 1.15,
      smoothWheel: !reducedMotion,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const updateScroll = () => {
      ScrollTrigger.update();
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 0;
      setProgress(ratio);
    };

    lenis.on("scroll", updateScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const triggers: ScrollTrigger[] = [];
    SECTIONS.forEach((section, index) => {
      const el = document.getElementById(section.id);
      if (!el) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onEnter: () => setActiveSectionIndex(index),
        onEnterBack: () => setActiveSectionIndex(index),
      });
      triggers.push(st);
    });

    updateScroll();

    return () => {
      triggers.forEach((t) => t.kill());
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollToSection = useCallback(
    (id: SectionId) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { offset: 0 });
      } else {
        el.scrollIntoView({ behavior: "auto" });
      }
    },
    [reducedMotion],
  );

  return {
    progress,
    activeSectionIndex,
    activeSectionId: SECTIONS[activeSectionIndex]?.id ?? "hero",
    scrollToSection,
  };
}
