import { ArrowRight } from "lucide-react";
import { CONTACT_CONTENT, SITE_META } from "../../data/content";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[100svh] flex-col justify-between px-4 pt-24 pb-24 sm:px-10 sm:pb-28 lg:px-16"
    >
      <div className="mx-auto my-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Copy + CTA */}
        <div className="lg:col-span-6">
          <p className="font-mono-label mb-3 text-xs font-medium tracking-widest text-[var(--text-muted)] uppercase">
            {CONTACT_CONTENT.eyebrow}
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {CONTACT_CONTENT.headline}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {CONTACT_CONTENT.subcopy}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${CONTACT_CONTENT.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-6 py-3.5 text-sm font-bold text-[var(--accent-lime-ink)] transition-transform hover:scale-[1.03]"
            >
              <span>{CONTACT_CONTENT.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${CONTACT_CONTENT.email}`}
              className="font-mono-label text-xs text-[var(--text-secondary)] hover:text-[var(--accent-purple)]"
            >
              {CONTACT_CONTENT.email}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {CONTACT_CONTENT.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                className="glass-pill rounded-full px-4 py-2 font-mono-label text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-purple)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Oversized "Say hi." above 3D lime keycap stage */}
        <div className="flex flex-col items-center justify-start text-center lg:col-span-6 lg:min-h-[260px]">
          <p className="text-5xl font-extrabold tracking-tighter text-[var(--accent-purple)] sm:text-8xl">
            {CONTACT_CONTENT.displayGreeting}
          </p>
        </div>
      </div>

      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-6 font-mono-label text-[11px] text-[var(--text-muted)]">
        <span>{SITE_META.copyright}</span>
        <span>{SITE_META.motto}</span>
      </footer>
    </section>
  );
}
