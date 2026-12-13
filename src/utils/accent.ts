export type AccentColor = "purple" | "lime" | "pink";

export const ACCENT_DOT_CLASS: Record<AccentColor, string> = {
  purple: "bg-[var(--accent-purple)] text-white",
  lime: "bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]",
  pink: "bg-[var(--accent-pink)] text-white",
};

export const ACCENT_BORDER_CLASS: Record<AccentColor, string> = {
  purple: "border-[var(--accent-purple)]",
  lime: "border-[var(--accent-lime)]",
  pink: "border-[var(--accent-pink)]",
};
