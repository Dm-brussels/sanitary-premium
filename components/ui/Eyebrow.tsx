import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  tone = "ink",
  className,
}: {
  children: React.ReactNode;
  tone?: "ink" | "copper" | "paper";
  className?: string;
}) {
  const tones = {
    ink: "text-[color:var(--color-ink)]",
    copper: "text-[color:var(--color-accent-deep)]",
    paper: "text-[color:var(--color-paper)]",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase",
        tones[tone],
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-[1px] w-6",
          tone === "copper"
            ? "bg-[color:var(--color-accent)]"
            : tone === "paper"
              ? "bg-[color:var(--color-paper)]/40"
              : "bg-[color:var(--color-ink)]/30",
        )}
      />
      {children}
    </span>
  );
}
