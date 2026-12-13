import { SITE_META } from "../../data/content";

/**
 * Lightweight 2D geometric backdrop shown on weak/low-memory phones,
 * Save-Data connections, or when WebGL is unavailable.
 */
export function StaticBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[var(--accent-purple)]/15 blur-3xl" />
      <div className="absolute top-1/3 -right-16 h-64 w-64 rounded-full bg-[var(--accent-lime)]/20 blur-3xl" />
      <div className="absolute bottom-16 left-1/4 h-56 w-56 rounded-full bg-[var(--accent-pink)]/15 blur-3xl" />

      <div className="absolute inset-x-0 top-28 flex justify-center sm:top-32">
        <div className="glass-card flex items-center gap-3 rounded-3xl px-5 py-3 opacity-80">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-purple)] text-xs font-extrabold text-white">
            {SITE_META.monogram}
          </span>
          <span className="font-mono-label text-[11px] text-[var(--text-secondary)]">
            Lite mode active
          </span>
        </div>
      </div>
    </div>
  );
}
