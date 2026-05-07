import { FadeIn } from "@/components/motion/fade-in";
import { Eyebrow } from "@/components/eyebrow";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-(--color-border) bg-(--color-muted)/40 px-6 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn className="max-w-2xl">
          <Eyebrow>Experience</Eyebrow>
          <h2
            id="experience-heading"
            className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Where I&rsquo;ve worked.
          </h2>
        </FadeIn>

        <ol className="mt-12 space-y-10 md:space-y-14">
          {experience.map((entry, i) => (
            <FadeIn as="li" key={`${entry.company}-${i}`} delay={i * 0.05}>
              <article className="grid gap-6 md:grid-cols-12 md:gap-10">
                <header className="md:col-span-4">
                  <div className="font-mono text-xs uppercase tracking-wider text-(--color-muted-foreground)">
                    {entry.start} — {entry.end}
                  </div>
                  <h3 className="mt-2 text-xl font-medium tracking-tight md:text-2xl">
                    {entry.company}
                  </h3>
                  <p className="mt-1 text-sm text-(--color-muted-foreground)">
                    {entry.role}
                  </p>
                </header>

                <div className="md:col-span-8">
                  <ul className="space-y-3 border-l border-(--color-border) pl-5">
                    {entry.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-base leading-relaxed text-(--color-muted-foreground) md:text-lg"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {entry.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-(--color-border) bg-(--color-background) px-2.5 py-1 font-mono text-xs text-(--color-muted-foreground)"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
