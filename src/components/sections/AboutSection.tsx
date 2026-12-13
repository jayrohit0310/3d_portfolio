import { ABOUT_CONTENT } from "../../data/content";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center px-5 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12">
        {/* Left: Reserved 3D desk stage */}
        <div className="hidden lg:col-span-5 lg:block" />

        {/* Right: Bio + 4 stat blocks */}
        <div className="lg:col-span-7">
          <p className="font-mono-label mb-3 text-xs font-medium tracking-widest text-[var(--text-muted)] uppercase">
            {ABOUT_CONTENT.eyebrow}
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {ABOUT_CONTENT.headline}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {ABOUT_CONTENT.bio}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[var(--border-subtle)] pt-8 sm:gap-8">
            {ABOUT_CONTENT.stats.map((stat) => (
              <div key={stat.label}>
                <p
                  className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${
                    stat.isTodo
                      ? "text-[var(--accent-pink)]"
                      : "text-[var(--text-primary)]"
                  }`}
                >
                  {stat.value}
                </p>
                <p className="font-mono-label mt-1 text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
