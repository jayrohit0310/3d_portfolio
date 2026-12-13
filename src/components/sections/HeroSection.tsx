import { ArrowRight } from "lucide-react";
import { HERO_CONTENT, type SectionId } from "../../data/content";

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-end px-5 pt-24 pb-24 sm:px-10 sm:pb-28 lg:px-16"
    >
      {/* Bottom split matching reference hero */}
      <div className="mx-auto grid w-full max-w-6xl items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono-label mb-3 text-xs font-medium tracking-widest text-[var(--accent-purple)] uppercase">
            {HERO_CONTENT.eyebrow}
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
            {HERO_CONTENT.headline}
          </h1>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-5">
          <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {HERO_CONTENT.subcopy}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-3 text-sm font-semibold text-[var(--bg-mid)] transition-transform hover:scale-[1.02]"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-6 py-3 text-sm font-semibold text-[var(--accent-lime-ink)] transition-transform hover:scale-[1.02]"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
