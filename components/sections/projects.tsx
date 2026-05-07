"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Eyebrow } from "@/components/eyebrow";
import { FadeIn } from "@/components/motion/fade-in";
import { projects } from "@/data/projects";

export function Projects() {
  const reduce = useReducedMotion();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-(--color-border) px-6 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn className="max-w-2xl">
          <Eyebrow>Selected Work</Eyebrow>
          <h2
            id="projects-heading"
            className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Projects I&rsquo;m proud of.
          </h2>
          <p className="mt-4 text-base text-(--color-muted-foreground) md:text-lg">
            A selection of recent client and personal work — fast, accessible,
            and built to last.
          </p>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {projects.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.08,
              }}
              whileHover={reduce ? undefined : { y: -4 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-(--color-border) bg-(--color-background) transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-(--color-border) bg-(--color-muted)">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-medium tracking-tight md:text-2xl">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-(--color-muted-foreground) md:text-base">
                  {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-(--color-border) px-2.5 py-1 font-mono text-xs text-(--color-muted-foreground)"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-4 pt-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-(--color-foreground) transition-colors hover:text-(--color-accent)"
                    >
                      Live demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-(--color-muted-foreground) transition-colors hover:text-(--color-foreground)"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
