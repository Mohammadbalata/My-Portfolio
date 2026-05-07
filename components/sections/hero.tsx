"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Eyebrow } from "@/components/eyebrow";
import { site } from "@/data/site";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const reduce = useReducedMotion();
  const Container = reduce ? "div" : motion.div;
  const Item = reduce ? "div" : motion.div;
  const motionProps = reduce
    ? {}
    : { variants: container, initial: "hidden", animate: "show" };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative isolate flex min-h-[90vh] items-center overflow-hidden px-6 pt-32 pb-24 md:px-8 md:pt-40 md:pb-32"
    >
      <div
        aria-hidden="true"
        className="bg-grid mask-radial pointer-events-none absolute inset-0 -z-10 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-(--color-accent) opacity-[0.12] blur-3xl"
      />

      <Container
        className="mx-auto flex w-full max-w-4xl flex-col items-center text-center"
        {...motionProps}
      >
        <Item {...(reduce ? {} : { variants: item })}>
          <Eyebrow withDot>{site.hero.eyebrow}</Eyebrow>
        </Item>

        <Item {...(reduce ? {} : { variants: item })} className="mt-6">
          <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            {site.hero.headlineLead}{" "}
            <span className="text-gradient-accent">
              {site.hero.headlineAccent}
            </span>{" "}
            {site.hero.headlineTrail}
          </h1>
        </Item>

        <Item {...(reduce ? {} : { variants: item })} className="mt-6">
          <p className="mx-auto max-w-2xl text-pretty text-base text-(--color-muted-foreground) md:text-lg">
            {site.hero.subheadline}
          </p>
        </Item>

        <Item
          {...(reduce ? {} : { variants: item })}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-(--color-accent) px-5 py-3 text-sm font-medium text-(--color-accent-foreground) transition-transform hover:opacity-95 active:scale-[0.97] sm:w-auto"
          >
            View my work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-(--color-border) bg-(--color-background) px-5 py-3 text-sm font-medium text-(--color-foreground) transition-colors hover:bg-(--color-muted) sm:w-auto"
          >
            <Mail className="h-4 w-4" />
            Get in touch
          </a>
        </Item>
      </Container>
    </section>
  );
}
