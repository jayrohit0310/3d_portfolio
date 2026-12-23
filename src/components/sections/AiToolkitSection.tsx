import { useState } from "react";
import { AI_TOOLKIT_CONTENT } from "../../data/content";
import { ACCENT_BORDER_CLASS, ACCENT_DOT_CLASS } from "../../utils/accent";

export function AiToolkitSection() {
  const [activeId, setActiveId] = useState(
    AI_TOOLKIT_CONTENT.items[0]?.id ?? "",
  );

  return (
    <section
      id="ai-toolkit"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-4 py-24 pb-28 sm:px-10 lg:px-16"
    >
      {/* Oversized watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-5xl font-extrabold tracking-tighter text-[var(--text-watermark)] sm:text-8xl lg:text-[10rem]"
      >
        {AI_TOOLKIT_CONTENT.watermark}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12">
        {/* Left: 3D character palm + floating AI icons zone */}
        <div className="lg:col-span-6">
          <p className="font-mono-label mb-3 text-xs font-medium tracking-widest text-[var(--text-muted)] uppercase">
            {AI_TOOLKIT_CONTENT.eyebrow}
          </p>
        </div>

        {/* Right: Interactive AI workflow accordion */}
        <div className="flex flex-col gap-3 lg:col-span-6">
          {AI_TOOLKIT_CONTENT.items.map((item, idx) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-expanded={isActive}
                className={`glass-card w-full rounded-2xl p-4 text-left transition-all sm:p-5 ${
                  isActive
                    ? `border-l-4 ${ACCENT_BORDER_CLASS[item.accent]}`
                    : "opacity-80 hover:opacity-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono-label text-xs font-bold ${ACCENT_DOT_CLASS[item.accent]}`}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                    {item.title}
                  </h3>
                </div>

                {isActive && (
                  <div className="mt-3 pl-8 sm:pl-10">
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-label rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-strong)] px-2.5 py-1 text-[10px] font-medium uppercase text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
