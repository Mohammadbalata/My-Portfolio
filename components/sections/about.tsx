import { FadeIn } from "@/components/motion/fade-in";
import { Eyebrow } from "@/components/eyebrow";
import { site } from "@/data/site";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-(--color-border) px-6 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
        <FadeIn className="md:col-span-4">
          <Eyebrow>About</Eyebrow>
          <h2
            id="about-heading"
            className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl"
          >
            A bit about me.
          </h2>
        </FadeIn>

        <div className="space-y-6 md:col-span-8">
          {site.about.paragraphs.map((p, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <p className="text-base leading-relaxed text-(--color-muted-foreground) md:text-lg">
                {p}
              </p>
            </FadeIn>
          ))}

          <FadeIn delay={0.2}>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {site.about.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-(--color-border) bg-(--color-background) p-5"
                >
                  <div className="font-mono text-3xl font-medium text-(--color-foreground)">
                    {s.value}
                  </div>
                  <div className="mt-1 text-sm text-(--color-muted-foreground)">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
