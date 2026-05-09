import Link from "next/link";

export default function AuthedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="border-b border-(--color-border)">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
          <Link href="/admin" className="text-sm font-semibold tracking-tight">
            Admin · Inbox
          </Link>
          <nav className="flex items-center gap-3 text-sm text-(--color-muted-foreground)">
            <Link
              href="/"
              className="rounded-md px-2 py-1 transition-colors hover:bg-(--color-muted) hover:text-(--color-foreground)"
            >
              ← Site
            </Link>
            <form action="/admin/logout" method="post">
              <button
                type="submit"
                className="rounded-md px-2 py-1 transition-colors hover:bg-(--color-muted) hover:text-(--color-foreground)"
              >
                Sign out
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8 md:px-8">{children}</main>
    </>
  );
}
