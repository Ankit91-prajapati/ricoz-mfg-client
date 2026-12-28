import type { LucideIcon } from "lucide-react";
import Spinner from "@/components/ui/Spinner";

export default function AdminStatCard({
  title,
  value,
  icon: Icon,
  subtitle,
  badge,
  loading,
  error,
}: {
  title: string;
  value: string | number | null | undefined;
  icon: LucideIcon;
  subtitle?: string;
  badge?: string;
  loading?: boolean;
  error?: string | null;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#011F65] bg-[#020C47] p-5 transition-colors duration-200 hover:border-[#2078CF]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-bold tracking-wider text-[#9EB2DB] uppercase">
          {title}
        </span>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#011F65] bg-[#000521] text-[#2078CF]">
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-4">
        {loading ? (
          <div className="flex h-9 items-center">
            <Spinner className="h-5 w-5 text-[#2078CF]" />
            <span className="ml-2 font-mono text-xs text-[#9EB2DB]">Loading data…</span>
          </div>
        ) : error ? (
          <div className="flex flex-col">
            <span className="font-mono text-xs font-bold text-rose-400">Unavailable</span>
            <span className="mt-0.5 text-[11px] text-[#9EB2DB] font-medium truncate" title={error}>
              {error}
            </span>
          </div>
        ) : value !== undefined && value !== null ? (
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-2xl font-bold tracking-tight text-[#F4F7FF] tabular-nums sm:text-3xl">
              {typeof value === "number" ? value.toLocaleString() : value}
            </span>
            {badge && (
              <span className="rounded border border-[#011F65] bg-[#000521] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#2078CF]">
                {badge}
              </span>
            )}
          </div>
        ) : (
          <span className="font-mono text-sm text-[#9EB2DB] font-medium">No data available</span>
        )}
      </div>

      {subtitle && (
        <p className="mt-2 text-xs text-[#9EB2DB] leading-relaxed truncate">{subtitle}</p>
      )}
    </div>
  );
}
