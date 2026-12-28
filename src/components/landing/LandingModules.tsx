import {
  ArrowRight,
  Cpu,
  Layers,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import Link from "next/link";

export default function LandingModules() {
  return (
    <section
      id="modules"
      className="relative border-t border-[#011F65] bg-[#000521] py-16 md:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#011F65] bg-[#020C47] px-3.5 py-1 font-mono text-xs text-[#2078CF]">
              <span>DOMAIN ARCHITECTURE // 04 PILLARS</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F7FF] sm:text-4xl">
              Engineered for the physical factory.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9EB2DB]">
            Every module is purpose-built around real shop-floor constraints: machine cycle times,
            scrap tracking, material lot traceability, and ISO-grade audit trails.
          </p>
        </div>

        {/* Architectural Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* DOMAIN 01 (8 cols) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#011F65] bg-[#020C47] p-6 sm:p-7 lg:col-span-8 transition-colors duration-200 hover:border-[#2078CF]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#011F65] bg-[#000521] text-[#2078CF]">
                    <Cpu className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2078CF]">
                      DOMAIN 01 // PRODUCTION
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#F4F7FF] sm:text-xl">
                      Shop-Floor & Work Order Execution
                    </h3>
                  </div>
                </div>
                <span className="rounded-full border border-[#011F65] bg-[#000521] px-3 py-1 font-mono text-xs text-[#9EB2DB] tabular-nums">
                  3 Modules
                </span>
              </div>

              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#9EB2DB]">
                Convert master manufacturing schedules into releaseable production batches.
                Track station-level operator jobs, live completed output, and scrap counts with zero delay.
              </p>

              <div className="mt-5 rounded-lg border border-[#011F65] bg-[#000521] p-3.5 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-[#011F65] pb-2 text-[#9EB2DB]">
                  <span>DISPATCH QUEUE // ACTIVE WORK ORDERS</span>
                  <span className="font-semibold text-[#2078CF] tabular-nums">● 14 Lines Online</span>
                </div>
                <div className="mt-3 space-y-2 tabular-nums">
                  <div className="flex items-center justify-between rounded-md border border-[#011F65] bg-[#020C47] p-2.5">
                    <div>
                      <span className="font-semibold text-[#F4F7FF]">WO-2026-084</span>
                      <span className="ml-2 text-[11px] text-[#9EB2DB]">Housing Casting</span>
                    </div>
                    <span className="font-semibold text-[#2078CF]">Station 01 → QC</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md border border-[#011F65] bg-[#020C47] p-2.5">
                    <div>
                      <span className="font-semibold text-[#F4F7FF]">WO-2026-085</span>
                      <span className="ml-2 text-[11px] text-[#9EB2DB]">Flange Joint Batch</span>
                    </div>
                    <span className="text-[#9EB2DB]">Scheduled: 18:00</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#011F65] pt-4">
              <Link
                href="/production/work-orders"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 hover:border-[#2078CF] hover:bg-[#0E4EB2]"
              >
                <span>Work Orders</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2078CF]" />
              </Link>
              <Link
                href="/production/plans"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 hover:border-[#2078CF] hover:bg-[#0E4EB2]"
              >
                <span>Production Plans</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2078CF]" />
              </Link>
              <Link
                href="/production/operations"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 hover:border-[#2078CF] hover:bg-[#0E4EB2]"
              >
                <span>Operation Execution</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2078CF]" />
              </Link>
            </div>
          </div>

          {/* DOMAIN 02 (4 cols) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#011F65] bg-[#020C47] p-6 sm:p-7 lg:col-span-4 transition-colors duration-200 hover:border-[#2078CF]">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#011F65] bg-[#000521] text-[#2078CF]">
                  <Wrench className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2078CF]">
                    DOMAIN 02 // ASSETS
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#F4F7FF] sm:text-xl">
                    Equipment Fleet
                  </h3>
                </div>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-[#9EB2DB]">
                Centralized machinery fleet registry with runtime telemetry and automated preventative
                maintenance work orders.
              </p>

              <div className="mt-5 space-y-2 rounded-lg border border-[#011F65] bg-[#000521] p-3.5 font-mono text-xs tabular-nums">
                <div className="flex items-center justify-between text-[#F4F7FF]">
                  <span>Fleet Uptime OEE</span>
                  <span className="font-bold text-[#2078CF]">98.8%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#011F65]">
                  <div className="h-full rounded-full bg-[#2078CF]" style={{ width: "98.8%" }} />
                </div>
                <div className="flex justify-between pt-1 text-[11px] text-[#9EB2DB]">
                  <span>14 Units Logged</span>
                  <span>0 E-Stops</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#011F65] pt-4">
              <Link
                href="/machines"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 hover:border-[#2078CF] hover:bg-[#0E4EB2]"
              >
                <span>Machines Directory</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2078CF]" />
              </Link>
              <Link
                href="/maintenance/work-orders"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 hover:border-[#2078CF] hover:bg-[#0E4EB2]"
              >
                <span>Maintenance</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2078CF]" />
              </Link>
            </div>
          </div>

          {/* DOMAIN 03 (4 cols) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#011F65] bg-[#020C47] p-6 sm:p-7 lg:col-span-4 transition-colors duration-200 hover:border-[#2078CF]">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#011F65] bg-[#000521] text-[#2078CF]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2078CF]">
                    DOMAIN 03 // QUALITY
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#F4F7FF] sm:text-xl">
                    Quality Compliance
                  </h3>
                </div>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-[#9EB2DB]">
                Log dimensional defects, track root-cause corrective actions, and quarantine
                non-compliant lots with audit-ready traceability.
              </p>

              <div className="mt-5 space-y-2 rounded-lg border border-[#011F65] bg-[#000521] p-3.5 font-mono text-xs tabular-nums">
                <div className="flex items-center justify-between text-[#F4F7FF]">
                  <span>Batch Scrap Rate</span>
                  <span className="font-bold text-[#2078CF]">0.04%</span>
                </div>
                <div className="flex items-center justify-between pt-1 text-[11px] text-[#9EB2DB]">
                  <span>Audit Pass Rate</span>
                  <span className="font-semibold text-[#F4F7FF]">99.4% Verified</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#9EB2DB]">
                  <span>Critical Defects</span>
                  <span className="font-bold text-[#2078CF]">0 Active</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#011F65] pt-4">
              <Link
                href="/quality/issues"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 hover:border-[#2078CF] hover:bg-[#0E4EB2]"
              >
                <span>Quality Issues</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2078CF]" />
              </Link>
              <Link
                href="/quality/details"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 hover:border-[#2078CF] hover:bg-[#0E4EB2]"
              >
                <span>Audit Details</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2078CF]" />
              </Link>
            </div>
          </div>

          {/* DOMAIN 04 (8 cols) */}
          <div className="flex flex-col justify-between rounded-xl border border-[#011F65] bg-[#020C47] p-6 sm:p-7 lg:col-span-8 transition-colors duration-200 hover:border-[#2078CF]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#011F65] bg-[#000521] text-[#2078CF]">
                    <Layers className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2078CF]">
                      DOMAIN 04 // SUPPLY CHAIN
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#F4F7FF] sm:text-xl">
                      BOM Hierarchy & Material Logistics
                    </h3>
                  </div>
                </div>
                <span className="rounded-full border border-[#011F65] bg-[#000521] px-3 py-1 font-mono text-xs text-[#9EB2DB] tabular-nums">
                  4 Modules
                </span>
              </div>

              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#9EB2DB]">
                Define recursive multi-tier bills of materials with fractional consumption rates.
                Connect purchase orders directly with certified suppliers and automated inventory stock receipts.
              </p>

              <div className="mt-5 rounded-lg border border-[#011F65] bg-[#000521] p-3.5 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-[#011F65] pb-2 text-[#9EB2DB]">
                  <span>BILL OF MATERIALS SPEC // BOM-TURB-09</span>
                  <span className="font-semibold text-[#2078CF]">Revision 2.4</span>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 tabular-nums">
                  <div className="rounded-md border border-[#011F65] bg-[#020C47] p-2.5">
                    <span className="text-[10px] text-[#9EB2DB]">Total Components</span>
                    <span className="block font-bold text-[#F4F7FF]">14 Child Items</span>
                  </div>
                  <div className="rounded-md border border-[#011F65] bg-[#020C47] p-2.5">
                    <span className="text-[10px] text-[#9EB2DB]">Active Suppliers</span>
                    <span className="block font-bold text-[#F4F7FF]">3 Certified Vendors</span>
                  </div>
                  <div className="rounded-md border border-[#011F65] bg-[#020C47] p-2.5">
                    <span className="text-[10px] text-[#9EB2DB]">Inventory Status</span>
                    <span className="block font-bold text-[#2078CF]">All Stocked</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#011F65] pt-4">
              <Link
                href="/bom"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 hover:border-[#2078CF] hover:bg-[#0E4EB2]"
              >
                <span>BOM Recipes</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2078CF]" />
              </Link>
              <Link
                href="/inventory/stock"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 hover:border-[#2078CF] hover:bg-[#0E4EB2]"
              >
                <span>Stock Inventory</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2078CF]" />
              </Link>
              <Link
                href="/purchase/orders"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 hover:border-[#2078CF] hover:bg-[#0E4EB2]"
              >
                <span>Purchase Orders</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2078CF]" />
              </Link>
              <Link
                href="/suppliers"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-1.5 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 hover:border-[#2078CF] hover:bg-[#0E4EB2]"
              >
                <span>Suppliers</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2078CF]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
