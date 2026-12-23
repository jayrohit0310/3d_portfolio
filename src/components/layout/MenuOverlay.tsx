import { useEffect } from "react";
import { X } from "lucide-react";
import {
  CONTACT_CONTENT,
  SECTIONS,
  SITE_META,
  type SectionId,
  type ThemeMode,
} from "../../data/content";

interface MenuOverlayProps {
  isOpen: boolean;
  activeSectionId: SectionId;
  theme: ThemeMode;
  onClose: () => void;
  onSelectSection: (id: SectionId) => void;
  onChangeTheme: (theme: ThemeMode) => void;
}

const THEMES: ThemeMode[] = ["day", "dusk", "night"];

export function MenuOverlay({
  isOpen,
  activeSectionId,
  theme,
  onClose,
  onSelectSection,
  onChangeTheme,
}: MenuOverlayProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-mid)]/95 p-5 backdrop-blur-2xl sm:p-10"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--text-primary)] text-sm font-extrabold text-[var(--bg-mid)]">
            {SITE_META.monogram}
          </span>
          <div>
            <p className="text-sm font-bold text-[var(--text-primary)]">
              {SITE_META.fullName}
            </p>
            <p className="font-mono-label text-xs text-[var(--text-muted)]">
              {SITE_META.tagline}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition-transform hover:scale-105"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <nav className="my-auto grid gap-2 sm:grid-cols-2 sm:gap-4">
        {SECTIONS.map((section, idx) => {
          const isActive = section.id === activeSectionId;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => {
                onSelectSection(section.id);
                onClose();
              }}
              className={`group flex items-baseline gap-4 rounded-2xl px-4 py-2.5 text-left transition-colors sm:py-3 ${
                isActive
                  ? "bg-[var(--accent-purple-soft)] text-[var(--accent-purple)]"
                  : "hover:bg-[var(--surface-card)]"
              }`}
            >
              <span className="font-mono-label text-xs font-medium text-[var(--text-muted)]">
                0{idx + 1}
              </span>
              <span className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                {section.label}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-label text-xs uppercase text-[var(--text-muted)]">
            Theme
          </span>
          <div className="glass-pill inline-flex rounded-full p-1">
            {THEMES.map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onChangeTheme(mode)}
                className={`rounded-full px-3 py-1 font-mono-label text-xs font-medium uppercase transition-colors ${
                  theme === mode
                    ? "bg-[var(--accent-purple)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
          <span className="font-mono-label">{CONTACT_CONTENT.email}</span>
        </div>
      </div>
    </div>
  );
}
