import { Menu } from "lucide-react";
import { SITE_META } from "../../data/content";

interface TopBarProps {
  onOpenMenu: () => void;
  onLogoClick: () => void;
}

export function TopBar({ onOpenMenu, onLogoClick }: TopBarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-5">
      <button
        type="button"
        onClick={onLogoClick}
        aria-label="Scroll to top"
        className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--text-primary)] text-sm font-extrabold tracking-tight text-[var(--bg-mid)] shadow-sm transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-purple)]"
      >
        {SITE_META.monogram}
      </button>

      <span className="pointer-events-auto text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
        {SITE_META.fullName}
      </span>

      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open navigation menu"
        className="glass-pill pointer-events-auto flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase transition-all hover:border-[var(--accent-purple)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-purple)]"
      >
        <span>Menu</span>
        <Menu className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </header>
  );
}
