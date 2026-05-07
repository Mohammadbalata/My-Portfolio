import { FadeIn } from "@/components/motion/fade-in";
import { Eyebrow } from "@/components/eyebrow";
import { skills } from "@/data/skills";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-(--color-border) bg-(--color-muted)/40 px-6 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn className="max-w-2xl">
          <Eyebrow>Skills</Eyebrow>
          <h2
            id="skills-heading"
            className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl"
          >
            The stack I work with.
          </h2>
          <p className="mt-4 text-base text-(--color-muted-foreground) md:text-lg">
            Modern, type-safe tools that scale from MVP to production. Pragmatic
            choices, not hype.
          </p>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((category, i) => {
            const Icon = category.icon;
            return (
              <FadeIn key={category.name} delay={i * 0.05}>
                <article className="group h-full rounded-xl border border-(--color-border) bg-(--color-background) p-6 transition-transform hover:-translate-y-1 hover:shadow-xl">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-(--color-border) bg-(--color-muted) text-(--color-foreground)">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-medium tracking-tight">
                    {category.name}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-(--color-border) bg-(--color-background) px-2.5 py-1 font-mono text-xs text-(--color-muted-foreground)"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
