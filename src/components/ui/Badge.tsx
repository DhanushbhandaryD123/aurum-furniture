import { cn } from "@/lib/utils";

const tones = {
  brass: "bg-brass text-white",
  ink: "bg-ink text-bone dark:bg-bone dark:text-ink",
  danger: "bg-danger text-white",
  success: "bg-success/15 text-success",
} as const;

export function Badge({
  tone = "brass",
  className,
  children,
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 font-ui text-[10px] font-bold uppercase tracking-[0.14em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
