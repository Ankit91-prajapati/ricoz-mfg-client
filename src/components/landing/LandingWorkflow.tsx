"use client";

import {
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Network,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

const stages = [
  {
    step: "01",
    phase: "PHASE 01 // SOURCING",
    title: "BOM Formulation & Sourcing",
    subtitle: "Establish material recipes and component tree",
    icon: Network,
    description:
      "Construct multi-level Bills of Materials (BOM), calculate material ratios, register verified suppliers, and issue automated replenishment purchase orders.",
    deliverable: "Verified BOM & Supplier Contracts",
    stats: "18 Sub-Assemblies • 100% Traceability",
  },
  {
    step: "02",
    phase: "PHASE 02 // PLANNING",
    title: "Master Production Planning",
    subtitle: "Allocate station capacity and line targets",
    icon: CalendarClock,
    description:
      "Build high-level production plans, sequence target completion windows, and convert forecasted demands into executable station work orders.",
    deliverable: "Released Work Orders & Line Schedules",
    stats: "Capacity Allocated • Batch Priorities Set",
  },
  {
    step: "03",
    phase: "PHASE 03 // EXECUTION",
    title: "Shop-Floor Operation Execution",
    subtitle: "Real-time dispatch and station monitoring",
    icon: ClipboardList,
    description:
      "Route operator jobs through active machine cells. Monitor live cycle telemetry, track completed unit counts, and instantly log scrap variances.",
    deliverable: "Live Batch Yields & Scrap Tally",
    stats: "99.4% Batch Yield • 12.4k RPM Monitored",
  },
  {
    step: "04",
    phase: "PHASE 04 // CLOSED-LOOP QA",
    title: "Quality Feedback & Tolerance Audit",
    subtitle: "Automated inspection and closed-loop learning",
    icon: ShieldCheck,
    description:
      "Verify parts against micron-level CMM optical tolerances. Quarantined defect root causes feed back directly into BOM and machine maintenance revisions.",
    deliverable: "ISO-Grade Audit Trail & Yield Feedback",
    stats: "±0.005mm Tolerance • Feeds Back to Phase 01",
  },
];

export default function LandingWorkflow() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="workflow"
      className="relative border-t border-[#011F65] bg-[#000521] py-16 md:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#011F65] bg-[#020C47] px-3.5 py-1 font-mono text-xs text-[#2078CF]">
            <RefreshCw className="h-3 w-3" />
            <span>CLOSED-LOOP MANUFACTURING PIPELINE</span>
          </div>
          <h2 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-[#F4F7FF] sm:text-4xl">
            From raw ingot to finished delivery.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9EB2DB] sm:text-base">
            A continuous four-stage operating cycle where quality telemetry feeds directly back
            into BOM formulations and scheduling optimization.
          </p>
        </div>

        {/* Stage Selector */}
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const isSelected = activeStage === idx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`rounded-xl border p-4 text-left transition-all duration-200 ease-out ${
                  isSelected
                    ? "border-[#2078CF] bg-[#0E4EB2]/25"
                    : "border-[#011F65] bg-[#020C47] hover:border-[#2078CF]/60"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs tabular-nums">
                  <span className={isSelected ? "font-bold text-[#2078CF]" : "text-[#9EB2DB]"}>
                    {stage.step}
                  </span>
                  <Icon className={`h-4 w-4 ${isSelected ? "text-[#2078CF]" : "text-[#9EB2DB]"}`} />
                </div>
                <p className="mt-2 truncate font-display text-sm font-bold text-[#F4F7FF]">
                  {stage.title}
                </p>
                <span className="mt-1 block truncate text-[11px] text-[#9EB2DB]">
                  {stage.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Stage Deep-Dive Card */}
        <div className="rounded-xl border border-[#011F65] bg-[#020C47] p-6 sm:p-8 shadow-2xl">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-[#011F65] bg-[#000521] px-3 py-0.5 font-mono text-xs font-medium text-[#2078CF]">
                {stages[activeStage].phase}
              </span>

              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#F4F7FF] sm:text-2xl">
                {stages[activeStage].title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#9EB2DB] sm:text-base">
                {stages[activeStage].description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#011F65] pt-4 font-mono text-xs text-[#9EB2DB]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#2078CF]" />
                  <span className="font-medium text-[#F4F7FF]">
                    {stages[activeStage].deliverable}
                  </span>
                </div>
                <span className="text-[#011F65]">•</span>
                <span className="text-[#2078CF]">{stages[activeStage].stats}</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="space-y-3 rounded-xl border border-[#011F65] bg-[#000521] p-5 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-[#011F65] pb-2 text-[#9EB2DB]">
                  <span>STAGE TELEMETRY // SYNC</span>
                  <span className="font-bold text-[#2078CF]">ACTIVE</span>
                </div>

                <div className="space-y-2 tabular-nums">
                  <div className="flex items-center justify-between rounded-lg border border-[#011F65] bg-[#020C47] p-2.5">
                    <span className="text-[#9EB2DB]">Current Phase</span>
                    <span className="font-bold text-[#F4F7FF]">
                      {stages[activeStage].step} of 04
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[#011F65] bg-[#020C47] p-2.5">
                    <span className="text-[#9EB2DB]">Feedback Continuity</span>
                    <span className="font-bold text-[#2078CF]">Closed-Loop Verified</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-[#011F65] bg-[#020C47] p-2.5">
                    <span className="text-[#9EB2DB]">Audit Compliance</span>
                    <span className="font-bold text-[#F4F7FF]">ISO-9001 Ready</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="mb-1.5 flex justify-between text-[10px] text-[#9EB2DB]">
                    <span>Sourcing</span>
                    <span>Planning</span>
                    <span>Execution</span>
                    <span>QA Loop</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#011F65]">
                    <div
                      className="h-full rounded-full bg-[#2078CF] transition-all duration-300 ease-out"
                      style={{ width: `${((activeStage + 1) / 4) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
