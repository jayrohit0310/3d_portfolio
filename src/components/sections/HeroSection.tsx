import { ArrowRight } from "lucide-react";
import { HERO_CONTENT, type SectionId } from "../../data/content";

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-end px-4 pt-20 pb-24 sm:px-10 sm:pt-24 sm:pb-24 lg:px-16"
    >
      {/* Bottom split matching reference hero */}
      <div className="mx-auto grid w-full max-w-6xl items-end gap-5 sm:gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono-label mb-2 text-[11px] font-medium tracking-widest text-[var(--accent-purple)] uppercase sm:mb-3 sm:text-xs">
            {HERO_CONTENT.eyebrow}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
            {HERO_CONTENT.headline}
          </h1>
        </div>

        <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-5">
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {HERO_CONTENT.subcopy}
          </p>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--bg-mid)] transition-transform hover:scale-[1.02] sm:px-6 sm:py-3 sm:text-sm"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-lime-ink)] transition-transform hover:scale-[1.02] sm:px-6 sm:py-3 sm:text-sm"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
