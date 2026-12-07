import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "outline";
type Size = "md" | "sm";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  loadingText?: string;
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
};

const base =
  "rounded-full transition focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover focus-visible:ring-primary",
  outline:
    "border border-neutral-200 font-medium text-neutral-700 hover:bg-neutral-100 focus:ring-4 focus:ring-neutral-900/10 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:focus:ring-white/10",
};

const sizes: Record<Size, string> = {
  md: "px-4 h-11 text-base",
  sm: "px-3 h-7 text-sm",
};

export function Button({
  loading,
  loadingText,
  variant = "primary",
  size = "md",
  fullWidth = true,
  className = "",
  children,
  disabled,
  ...props
}: Props) {
  return (
    <button
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...props}
    >
      {loading ? loadingText ?? children : children}
    </button>
  );
}