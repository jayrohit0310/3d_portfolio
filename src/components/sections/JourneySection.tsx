import { useState } from "react";
import { JOURNEY_CONTENT } from "../../data/content";
import { ACCENT_DOT_CLASS } from "../../utils/accent";

export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = JOURNEY_CONTENT.items;
  const active = items[activeIndex] ?? items[0];

  return (
    <section
      id="journey"
      className="relative flex min-h-[100svh] flex-col justify-center px-4 py-24 pb-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="font-mono-label mb-2 text-xs font-medium tracking-widest text-[var(--text-muted)] uppercase">
          {JOURNEY_CONTENT.eyebrow}
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {JOURNEY_CONTENT.headline}
        </h2>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Left: Reserved 3D walking character & timeline track */}
          <div className="hidden lg:col-span-6 lg:block" />

          {/* Right: Active milestone card */}
          <div className="lg:col-span-6">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-xs font-semibold text-[var(--accent-purple)]">
                  {active.indexLabel} / 0{items.length}
                </span>
                <span className="font-mono-label rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card-strong)] px-3 py-1 text-[11px] text-[var(--text-secondary)]">
                  {active.period}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {active.title}
              </h3>
              <p className="font-mono-label mt-1 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                {active.organization}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {active.description}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive horizontal timeline rail */}
        <div className="relative mt-12 flex items-center justify-between gap-2 px-2">
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[var(--accent-purple-soft)]"
          />
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="relative z-10 flex flex-col items-center gap-2 text-center"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono-label text-xs font-bold transition-transform ${
                    isActive
                      ? `scale-110 border-[var(--text-primary)] ${ACCENT_DOT_CLASS[item.accent]}`
                      : "border-[var(--border-subtle)] bg-[var(--surface-card-strong)] text-[var(--text-secondary)] hover:scale-105"
                  }`}
                >
                  {item.indexLabel}
                </span>
                <span className="font-mono-label text-[10px] font-medium text-[var(--text-secondary)] sm:text-[11px]">
                  {item.period}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
