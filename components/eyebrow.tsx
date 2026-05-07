import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  withDot?: boolean;
};

export function Eyebrow({ children, className, withDot = false }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-(--color-muted-foreground)",
        className,
      )}
    >
      {withDot && (
        <span className="relative inline-flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
      )}
      {children}
    </span>
  );
}
