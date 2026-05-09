import { LoginForm } from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold tracking-tight">Admin sign in</h1>
        <p className="mt-2 text-sm text-(--color-muted-foreground)">
          Enter the password to access the inbox.
        </p>
        <div className="mt-8 rounded-xl border border-(--color-border) p-6">
          <LoginForm from={from ?? "/admin"} />
        </div>
      </div>
    </div>
  );
}
