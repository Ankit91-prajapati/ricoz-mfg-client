"use client";

import {
  Activity,
  ArrowRight,
  Boxes,
  Cpu,
  FileSpreadsheet,
  FileText,
  Gauge,
  Layers,
  Package,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Wrench,
} from "lucide-react";
import Link from "next/link";

interface DomainRowProps {
  title: string;
  code: string;
  statusBadge: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

function DomainRow({ title, code, statusBadge, description, href, icon: Icon }: DomainRowProps) {
  return (
    <Link
      href={href}
      className="ui-pressable group flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-3.5 hover:bg-[#011F65]/40 active:bg-[#011F65]/60 transition-all duration-200 gap-2 sm:gap-4 border-l-2 border-transparent hover:border-[#2078CF] w-full min-w-0 overflow-hidden touch-manipulation"
    >
      <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#011F65] bg-[#000521] text-[#2078CF] group-hover:text-[#F4F7FF] group-hover:border-[#2078CF] transition-all duration-200 shrink-0 mt-0.5 sm:mt-0">
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-[#F4F7FF] group-hover:text-[#2078CF] transition-colors duration-200">
              {title}
            </span>
            <span className="font-mono text-[9px] text-[#9EB2DB] bg-[#000521] border border-[#011F65] px-1.5 py-0.5 rounded shrink-0">
              {code}
            </span>
          </div>
          <p className="text-[11px] text-[#9EB2DB] line-clamp-1 sm:line-clamp-2 mt-0.5 break-words">
            {description}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 font-mono text-xs w-full sm:w-auto pl-10.5 sm:pl-0">
        <span className="text-[10px] text-[#9EB2DB] bg-[#000521] border border-[#011F65] px-2 py-0.5 rounded transition-colors group-hover:border-[#2078CF] truncate max-w-[180px] sm:max-w-none">
          {statusBadge}
        </span>
        <span className="text-[#2078CF] group-hover:translate-x-1 transition-transform duration-200 shrink-0">
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export default function DashboardModuleGrid() {
  return (
    <div className="border border-[#011F65] bg-[#020C47] rounded-xl overflow-hidden shadow-lg w-full min-w-0">
      <div className="px-4 sm:px-5 py-3 sm:py-4 border-b border-[#011F65] bg-[#000521] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#F4F7FF]">
            Operations Console Directory
          </h2>
          <p className="text-[11px] text-[#9EB2DB] mt-0.5 break-words">
            Synchronized manufacturing execution, plant assets, inventory, and engineering specifications.
          </p>
        </div>
        <span className="font-mono text-[10px] sm:text-[11px] text-[#2078CF] bg-[#020C47] border border-[#011F65] px-2.5 py-0.5 rounded-full self-start sm:self-auto shrink-0 tabular-nums">
          12 WORKSPACES CONFIGURED
        </span>
      </div>

      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#011F65] w-full min-w-0">
        {/* Column 1: Shop Floor & Plant Equipment */}
        <div className="divide-y divide-[#011F65]/60 min-w-0">
          <div className="bg-[#000521]/70 px-3.5 sm:px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#2078CF] flex flex-wrap items-center justify-between gap-1">
            <span className="truncate">Domain 1: Shop Floor Execution</span>
            <span className="font-mono text-[10px] text-[#9EB2DB] shrink-0">DISPATCH & PLANS</span>
          </div>

          <DomainRow
            title="Production Work Orders"
            code="WO-CORE"
            statusBadge="Dispatch & Batches"
            description="Manage batch runs, schedule line releases, and record completed vs scrap parts."
            href="/production/work-orders"
            icon={FileText}
          />
          <DomainRow
            title="Production Plans"
            code="PLAN-MRP"
            statusBadge="Master Schedule"
            description="High-level production schedule, shift targets, and multi-line capacity planning."
            href="/production/plans"
            icon={Layers}
          />
          <DomainRow
            title="Workstation Operations"
            code="OP-EXEC"
            statusBadge="Step Execution"
            description="Machine-level operation dispatching, cycle timer logs, and operator assignments."
            href="/production/operations"
            icon={Activity}
          />

          <div className="bg-[#000521]/70 px-3.5 sm:px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#2078CF] flex flex-wrap items-center justify-between gap-1">
            <span className="truncate">Domain 2: Equipment & Plant Assets</span>
            <span className="font-mono text-[10px] text-[#9EB2DB] shrink-0">MACHINERY & SENSORS</span>
          </div>

          <DomainRow
            title="Machine Fleet Directory"
            code="FLEET-01"
            statusBadge="Equipment Registry"
            description="Plant equipment registry, capacity limits, power consumption, and location tags."
            href="/machines"
            icon={Cpu}
          />
          <DomainRow
            title="Live Machine Telemetry"
            code="SENS-IO"
            statusBadge="Sensor Console"
            description="Spindle speeds, hydraulic pressure curves, temperature telemetry, and vibration."
            href="/machines/details"
            icon={Gauge}
          />
          <DomainRow
            title="Maintenance Work Orders"
            code="MAINT-PM"
            statusBadge="PM & Repair"
            description="Preventive maintenance schedules, breakdown tickets, technician assignments."
            href="/maintenance/work-orders"
            icon={Wrench}
          />
        </div>

        {/* Column 2: Supply Chain & Engineering Specs */}
        <div className="divide-y divide-[#011F65]/60 min-w-0">
          <div className="bg-[#000521]/70 px-3.5 sm:px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#2078CF] flex flex-wrap items-center justify-between gap-1">
            <span className="truncate">Domain 3: Supply Chain & Materials</span>
            <span className="font-mono text-[10px] text-[#9EB2DB] shrink-0">WAREHOUSE & REORDERS</span>
          </div>

          <DomainRow
            title="Inventory & Stock Balances"
            code="INV-BAL"
            statusBadge="Warehouse Bins"
            description="Warehouse balances, safety stock alerts, location bins, and reserved materials."
            href="/inventory/stock"
            icon={Boxes}
          />
          <DomainRow
            title="Supplier & Vendor Registry"
            code="VEND-MGMT"
            statusBadge="Vendor Accounts"
            description="Certified vendor contacts, lead times, payment terms, and vendor quality ratings."
            href="/suppliers"
            icon={Truck}
          />
          <DomainRow
            title="Purchase Orders"
            code="PO-TRACK"
            statusBadge="Procurement"
            description="Raw material purchase orders, expected delivery dates, invoices, and line items."
            href="/purchase/orders"
            icon={ShoppingCart}
          />

          <div className="bg-[#000521]/70 px-3.5 sm:px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#2078CF] flex flex-wrap items-center justify-between gap-1">
            <span className="truncate">Domain 4: Engineering & Quality Assurance</span>
            <span className="font-mono text-[10px] text-[#9EB2DB] shrink-0">SPECIFICATIONS & QA</span>
          </div>

          <DomainRow
            title="Product Master Catalog"
            code="PART-CAT"
            statusBadge="Part Specifications"
            description="Finished goods, sub-assemblies, raw stock codes, and engineering specifications."
            href="/products"
            icon={Package}
          />
          <DomainRow
            title="Bills of Materials (BOM)"
            code="BOM-SPEC"
            statusBadge="Assembly Recipes"
            description="Hierarchical part trees, component ratios, and manufacturing assembly steps."
            href="/bom"
            icon={FileSpreadsheet}
          />
          <DomainRow
            title="Quality Control & Incidents"
            code="QA-LAB"
            statusBadge="Inspection Logs"
            description="Inspection sampling, non-conformance logs, defect types, and corrective actions."
            href="/quality/issues"
            icon={ShieldCheck}
          />
        </div>
      </div>
    </div>
  );
}
