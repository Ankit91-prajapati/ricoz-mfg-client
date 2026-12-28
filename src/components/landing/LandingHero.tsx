"use client";

import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Factory,
  Gauge,
  Play,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type CockpitTab = "execution" | "equipment" | "quality";

export default function LandingHero() {
  const [activeTab, setActiveTab] = useState<CockpitTab>("execution");

  return (
    <section
      className="relative overflow-hidden bg-[#000521] pt-10 pb-16 md:pt-16 md:pb-24"
    >
      {/* Bespoke Editorial Hero Background Image */}
      <img
        src="/images/hero-factory-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
      />

      {/* Multi-layer Ricoz Gradient & Vignette Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#000521] via-[#000521]/85 to-[#000521]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#000521] via-transparent to-[#000521]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top: Asymmetric Editorial Hero */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Live Operational Status Capsule */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#011F65] bg-[#020C47] px-3.5 py-1.5 font-mono text-xs text-[#9EB2DB]">
              <span className="h-2 w-2 rounded-full bg-[#2078CF]" />
              <span className="font-bold text-[#2078CF]">RCZ-OS //</span>
              <span className="font-semibold text-[#F4F7FF]">
                ENTERPRISE MANUFACTURING OS
              </span>
            </div>

            {/* Editorial Headline with Bespoke Outline Stroke Word */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-[#F4F7FF] sm:text-5xl lg:text-[4rem] leading-[1.06]">
              The factory floor,{" "}
              <span className="ricoz-stroke-text inline-block">
                orchestrated.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-2xl text-base leading-relaxed text-[#9EB2DB] sm:text-lg">
              Ricoz unifies multi-line production scheduling, live machine telemetry,
              sub-millimeter quality control, and hierarchical bills of materials
              into a singular operational cockpit.
            </p>

            {/* Technical Credential Chips */}
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#011F65] bg-[#020C47] px-3 py-1.5 text-[#9EB2DB]">
                <Activity className="h-3.5 w-3.5 text-[#2078CF]" />
                <span>
                  Line Pace: <strong className="text-[#F4F7FF] tabular-nums">42s / Unit</strong>
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#011F65] bg-[#020C47] px-3 py-1.5 text-[#9EB2DB]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#2078CF]" />
                <span>
                  Tolerance: <strong className="text-[#F4F7FF] tabular-nums">±0.005mm</strong>
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#011F65] bg-[#020C47] px-3 py-1.5 text-[#9EB2DB]">
                <Zap className="h-3.5 w-3.5 text-[#2078CF]" />
                <span>
                  Benchmark OEE: <strong className="text-[#F4F7FF] tabular-nums">92.8%</strong>
                </span>
              </div>
            </div>

            {/* Primary Pill CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/sign-up"
                className="ui-pressable group inline-flex items-center gap-2 rounded-full bg-[#0E4EB2] px-6 py-3.5 text-sm font-semibold text-[#F4F7FF] transition-all duration-200 ease-out hover:bg-[#2078CF]"
              >
                <span>Launch Ricoz Platform</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
              </Link>

              <Link
                href="/dashboard"
                className="ui-pressable inline-flex items-center gap-2 rounded-full border border-[#011F65] bg-[#020C47] px-5 py-3.5 text-sm font-semibold text-[#F4F7FF] transition-all duration-200 ease-out hover:border-[#2078CF]"
              >
                <span>Live Factory Cockpit</span>
              </Link>

              <a
                href="#onboarding"
                className="ui-pressable inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521]/60 px-4 py-3.5 text-sm font-semibold text-[#2078CF] transition-all duration-200 ease-out hover:border-[#2078CF] hover:text-[#F4F7FF]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Onboarding Tour</span>
              </a>
            </div>
          </div>

          {/* Right Column (5 cols): Workcell Telemetry Console */}
          <div className="lg:col-span-5">
            <div className="ui-hover-card rounded-xl border border-[#011F65] bg-[#020C47] overflow-hidden shadow-2xl shadow-[#000521]/80">
              <div className="flex items-center justify-between border-b border-[#011F65] bg-[#000521] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#2078CF]" />
                  <span className="font-mono text-xs font-bold text-[#F4F7FF] uppercase tracking-wider">
                    Workcell Telemetry
                  </span>
                </div>
                <span className="rounded-md border border-[#011F65] bg-[#020C47] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2078CF]">
                  SIMULATED // CELL 01
                </span>
              </div>

              <div className="p-4 space-y-3.5">
                {/* Active Batch Order */}
                <div className="rounded-lg border border-[#011F65] bg-[#000521] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#F4F7FF] tabular-nums">
                      WO-8821 // Impeller B7
                    </span>
                    <span className="rounded-md border border-[#011F65] bg-[#020C47] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2078CF] tabular-nums">
                      IN CYCLE (78%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#011F65] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#2078CF] transition-all duration-500 ease-out"
                      style={{ width: "78%" }}
                    />
                  </div>
                  <div className="flex justify-between font-mono text-[11px] text-[#9EB2DB] tabular-nums">
                    <span>Target: 1,200 Units</span>
                    <span className="text-[#F4F7FF]">Scrap: 0.08%</span>
                  </div>
                </div>

                {/* Spindle & Thermal Strip */}
                <div className="grid grid-cols-2 gap-2.5 font-mono">
                  <div className="rounded-lg border border-[#011F65] bg-[#000521] p-3">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9EB2DB]">
                      Spindle RPM
                    </span>
                    <span className="mt-0.5 block text-lg font-bold text-[#F4F7FF] tabular-nums">
                      12,400
                    </span>
                    <span className="mt-0.5 block text-[10px] text-[#2078CF]">
                      84% rated load
                    </span>
                  </div>
                  <div className="rounded-lg border border-[#011F65] bg-[#000521] p-3">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9EB2DB]">
                      Thermal Index
                    </span>
                    <span className="mt-0.5 block text-lg font-bold text-[#F4F7FF] tabular-nums">
                      48.2°C
                    </span>
                    <span className="mt-0.5 block text-[10px] text-[#2078CF]">
                      Within ±2°C band
                    </span>
                  </div>
                </div>

                {/* Hydraulic Pressure */}
                <div className="flex items-center justify-between rounded-lg border border-[#011F65] bg-[#000521] p-3 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <Gauge className="h-4 w-4 text-[#2078CF]" />
                    <span className="text-[#9EB2DB]">Hydraulic Pressure</span>
                  </div>
                  <span className="font-bold text-[#F4F7FF] tabular-nums">210.4 Bar</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle: Interactive Factory Digital Twin Cockpit */}
        <div
          id="capabilities"
          className="mt-16 scroll-mt-24 rounded-xl border border-[#011F65] bg-[#020C47] overflow-hidden shadow-2xl shadow-[#000521]/80"
        >
          {/* Cockpit Header & Mode Switcher */}
          <div className="flex flex-col gap-4 border-b border-[#011F65] bg-[#000521] p-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0E4EB2] text-[#F4F7FF]">
                <Factory className="h-4 w-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-sm font-bold uppercase tracking-tight text-[#F4F7FF]">
                    Ricoz Factory Digital Twin Cockpit
                  </h2>
                  <span className="rounded-full border border-[#011F65] bg-[#020C47] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2078CF]">
                    SIMULATOR ACTIVE
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#9EB2DB]">
                  Select an operational mode to inspect shop-floor parameters.
                </p>
              </div>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#011F65] bg-[#020C47] p-1 font-mono text-xs">
              <button
                type="button"
                onClick={() => setActiveTab("execution")}
                className={`ui-pressable flex items-center gap-1.5 rounded-md px-3.5 py-1.5 font-semibold transition-all duration-200 ease-out ${
                  activeTab === "execution"
                    ? "bg-[#0E4EB2] text-[#F4F7FF]"
                    : "text-[#9EB2DB] hover:bg-[#011F65]/60 hover:text-[#F4F7FF]"
                }`}
              >
                <Cpu className="h-3.5 w-3.5" />
                <span>01 // Floor</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("equipment")}
                className={`ui-pressable flex items-center gap-1.5 rounded-md px-3.5 py-1.5 font-semibold transition-all duration-200 ease-out ${
                  activeTab === "equipment"
                    ? "bg-[#0E4EB2] text-[#F4F7FF]"
                    : "text-[#9EB2DB] hover:bg-[#011F65]/60 hover:text-[#F4F7FF]"
                }`}
              >
                <Wrench className="h-3.5 w-3.5" />
                <span>02 // Fleet</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("quality")}
                className={`ui-pressable flex items-center gap-1.5 rounded-md px-3.5 py-1.5 font-semibold transition-all duration-200 ease-out ${
                  activeTab === "quality"
                    ? "bg-[#0E4EB2] text-[#F4F7FF]"
                    : "text-[#9EB2DB] hover:bg-[#011F65]/60 hover:text-[#F4F7FF]"
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>03 // Metrology</span>
              </button>
            </div>
          </div>

          {/* Dynamic Cockpit Content */}
          <div className="p-5 sm:p-6 min-h-[220px]">
            {activeTab === "execution" && (
              <div key="execution" className="ui-tab-fade grid gap-4 lg:grid-cols-3">
                <div className="ui-hover-card rounded-lg border border-[#011F65] bg-[#000521] p-4 space-y-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2078CF]">
                    Work Order Queue
                  </span>
                  <p className="font-display text-sm font-bold text-[#F4F7FF]">
                    WO-8821 // Turbine Impeller B7
                  </p>
                  <p className="text-xs text-[#9EB2DB]">
                    Station 01: 5-Axis Vertical Milling Center
                  </p>
                  <div className="space-y-1.5 pt-1 font-mono text-xs tabular-nums">
                    <div className="flex justify-between text-[#9EB2DB]">
                      <span>Batch Completed</span>
                      <span className="font-bold text-[#2078CF]">936 / 1,200 (78%)</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#011F65] overflow-hidden">
                      <div className="h-full rounded-full bg-[#2078CF]" style={{ width: "78%" }} />
                    </div>
                  </div>
                </div>

                <div className="ui-hover-card rounded-lg border border-[#011F65] bg-[#000521] p-4 space-y-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2078CF]">
                    BOM Allocation
                  </span>
                  <p className="font-display text-sm font-bold text-[#F4F7FF]">
                    Inconel 718 Round Bar (60mm)
                  </p>
                  <p className="text-xs text-[#9EB2DB]">Lot: LOT-2026-X12 • Bin: A3-04</p>
                  <div className="space-y-2 pt-1 font-mono text-xs tabular-nums">
                    <div className="flex items-center justify-between rounded-md border border-[#011F65] bg-[#020C47] p-2">
                      <span className="text-[#9EB2DB]">Reserved</span>
                      <span className="font-bold text-[#F4F7FF]">480 kg</span>
                    </div>
                    <div className="flex items-center justify-between rounded-md border border-[#011F65] bg-[#020C47] p-2">
                      <span className="text-[#9EB2DB]">Warehouse Balance</span>
                      <span className="font-bold text-[#2078CF]">1,240 kg</span>
                    </div>
                  </div>
                </div>

                <div className="ui-hover-card rounded-lg border border-[#011F65] bg-[#000521] p-4 space-y-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2078CF]">
                    Routing Stage
                  </span>
                  <p className="font-display text-sm font-bold text-[#F4F7FF]">
                    Step 03 // Precision Finish
                  </p>
                  <p className="text-xs text-[#9EB2DB]">Operator: Station Cell Alpha</p>
                  <div className="space-y-1.5 pt-1 font-mono text-xs">
                    <div className="flex items-center gap-2 text-[#F4F7FF]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2078CF]" />
                      <span>Step 01: Raw Ingot Staging</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#F4F7FF]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2078CF]" />
                      <span>Step 02: CNC Primary Face</span>
                    </div>
                    <div className="flex items-center gap-2 font-bold text-[#2078CF]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2078CF]" />
                      <span>Step 03: Optical Inspection</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "equipment" && (
              <div key="equipment" className="ui-tab-fade grid gap-4 lg:grid-cols-3">
                <div className="ui-hover-card rounded-lg border border-[#011F65] bg-[#000521] p-4 space-y-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2078CF]">
                    Operating State
                  </span>
                  <p className="font-display text-sm font-bold text-[#F4F7FF]">
                    CNC Milling Cell 01 (MCH-004)
                  </p>
                  <p className="text-xs text-[#9EB2DB]">Status: Running at full capacity</p>
                  <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs tabular-nums">
                    <div className="rounded-md border border-[#011F65] bg-[#020C47] p-2">
                      <span className="text-[10px] text-[#9EB2DB]">Spindle</span>
                      <span className="block font-bold text-[#F4F7FF]">12,400 RPM</span>
                    </div>
                    <div className="rounded-md border border-[#011F65] bg-[#020C47] p-2">
                      <span className="text-[10px] text-[#9EB2DB]">Bearing</span>
                      <span className="block font-bold text-[#2078CF]">42°C Normal</span>
                    </div>
                  </div>
                </div>

                <div className="ui-hover-card rounded-lg border border-[#011F65] bg-[#000521] p-4 space-y-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2078CF]">
                    Maintenance Queue
                  </span>
                  <p className="font-display text-sm font-bold text-[#F4F7FF]">
                    MWO-2026-019 // Hydraulic Flush
                  </p>
                  <p className="text-xs text-[#9EB2DB]">Type: Preventative Maintenance</p>
                  <div className="space-y-2 pt-1 font-mono text-xs tabular-nums">
                    <div className="flex items-center justify-between rounded-md border border-[#011F65] bg-[#020C47] p-2">
                      <span className="text-[#9EB2DB]">Run Hours</span>
                      <span className="font-bold text-[#F4F7FF]">1,248 / 1,500 Hrs</span>
                    </div>
                    <div className="flex items-center justify-between rounded-md border border-[#011F65] bg-[#020C47] p-2">
                      <span className="text-[#9EB2DB]">Next Trigger</span>
                      <span className="font-bold text-[#2078CF]">42 Run Hours</span>
                    </div>
                  </div>
                </div>

                <div className="ui-hover-card rounded-lg border border-[#011F65] bg-[#000521] p-4 space-y-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2078CF]">
                    Fleet Utilization
                  </span>
                  <p className="font-display text-sm font-bold text-[#F4F7FF]">
                    15 Registered Workstations
                  </p>
                  <p className="text-xs text-[#9EB2DB]">Plant Line Utilization Rate</p>
                  <div className="space-y-1.5 pt-1 font-mono text-xs tabular-nums">
                    <div className="flex justify-between text-[#F4F7FF]">
                      <span>OEE</span>
                      <span className="font-bold text-[#2078CF]">92.8%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#011F65] overflow-hidden">
                      <div className="h-full rounded-full bg-[#2078CF]" style={{ width: "92.8%" }} />
                    </div>
                  </div>
                  <div className="border-t border-[#011F65] pt-2 font-mono text-[11px] text-[#9EB2DB]">
                    14 Active • 1 Calibration Staged
                  </div>
                </div>
              </div>
            )}

            {activeTab === "quality" && (
              <div key="quality" className="ui-tab-fade grid gap-4 lg:grid-cols-3">
                <div className="ui-hover-card rounded-lg border border-[#011F65] bg-[#000521] p-4 space-y-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2078CF]">
                    Inspection Checkpoints
                  </span>
                  <p className="font-display text-sm font-bold text-[#F4F7FF]">
                    BOM Formulation P-10024
                  </p>
                  <p className="text-xs text-[#9EB2DB]">Optical CMM Automated Verification</p>
                  <div className="space-y-2 pt-1 font-mono text-xs tabular-nums">
                    <div className="flex items-center justify-between rounded-md border border-[#011F65] bg-[#020C47] p-2">
                      <span className="text-[#9EB2DB]">Tolerance</span>
                      <span className="font-bold text-[#2078CF]">±0.005 mm</span>
                    </div>
                    <div className="flex items-center justify-between rounded-md border border-[#011F65] bg-[#020C47] p-2">
                      <span className="text-[#9EB2DB]">Deviation Mean</span>
                      <span className="font-bold text-[#F4F7FF]">+0.0008 mm</span>
                    </div>
                  </div>
                </div>

                <div className="ui-hover-card rounded-lg border border-[#011F65] bg-[#000521] p-4 space-y-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2078CF]">
                    Defect Classification
                  </span>
                  <p className="font-display text-sm font-bold text-[#F4F7FF]">
                    Zero Critical Defects
                  </p>
                  <p className="text-xs text-[#9EB2DB]">Audit Pass Rate: 99.1%</p>
                  <div className="space-y-2 pt-1 font-mono text-xs tabular-nums">
                    <div className="flex items-center justify-between rounded-md border border-[#011F65] bg-[#020C47] p-2">
                      <span className="text-[#9EB2DB]">Critical / Functional</span>
                      <span className="font-bold text-[#2078CF]">0 Logged</span>
                    </div>
                    <div className="flex items-center justify-between rounded-md border border-[#011F65] bg-[#020C47] p-2">
                      <span className="text-[#9EB2DB]">Surface Blemish</span>
                      <span className="text-[#F4F7FF]">2 Quarantined</span>
                    </div>
                  </div>
                </div>

                <div className="ui-hover-card rounded-lg border border-[#011F65] bg-[#000521] p-4 space-y-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2078CF]">
                    Multi-Level Traceability
                  </span>
                  <p className="font-display text-sm font-bold text-[#F4F7FF]">
                    18 Sub-Assemblies Verified
                  </p>
                  <p className="text-xs text-[#9EB2DB]">Lot & Batch Tracking Active</p>
                  <div className="space-y-1.5 pt-1 font-mono text-xs">
                    <div className="flex items-center gap-2 text-[#F4F7FF]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2078CF]" />
                      <span>Material Certificate 3.1</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#F4F7FF]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2078CF]" />
                      <span>Heat Treat Stamp Valid</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#F4F7FF]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2078CF]" />
                      <span>Supplier Linked [SUP-003]</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Architecture Ribbon */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#011F65] bg-[#000521] px-5 py-3.5 font-mono text-xs text-[#9EB2DB]">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2078CF]" />
              <span className="font-bold text-[#F4F7FF]">
                PLATFORM ARCHITECTURE // INDUSTRIAL GRADE
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 tabular-nums">
              <span>
                <strong className="text-[#F4F7FF]">4</strong> Domains
              </span>
              <span className="text-[#011F65]">•</span>
              <span>
                <strong className="text-[#F4F7FF]">13</strong> Modules
              </span>
              <span className="text-[#011F65]">•</span>
              <span>
                <strong className="text-[#F4F7FF]">100%</strong> Traceability
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
