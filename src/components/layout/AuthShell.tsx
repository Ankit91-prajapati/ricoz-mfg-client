import { CheckCircle2, Factory } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

const highlights = [
  "Production plans, work orders and shop-floor execution",
  "Machines, maintenance and quality in one cockpit",
  "Inventory, suppliers, purchasing and BOM tracking",
];

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="relative grid min-h-screen bg-[#000521] text-[#F4F7FF] lg:grid-cols-2">
      {/* Subtle hairline vertical structural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 ricoz-grid-lines"
      />

      {/* Left Architectural Brand Panel */}
      <aside
        className="relative z-10 hidden flex-col justify-between border-r border-[#011F65] p-12 lg:flex"
        style={{
          background:
            "linear-gradient(165deg, #000521 0%, #020C47 65%, #011F65 100%)",
        }}
      >
        <Link href="/" className="flex items-center gap-3 w-fit">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0E4EB2] text-[#F4F7FF]">
            <Factory className="h-5 w-5" />
          </span>
          <div className="flex items-center gap-2">
            <span className="font-display text-xl font-bold tracking-tight text-[#F4F7FF]">
              Ricoz
            </span>
            <span className="rounded-full border border-[#011F65] bg-[#020C47] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2078CF]">
              MFG
            </span>
          </div>
        </Link>

        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#011F65] bg-[#020C47] px-3.5 py-1 font-mono text-xs font-semibold text-[#2078CF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2078CF]" />
            <span>ENTERPRISE MANUFACTURING ERP</span>
          </div>
          <h2 className="max-w-md font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#F4F7FF]">
            Run your factory floor from{" "}
            <span className="ricoz-stroke-text">one</span> cockpit.
          </h2>
          <ul className="mt-8 space-y-4">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm text-[#9EB2DB]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2078CF]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between border-t border-[#011F65] pt-6 font-mono text-xs text-[#9EB2DB]">
          <span>© Ricoz Inc. All rights reserved.</span>
          <span className="text-[#2078CF]">RCZ-OS // SECURE AUTH</span>
        </div>
      </aside>

      {/* Right Form Surface */}
      <main className="relative z-10 flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E4EB2] text-[#F4F7FF]">
                <Factory className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-bold text-[#F4F7FF]">Ricoz</span>
            </Link>
            <Link
              href="/"
              className="rounded-full border border-[#011F65] bg-[#020C47] px-3 py-1 text-xs font-medium text-[#9EB2DB] hover:border-[#2078CF] hover:text-[#F4F7FF] transition-colors"
            >
              ← Home
            </Link>
          </div>

          {title && (
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#F4F7FF]">
              {title}
            </h1>
          )}
          {subtitle && <p className="mt-2 text-sm text-[#9EB2DB]">{subtitle}</p>}

          <div className={title ? "mt-8" : "flex justify-center"}>{children}</div>

          {footer && <div className="mt-6 text-center text-sm text-[#9EB2DB]">{footer}</div>}
        </div>
      </main>
    </div>
  );
}
