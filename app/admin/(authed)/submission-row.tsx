"use client";

import { useState } from "react";
import { ChevronDown, Mail, Trash2, CheckCheck, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ContactSubmission } from "@/lib/db";
import { deleteAction, markReadAction, markUnreadAction } from "./actions";

export function SubmissionRow({ submission }: { submission: ContactSubmission }) {
  const [open, setOpen] = useState(false);
  const isUnread = submission.read_at === null;
  const created = new Date(submission.created_at + "Z");

  return (
    <li
      className={cn(
        "transition-colors",
        isUnread ? "bg-(--color-accent)/5" : "bg-transparent",
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-(--color-muted) md:px-5"
        aria-expanded={open}
      >
        <span
          aria-hidden="true"
          className={cn(
            "mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full",
            isUnread ? "bg-(--color-accent)" : "bg-(--color-border)",
          )}
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span
              className={cn(
                "text-sm",
                isUnread ? "font-semibold" : "font-medium",
              )}
            >
              {submission.name}
            </span>
            <span className="text-xs text-(--color-muted-foreground)">
              {submission.email}
            </span>
          </div>
          <p className="mt-0.5 truncate text-sm text-(--color-muted-foreground)">
            <span className="text-(--color-foreground)/80">
              {submission.project_type}
              {submission.budget ? ` · ${submission.budget}` : ""}
            </span>
            {" — "}
            {submission.message}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <time
            dateTime={created.toISOString()}
            className="hidden text-xs text-(--color-muted-foreground) sm:block"
          >
            {formatRelative(created)}
          </time>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-(--color-muted-foreground) transition-transform",
              open && "rotate-180",
            )}
            aria-hidden="true"
          />
        </div>
      </button>

      {open && (
        <div className="border-t border-(--color-border) bg-(--color-background) px-4 py-4 md:px-5">
          <dl className="grid gap-3 text-sm sm:grid-cols-[140px_1fr]">
            <dt className="text-(--color-muted-foreground)">Project type</dt>
            <dd>{submission.project_type}</dd>
            {submission.budget && (
              <>
                <dt className="text-(--color-muted-foreground)">Budget</dt>
                <dd>{submission.budget}</dd>
              </>
            )}
            <dt className="text-(--color-muted-foreground)">Received</dt>
            <dd>{created.toLocaleString()}</dd>
            <dt className="text-(--color-muted-foreground)">Message</dt>
            <dd className="whitespace-pre-wrap">{submission.message}</dd>
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${submission.email}?subject=${encodeURIComponent(
                `Re: ${submission.project_type}`,
              )}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-(--color-border) bg-(--color-background) px-3 py-1.5 text-xs font-medium transition-colors hover:bg-(--color-muted)"
            >
              <Mail className="h-3.5 w-3.5" />
              Reply via email
            </a>

            <form action={isUnread ? markReadAction : markUnreadAction}>
              <input type="hidden" name="id" value={submission.id} />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-md border border-(--color-border) bg-(--color-background) px-3 py-1.5 text-xs font-medium transition-colors hover:bg-(--color-muted)"
              >
                {isUnread ? (
                  <>
                    <CheckCheck className="h-3.5 w-3.5" />
                    Mark read
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    Mark unread
                  </>
                )}
              </button>
            </form>

            <form
              action={deleteAction}
              onSubmit={(e) => {
                if (!confirm("Delete this submission?")) e.preventDefault();
              }}
            >
              <input type="hidden" name="id" value={submission.id} />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-md border border-red-500/40 bg-transparent px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-500/10 dark:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </form>
          </div>
        </div>
      )}
    </li>
  );
}

function formatRelative(date: Date): string {
  const diff = Date.now() - date.getTime();
  const min = 60_000;
  const hr = 60 * min;
  const day = 24 * hr;
  if (diff < min) return "just now";
  if (diff < hr) return `${Math.floor(diff / min)}m`;
  if (diff < day) return `${Math.floor(diff / hr)}h`;
  if (diff < 7 * day) return `${Math.floor(diff / day)}d`;
  return date.toLocaleDateString();
}
