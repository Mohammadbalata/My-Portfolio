"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send, CheckCircle2, Github, Linkedin, Twitter, Mail } from "lucide-react";
import { contactSchema, projectTypes, budgetRanges, type ContactInput } from "@/lib/schemas";
import { FadeIn } from "@/components/motion/fade-in";
import { Eyebrow } from "@/components/eyebrow";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type FormStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

export function Contact() {
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      projectType: undefined,
      budget: undefined,
      message: "",
    },
  });

  const projectType = watch("projectType");
  const showBudget = projectType === "Freelance project";

  async function onSubmit(values: ContactInput) {
    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }
      setStatus({ kind: "success" });
      reset();
    } catch (err) {
      setStatus({
        kind: "error",
        message: err instanceof Error ? err.message : "Something went wrong.",
      });
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-(--color-border) px-6 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <FadeIn className="text-center">
          <Eyebrow>Get in touch</Eyebrow>
          <h2
            id="contact-heading"
            className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Have a project in mind?
          </h2>
          <p className="mt-4 text-base text-(--color-muted-foreground) md:text-lg">
            Tell me about what you&rsquo;re building. I usually reply within a day.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-12">
          {status.kind === "success" ? (
            <SuccessState onReset={() => setStatus({ kind: "idle" })} />
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5 rounded-xl border border-(--color-border) bg-(--color-background) p-6 md:p-8"
            >
              {status.kind === "error" && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
                >
                  {status.message}
                </div>
              )}

              <div className="grid gap-5 md:grid-cols-2">
                <Field
                  id="name"
                  label="Name"
                  error={errors.name?.message}
                >
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    {...register("name")}
                    className={inputClasses(!!errors.name)}
                    placeholder="Jane Doe"
                  />
                </Field>

                <Field
                  id="email"
                  label="Email"
                  error={errors.email?.message}
                >
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    {...register("email")}
                    className={inputClasses(!!errors.email)}
                    placeholder="jane@company.com"
                  />
                </Field>
              </div>

              <Field
                id="projectType"
                label="Project type"
                error={errors.projectType?.message}
              >
                <select
                  id="projectType"
                  defaultValue=""
                  {...register("projectType")}
                  className={inputClasses(!!errors.projectType)}
                >
                  <option value="" disabled>
                    Select one&hellip;
                  </option>
                  {projectTypes.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </Field>

              {showBudget && (
                <Field
                  id="budget"
                  label="Budget range"
                  error={errors.budget?.message}
                >
                  <select
                    id="budget"
                    defaultValue=""
                    {...register("budget")}
                    className={inputClasses(!!errors.budget)}
                  >
                    <option value="" disabled>
                      Pick a range&hellip;
                    </option>
                    {budgetRanges.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </Field>
              )}

              <Field
                id="message"
                label="Message"
                error={errors.message?.message}
              >
                <textarea
                  id="message"
                  rows={5}
                  {...register("message")}
                  className={cn(inputClasses(!!errors.message), "resize-y")}
                  placeholder="A short brief, timeline, and links to anything relevant."
                />
              </Field>

              <button
                type="submit"
                disabled={status.kind === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-(--color-accent) px-5 py-3 text-sm font-medium text-(--color-accent-foreground) transition-transform hover:opacity-95 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
              >
                {status.kind === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending&hellip;
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send message
                  </>
                )}
              </button>
            </form>
          )}
        </FadeIn>

        <FadeIn delay={0.15} className="mt-10 flex flex-col items-center gap-4 text-sm text-(--color-muted-foreground)">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-(--color-foreground)"
          >
            <Mail className="h-4 w-4" />
            {site.email}
          </a>
          <div className="flex items-center gap-2">
            <SocialLink href={site.socials.github} label="GitHub">
              <Github className="h-4 w-4" />
            </SocialLink>
            <SocialLink href={site.socials.linkedin} label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </SocialLink>
            {site.socials.twitter && (
              <SocialLink href={site.socials.twitter} label="X / Twitter">
                <Twitter className="h-4 w-4" />
              </SocialLink>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function inputClasses(hasError: boolean) {
  return cn(
    "w-full rounded-lg border bg-(--color-background) px-3.5 py-2.5 text-sm text-(--color-foreground) placeholder:text-(--color-muted-foreground)/70 transition-colors",
    "focus:outline-none focus:ring-2 focus:ring-(--color-accent) focus:ring-offset-2 focus:ring-offset-(--color-background)",
    hasError
      ? "border-red-500/60"
      : "border-(--color-border) hover:border-(--color-foreground)/30",
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-(--color-foreground)"
      >
        {label}
      </label>
      {children}
      {error && (
        <p
          aria-live="polite"
          className="mt-1.5 text-xs text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-(--color-border) bg-(--color-background) p-10 text-center">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
        <CheckCircle2 className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-medium tracking-tight">Message sent.</h3>
      <p className="max-w-md text-sm text-(--color-muted-foreground)">
        Thanks for reaching out — I&rsquo;ll get back to you within a day.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-2 rounded-lg border border-(--color-border) px-4 py-2 text-sm font-medium transition-colors hover:bg-(--color-muted)"
      >
        Send another
      </button>
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="rounded-md p-2 transition-colors hover:bg-(--color-muted) hover:text-(--color-foreground)"
    >
      {children}
    </a>
  );
}
