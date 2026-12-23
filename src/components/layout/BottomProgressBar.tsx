import { SECTIONS, type SectionId, type ThemeMode } from "../../data/content";

interface BottomProgressBarProps {
  progress: number;
  activeSectionIndex: number;
  theme: ThemeMode;
  onSelectSection: (id: SectionId) => void;
  onChangeTheme: (theme: ThemeMode) => void;
}

const THEMES: ThemeMode[] = ["day", "dusk", "night"];

export function BottomProgressBar({
  progress,
  activeSectionIndex,
  theme,
  onSelectSection,
  onChangeTheme,
}: BottomProgressBarProps) {
  const percent = Math.round(progress * 100);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:px-8 sm:pb-5">
      <div className="glass-pill pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3 py-2.5 sm:rounded-full sm:px-5 sm:py-2.5">
        {/* Left: live progress readout */}
        <div className="hidden items-center gap-2 sm:flex">
          <span className="font-mono-label text-[11px] font-medium text-[var(--text-muted)]">
            0{activeSectionIndex + 1} / 0{SECTIONS.length}
          </span>
          <span className="font-mono-label text-[11px] text-[var(--accent-purple)]">
            {percent}%
          </span>
        </div>

        {/* Center: section progress bar */}
        <div className="relative flex flex-1 items-center justify-between gap-0.5 px-1 sm:gap-1 sm:px-4">
          <div
            aria-hidden="true"
            className="absolute inset-x-3 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[var(--border-subtle)]"
          />
          <div
            aria-hidden="true"
            className="absolute left-3 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[var(--accent-purple)] transition-[width] duration-150"
            style={{ width: `calc((100% - 1.5rem) * ${progress})` }}
          />

          {SECTIONS.map((section, idx) => {
            const isActive = idx === activeSectionIndex;
            const isPassed = idx < activeSectionIndex;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                aria-label={`Jump to ${section.label}`}
                aria-current={isActive ? "step" : undefined}
                className="group relative z-10 flex min-h-[28px] min-w-[20px] flex-col items-center justify-center gap-1 px-0.5 py-0.5 focus-visible:outline-none sm:min-h-0 sm:min-w-0 sm:px-1"
              >
                <span
                  className={`block h-2.5 w-2.5 rounded-full border-2 transition-all ${
                    isActive
                      ? "scale-125 border-[var(--accent-purple)] bg-[var(--accent-lime)]"
                      : isPassed
                        ? "border-[var(--accent-purple)] bg-[var(--accent-purple)]"
                        : "border-[var(--text-muted)] bg-[var(--surface-card-strong)] group-hover:border-[var(--accent-purple)]"
                  }`}
                />
                <span
                  className={`hidden font-mono-label text-[10px] uppercase tracking-wider transition-colors md:block ${
                    isActive
                      ? "font-semibold text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                  }`}
                >
                  {section.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Day / Dusk / Night switcher */}
        <div
          role="group"
          aria-label="Theme switcher"
          className="flex shrink-0 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] p-0.5"
        >
          {THEMES.map((mode) => {
            const active = theme === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onChangeTheme(mode)}
                className={`rounded-full px-1.5 py-1 font-mono-label text-[9px] font-semibold uppercase tracking-wide transition-colors sm:px-2.5 sm:text-[10px] ${
                  active
                    ? "bg-[var(--text-primary)] text-[var(--bg-mid)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
