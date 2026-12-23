import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import { useState } from "react";
import { PROJECTS_CONTENT } from "../../data/content";

interface ProjectsSectionProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
}

export function ProjectsSection({
  activeIndex,
  onChangeIndex,
}: ProjectsSectionProps) {
  const items = PROJECTS_CONTENT.items;
  const active = items[activeIndex] ?? items[0];
  const [failedShots, setFailedShots] = useState<Record<string, boolean>>({});

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % items.length);
  };

  const showScreenshot =
    Boolean(active.screenshot) && !failedShots[active.id];

  return (
    <section
      id="projects"
      className="relative flex min-h-[100svh] flex-col justify-center px-4 py-24 pb-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="font-mono-label mb-2 text-xs font-medium tracking-widest text-[var(--text-muted)] uppercase">
          {PROJECTS_CONTENT.eyebrow}
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {PROJECTS_CONTENT.headline}
        </h2>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Center-left: Mobile card preview; desktop uses the 3D ProjectFrame */}
          <div className="lg:col-span-8">
            <div className="glass-card relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-3xl border-2 border-[var(--border-subtle)] p-4 sm:rounded-[2rem] sm:p-8 lg:pointer-events-none lg:opacity-0">
              {showScreenshot && (
                <>
                  <img
                    src={active.screenshot}
                    alt={active.title}
                    onError={() =>
                      setFailedShots((prev) => ({ ...prev, [active.id]: true }))
                    }
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/65" />
                </>
              )}

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="font-mono-label rounded-full bg-[var(--accent-purple-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-purple)]">
                  {active.indexLabel} / 0{items.length}
                </span>
                <span className="font-mono-label rounded-full bg-[var(--accent-pink-soft)] px-3 py-1 text-[11px] font-medium text-[var(--accent-pink)]">
                  {active.status}
                </span>
              </div>

              <div className="relative z-10 my-auto py-2 sm:py-4">
                <p
                  className={`mt-1 text-lg font-extrabold tracking-tight sm:mt-2 sm:text-3xl ${
                    showScreenshot ? "text-white" : "text-[var(--text-primary)]"
                  }`}
                >
                  {active.title}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap gap-2">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-label rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-strong)] px-2.5 py-1 text-[10px] font-medium uppercase text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Active project details + carousel controls */}
          <div className="glass-card flex flex-col gap-5 rounded-3xl p-6 sm:p-8 lg:col-span-4">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono-label text-2xl font-bold text-[var(--text-primary)]">
                  {active.indexLabel}
                  <span className="text-sm font-normal text-[var(--text-muted)]">
                    {" "}
                    / 0{items.length}
                  </span>
                </p>
                <span className="font-mono-label rounded-full bg-[var(--accent-pink-soft)] px-3 py-1 text-[11px] font-medium text-[var(--accent-pink)]">
                  {active.status}
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {active.title}
              </h3>
              <p className="font-mono-label mt-1 text-xs text-[var(--accent-purple)]">
                {active.subtitle}
                {active.team ? ` · Team: ${active.team}` : ""}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {active.description}
              </p>

              {active.highlights && active.highlights.length > 0 && (
                <ul className="mt-3 space-y-1 text-xs text-[var(--text-secondary)]">
                  {active.highlights.slice(0, 3).map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-lime)]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-label rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-strong)] px-2.5 py-1 text-[10px] font-medium uppercase text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {(active.githubUrl || active.liveUrl) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {active.githubUrl && (
                    <a
                      href={active.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-label text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-purple)]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {active.liveUrl && active.liveUrl !== active.githubUrl && (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-lime)] px-3.5 py-1.5 font-mono-label text-xs font-semibold text-[var(--accent-lime-ink)] transition-transform hover:scale-[1.02]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <div className="flex items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeIndex(idx)}
                    aria-label={`Select project ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-7 bg-[var(--accent-purple)]"
                        : "w-2.5 bg-[var(--border-subtle)] hover:bg-[var(--text-muted)]"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-primary)] transition-transform hover:scale-105"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-primary)] transition-transform hover:scale-105"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
