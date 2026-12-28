import { LoaderCircle } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
};

const variants = {
  primary:
    "border border-[#0E4EB2] bg-[#0E4EB2] text-[#F4F7FF] hover:bg-[#2078CF] hover:border-[#2078CF] focus-visible:ring-[#2078CF]",
  secondary:
    "border border-[#011F65] bg-[#020C47] text-[#F4F7FF] hover:bg-[#011F65] hover:border-[#2078CF] focus-visible:ring-[#2078CF]",
  outline:
    "border border-[#011F65] bg-[#000521] text-[#9EB2DB] hover:bg-[#020C47] hover:border-[#2078CF] hover:text-[#F4F7FF] focus-visible:ring-[#2078CF]",
  danger:
    "border border-rose-600 bg-rose-600 text-white hover:bg-rose-500 hover:border-rose-500 focus-visible:ring-rose-400",
  ghost:
    "border border-transparent bg-transparent text-[#9EB2DB] hover:bg-[#011F65]/60 hover:text-[#F4F7FF] focus-visible:ring-[#2078CF]",
};

const sizes = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-9.5 px-4 text-xs sm:text-sm gap-2",
  lg: "h-11 px-5 text-sm sm:text-base gap-2.5",
};

export default function Button({
  loading = false,
  variant = "primary",
  size = "md",
  className = "",
  children,
  disabled,
  ...rest
}: Props) {
  return (
    <button
      disabled={disabled || loading}
      className={`ui-pressable inline-flex items-center justify-center rounded-lg font-medium tracking-tight transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#000521] disabled:cursor-not-allowed disabled:opacity-50 disabled:transform-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {loading && <LoaderCircle className="h-4 w-4 animate-spin shrink-0" />}
      {children}
    </button>
  );
}
