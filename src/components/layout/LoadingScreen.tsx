import { SITE_META } from "../../data/content";

interface LoadingScreenProps {
  visible: boolean;
  progress: number;
}

export function LoadingScreen({ visible, progress }: LoadingScreenProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-mid)] px-6 transition-opacity duration-500 ${
        visible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--text-primary)] text-lg font-extrabold tracking-tight text-[var(--bg-mid)] shadow-md">
          {SITE_META.monogram}
        </div>

        <div>
          <p className="text-base font-bold tracking-tight text-[var(--text-primary)]">
            {SITE_META.fullName}
          </p>
          <p className="font-mono-label mt-1 text-xs text-[var(--text-muted)]">
            Loading 3D workspace... {clamped}%
          </p>
        </div>

        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-[var(--border-subtle)]">
          <div
            className="h-full rounded-full bg-[var(--accent-purple)] transition-[width] duration-200"
            style={{ width: `${Math.max(8, clamped)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
