import { Github, Linkedin, Twitter } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-(--color-border)">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-(--color-muted-foreground) md:flex-row md:items-center md:px-8">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          <a
            href={site.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-md p-2 transition-colors hover:bg-(--color-muted) hover:text-(--color-foreground)"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={site.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-md p-2 transition-colors hover:bg-(--color-muted) hover:text-(--color-foreground)"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          {site.socials.twitter && (
            <a
              href={site.socials.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label="X / Twitter"
              className="rounded-md p-2 transition-colors hover:bg-(--color-muted) hover:text-(--color-foreground)"
            >
              <Twitter className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
