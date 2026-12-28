"use client";

import {
  Boxes,
  Cpu,
  FilePlus2,
  FileText,
  LogOut,
  Package,
  PackagePlus,
  Plus,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import DashboardModuleGrid from "@/components/dashboard/DashboardModuleGrid";
import Badge from "@/components/ui/Badge";
import Spinner from "@/components/ui/Spinner";
import { useAuth } from "@/hooks/useAuth";
import { useList } from "@/hooks/useList";
import { inventoryService } from "@/services/inventory.service";
import { machineService } from "@/services/machine.service";
import { productService } from "@/services/product.service";
import { workOrderService } from "@/services/workOrder.service";
import { findMeta } from "@/types/common";
import { PRIORITIES, WORK_ORDER_STATUSES } from "@/types/production";
import { formatDate } from "@/utils/format";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const workOrders = useList(workOrderService.list, "Could not load work orders.");
  const machines = useList(machineService.list, "Could not load machines.");
  const stock = useList(inventoryService.list, "Could not load stock.");
  const products = useList(productService.list, "Could not load products.");

  const isRefreshing = workOrders.loading || machines.loading || stock.loading || products.loading;

  const name = user ? user.username || user.email.split("@")[0] : "Supervisor";

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
    } finally {
      setLoggingOut(false);
    }
  }

  function handleRefresh() {
    workOrders.reload();
    machines.reload();
    stock.reload();
    products.reload();
  }

  const runningWorkOrders = workOrders.items.filter((o) => o.status === "IN_PROGRESS");
  const lowStockItems = stock.items.filter(
    (i) => i.quantity - i.reservedQuantity <= (i.reorderLevel || 0) && (i.reorderLevel || 0) > 0,
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#011F65] pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2078CF] bg-[#020C47] border border-[#011F65] px-2.5 py-0.5 rounded-full">
              OPERATIONS // COMMAND DECK
            </span>
            <span className="text-[#011F65] font-mono">•</span>
            <span className="font-mono text-xs text-[#9EB2DB]">
              User: <span className="text-[#F4F7FF] font-semibold">{name}</span>
            </span>
          </div>
          <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F4F7FF] sm:text-3xl">
            Operations Dashboard
          </h1>
          <p className="mt-1 text-xs text-[#9EB2DB]">
            Real-time overview of manufacturing orders, machinery registry, warehouse stock, and catalog specifications.
          </p>
        </div>

        {/* Quick Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            title="Refresh dashboard data"
            className="ui-pressable inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#020C47] px-3.5 py-2 text-xs font-semibold text-[#F4F7FF] hover:border-[#2078CF] transition disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-[#2078CF]" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <Link
            href="/production/work-orders"
            className="ui-pressable inline-flex items-center gap-1.5 rounded-full bg-[#0E4EB2] px-4 py-2 text-xs font-semibold text-[#F4F7FF] hover:bg-[#2078CF] transition"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            <span>Dispatch Order</span>
          </Link>

          <Link
            href="/products/add"
            className="ui-pressable inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#020C47] px-3.5 py-2 text-xs font-semibold text-[#F4F7FF] hover:border-[#2078CF] transition"
          >
            <PackagePlus className="h-3.5 w-3.5 text-[#2078CF]" />
            <span>Add Part</span>
          </Link>

          {user && (
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              title="Sign out"
              className="ui-pressable inline-flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3.5 py-2 text-xs font-medium text-[#9EB2DB] hover:border-rose-500/60 hover:bg-rose-950/40 hover:text-rose-300 transition disabled:opacity-50"
            >
              {loggingOut ? <Spinner className="h-3.5 w-3.5" /> : <LogOut className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">Logout</span>
            </button>
          )}
        </div>
      </div>

      {/* Four Operational Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/production/work-orders"
          className="ui-hover-card ui-pressable border border-[#011F65] bg-[#020C47] rounded-xl p-4 sm:p-5 space-y-2 block"
        >
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#9EB2DB]">
            <span className="flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-[#2078CF]" />
              Work Orders
            </span>
            <span className="font-mono text-[11px] text-[#2078CF] font-semibold">Production</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-[#F4F7FF] tracking-tight tabular-nums">
              {workOrders.loading ? "..." : workOrders.items.length}
            </span>
            <span className="text-xs font-mono text-[#9EB2DB]">orders logged</span>
          </div>
          <p className="text-[11px] text-[#9EB2DB] font-mono tabular-nums">
            {workOrders.loading
              ? "Checking orders..."
              : workOrders.items.length === 0
              ? "No active work orders"
              : `${runningWorkOrders.length} in progress on floor`}
          </p>
        </Link>

        <Link
          href="/machines"
          className="ui-hover-card ui-pressable border border-[#011F65] bg-[#020C47] rounded-xl p-4 sm:p-5 space-y-2 block"
        >
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#9EB2DB]">
            <span className="flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-[#2078CF]" />
              Plant Machinery
            </span>
            <span className="font-mono text-[11px] text-[#2078CF] font-semibold">Equipment</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-[#F4F7FF] tracking-tight tabular-nums">
              {machines.loading ? "..." : machines.items.length}
            </span>
            <span className="text-xs font-mono text-[#9EB2DB]">units registered</span>
          </div>
          <p className="text-[11px] text-[#9EB2DB] font-mono tabular-nums">
            {machines.loading
              ? "Querying fleet..."
              : machines.items.length === 0
              ? "No machines registered"
              : `${machines.items.filter((m) => m.isActive).length} active in plant`}
          </p>
        </Link>

        <Link
          href="/inventory/stock"
          className="ui-hover-card ui-pressable border border-[#011F65] bg-[#020C47] rounded-xl p-4 sm:p-5 space-y-2 block"
        >
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#9EB2DB]">
            <span className="flex items-center gap-1.5">
              <Boxes className="h-3.5 w-3.5 text-[#2078CF]" />
              Stock Balances
            </span>
            <span className="font-mono text-[11px] text-[#2078CF] font-semibold">Warehouse</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-[#F4F7FF] tracking-tight tabular-nums">
              {stock.loading ? "..." : stock.items.length}
            </span>
            <span className="text-xs font-mono text-[#9EB2DB]">material SKUs</span>
          </div>
          <p className="text-[11px] text-[#9EB2DB] font-mono tabular-nums">
            {stock.loading
              ? "Checking warehouse..."
              : stock.items.length === 0
              ? "Stock ledger empty"
              : lowStockItems.length > 0
              ? `${lowStockItems.length} low buffer items`
              : "Inventory levels optimal"}
          </p>
        </Link>

        <Link
          href="/products"
          className="ui-hover-card ui-pressable border border-[#011F65] bg-[#020C47] rounded-xl p-4 sm:p-5 space-y-2 block"
        >
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#9EB2DB]">
            <span className="flex items-center gap-1.5">
              <Package className="h-3.5 w-3.5 text-[#2078CF]" />
              Product Catalog
            </span>
            <span className="font-mono text-[11px] text-[#2078CF] font-semibold">Master Data</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-[#F4F7FF] tracking-tight tabular-nums">
              {products.loading ? "..." : products.items.length}
            </span>
            <span className="text-xs font-mono text-[#9EB2DB]">catalog items</span>
          </div>
          <p className="text-[11px] text-[#9EB2DB] font-mono tabular-nums">
            {products.loading
              ? "Loading catalog..."
              : products.items.length === 0
              ? "No catalog items"
              : "Active engineering specs"}
          </p>
        </Link>
      </div>

      {/* Real Floor Work Orders Section */}
      <div className="border border-[#011F65] bg-[#020C47] rounded-xl overflow-hidden shadow-lg">
        <div className="px-5 py-4 border-b border-[#011F65] bg-[#000521] flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#F4F7FF]">
              Active Floor Work Orders
            </h2>
            <p className="text-[11px] text-[#9EB2DB] mt-0.5">
              Current production batch runs dispatched to plant workstations.
            </p>
          </div>
          <Link
            href="/production/work-orders"
            className="ui-pressable text-xs font-semibold text-[#2078CF] hover:text-[#F4F7FF] inline-flex items-center gap-1 shrink-0"
          >
            <span>Manage All Orders</span>
          </Link>
        </div>

        {workOrders.loading ? (
          <div className="flex flex-col items-center justify-center p-14 text-[#9EB2DB]">
            <Spinner className="h-7 w-7 text-[#2078CF]" />
            <p className="mt-3 text-xs font-semibold">Querying production work orders…</p>
          </div>
        ) : workOrders.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#011F65] bg-[#000521] text-[#2078CF]">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-sm font-bold text-[#F4F7FF]">
              No work orders dispatched yet
            </h3>
            <p className="mt-1 text-xs text-[#9EB2DB] max-w-sm">
              Work orders link products to production lines and track completed units and scrap rates.
            </p>
            <Link
              href="/production/work-orders"
              className="ui-pressable mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0E4EB2] px-4 py-2 text-xs font-semibold text-[#F4F7FF] hover:bg-[#2078CF] transition"
            >
              <Plus className="h-3.5 w-3.5" /> Dispatch First Work Order
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#011F65] bg-[#000521] text-[11px] font-bold uppercase tracking-wider text-[#9EB2DB] font-mono">
                  <th className="py-3 px-5">Order #</th>
                  <th className="py-3 px-5">Target Product</th>
                  <th className="py-3 px-5 text-right">Planned Qty</th>
                  <th className="py-3 px-5">Priority</th>
                  <th className="py-3 px-5">Status</th>
                  <th className="py-3 px-5">Due Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#011F65]/60 font-mono tabular-nums">
                {workOrders.items.slice(0, 5).map((o) => (
                  <tr key={o._id} className="hover:bg-[#011F65]/40 transition-colors">
                    <td className="py-3.5 px-5 font-bold text-[#F4F7FF]">
                      <Link href="/production/work-orders" className="hover:text-[#2078CF] transition">
                        {o.workOrderNumber}
                      </Link>
                    </td>
                    <td className="py-3.5 px-5 font-sans font-semibold text-[#F4F7FF]">
                      {o.product ? o.product.name : <span className="text-[#9EB2DB]">Unspecified</span>}
                    </td>
                    <td className="py-3.5 px-5 text-right font-bold text-[#F4F7FF]">
                      {o.plannedQuantity.toLocaleString()}{" "}
                      <span className="text-xs font-normal text-[#9EB2DB] font-sans">
                        {o.product?.unit ?? "units"}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 font-sans">
                      <Badge meta={findMeta(PRIORITIES, o.priority)} />
                    </td>
                    <td className="py-3.5 px-5 font-sans">
                      <Badge meta={findMeta(WORK_ORDER_STATUSES, o.status)} />
                    </td>
                    <td className="py-3.5 px-5 text-[#9EB2DB]">
                      {formatDate(o.dueDate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Complete Operations Console Directory */}
      <DashboardModuleGrid />
    </div>
  );
}
