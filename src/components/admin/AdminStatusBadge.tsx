import type { ReactNode } from "react";

const styles = {
  admin: "border-[#011F65] bg-[#020C47] text-[#2078CF]",
  user: "border-[#011F65] bg-slate-800/60 text-[#9EB2DB]",
  success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  danger: "border-rose-500/30 bg-rose-500/10 text-rose-300",
  neutral: "border-[#011F65] bg-[#000521] text-[#9EB2DB]",
};

export default function AdminStatusBadge({
  variant = "user",
  children,
}: {
  variant?: keyof typeof styles;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold tracking-wide ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
