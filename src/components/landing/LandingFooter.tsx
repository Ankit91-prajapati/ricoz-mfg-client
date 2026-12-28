import {
  ArrowRight,
  CheckCircle2,
  Factory,
} from "lucide-react";
import Link from "next/link";

export default function LandingFooter() {
  return (
    <>
      {/* Pre-Footer Command Portal CTA */}
      <section className="relative overflow-hidden border-t border-[#011F65] bg-[#000521] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#011F65] bg-[#020C47] p-8 text-center shadow-2xl sm:p-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1 font-mono text-xs text-[#2078CF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2078CF]" />
              <span>SYSTEM READY // ENTERPRISE DEPLOYMENT</span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F4F7FF] sm:text-4xl">
              Take command of your shop floor today.
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#9EB2DB] sm:text-base">
              Step into an industrial manufacturing ERP engineered for cycle speed, material
              traceability, and seamless workstation coordination.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/sign-up"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0E4EB2] px-6 py-3 text-sm font-semibold text-[#F4F7FF] transition-all duration-200 ease-out hover:bg-[#2078CF]"
              >
                <span>Launch Ricoz Platform</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full border border-[#011F65] bg-[#000521] px-6 py-3 text-sm font-semibold text-[#F4F7FF] transition-all duration-200 ease-out hover:border-[#2078CF]"
              >
                <span>Access Existing Account</span>
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-6 border-t border-[#011F65] pt-5 font-mono text-xs text-[#9EB2DB]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#2078CF]" />
                <span>Zero Hardcoded Secrets</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#2078CF]" />
                <span>ISO-9001 Data Schemas</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#2078CF]" />
                <span>End-to-End Traceability</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Footer */}
      <footer className="border-t border-[#011F65] bg-[#000521] py-12 text-[#9EB2DB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-3">
                <span className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-[#0E4EB2] text-[#F4F7FF]">
                  <Factory className="h-4 w-4" />
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-display text-base font-bold tracking-tight text-[#F4F7FF]">
                    Ricoz
                  </span>
                  <span className="rounded-full border border-[#011F65] bg-[#020C47] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#2078CF]">
                    MFG
                  </span>
                </div>
              </Link>

              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#9EB2DB]">
                Industrial operations platform unifying production plans, work
                orders, machinery health, and bills of materials into a unified shop-floor cockpit.
              </p>

              <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-[#2078CF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2078CF]" />
                <span>SYSTEM STATUS: OPERATIONAL</span>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#F4F7FF]">
                Production
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link href="/production/work-orders" className="transition hover:text-[#F4F7FF]">
                    Work Orders
                  </Link>
                </li>
                <li>
                  <Link href="/production/plans" className="transition hover:text-[#F4F7FF]">
                    Production Plans
                  </Link>
                </li>
                <li>
                  <Link href="/production/operations" className="transition hover:text-[#F4F7FF]">
                    Operation Execution
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="transition hover:text-[#F4F7FF]">
                    Command Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#F4F7FF]">
                Equipment & QA
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link href="/machines" className="transition hover:text-[#F4F7FF]">
                    Machines Registry
                  </Link>
                </li>
                <li>
                  <Link href="/maintenance/work-orders" className="transition hover:text-[#F4F7FF]">
                    Maintenance Queue
                  </Link>
                </li>
                <li>
                  <Link href="/quality/issues" className="transition hover:text-[#F4F7FF]">
                    Quality Defect Log
                  </Link>
                </li>
                <li>
                  <Link href="/quality/details" className="transition hover:text-[#F4F7FF]">
                    Audit Inspection
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#F4F7FF]">
                Supply Chain
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link href="/bom" className="transition hover:text-[#F4F7FF]">
                    Bills of Materials
                  </Link>
                </li>
                <li>
                  <Link href="/inventory/stock" className="transition hover:text-[#F4F7FF]">
                    Inventory Stock
                  </Link>
                </li>
                <li>
                  <Link href="/purchase/orders" className="transition hover:text-[#F4F7FF]">
                    Purchase Orders
                  </Link>
                </li>
                <li>
                  <Link href="/info" className="transition hover:text-[#F4F7FF]">
                    System Architecture
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#011F65] pt-6 font-mono text-[11px] text-[#9EB2DB] md:flex-row">
            <div>
              © {new Date().getFullYear()} Ricoz Technologies. Industrial ERP Systems.
            </div>
            <div className="rounded-full border border-[#011F65] bg-[#020C47] px-3.5 py-1 text-[#9EB2DB]">
              Simulated telemetry displayed on landing preview.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
