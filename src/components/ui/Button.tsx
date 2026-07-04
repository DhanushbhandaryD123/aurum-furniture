import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "brass";
type Size = "sm" | "md" | "lg";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-bone hover:bg-ink-soft dark:bg-bone dark:text-ink dark:hover:bg-bone-deep",
  brass: "bg-brass text-white hover:bg-[#a5773f]",
  outline:
    "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-bone dark:border-bone/30 dark:text-bone dark:hover:bg-bone dark:hover:text-ink",
  ghost:
    "text-ink hover:bg-ink/5 dark:text-bone dark:hover:bg-bone/10",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-sm",
};

export const Button = forwardRef<HTMLButtonElement, Props>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-ui font-semibold tracking-wide transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 cursor-pointer",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
);
Button.displayName = "Button";
