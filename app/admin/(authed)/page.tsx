import { listSubmissions, unreadCount } from "@/lib/db";
import { SubmissionRow } from "./submission-row";

export const dynamic = "force-dynamic";

export default async function AdminInboxPage() {
  const [rows, unread] = await Promise.all([listSubmissions(), unreadCount()]);

  return (
    <div>
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Inbox</h1>
          <p className="mt-1 text-sm text-(--color-muted-foreground)">
            {rows.length} {rows.length === 1 ? "message" : "messages"}
            {unread > 0 ? ` · ${unread} unread` : ""}
          </p>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-xl border border-(--color-border) p-10 text-center text-sm text-(--color-muted-foreground)">
          No submissions yet. The contact form will write here.
        </div>
      ) : (
        <ul className="divide-y divide-(--color-border) overflow-hidden rounded-xl border border-(--color-border)">
          {rows.map((row) => (
            <SubmissionRow key={row.id} submission={row} />
          ))}
        </ul>
      )}
    </div>
  );
}
