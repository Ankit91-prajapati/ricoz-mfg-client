"use client";

import { ChevronDown, Factory } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { dashboardItem, navGroups } from "./nav-config";

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [hideAll, setHideAll] = useState(false);

  const DashIcon = dashboardItem.icon;
  const dashActive = pathname === dashboardItem.href;

  return (
    <nav className="flex h-full w-72 flex-col border-r border-[#011F65] bg-[#020C47] select-none">
      {/* Brand Header */}
      <div className="flex h-15 shrink-0 items-center justify-between border-b border-[#011F65] px-4">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="group flex items-center gap-3 rounded-lg p-1 transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF]"
        >
          <span className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-[#0E4EB2] text-[#F4F7FF] transition-colors duration-200 ease-out group-hover:bg-[#2078CF]">
            <Factory className="h-4 w-4" />
          </span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-base font-bold tracking-tight text-[#F4F7FF]">
                Ricoz
              </span>
              <span className="rounded-full border border-[#011F65] bg-[#000521] px-1.5 py-0.2 font-mono text-[9px] font-semibold text-[#2078CF]">
                MFG
              </span>
            </div>
            <span className="block text-[11px] font-medium text-[#9EB2DB]">
              Manufacturing OS
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation Scrollable Body */}
      <div className="theme-scrollbar flex-1 space-y-1.5 overflow-y-auto px-3 py-3.5">
        {/* Dashboard Command Link */}
        <div
          className={`flex items-center rounded-lg border transition-all duration-200 ease-out ${
            dashActive
              ? "border-[#2078CF]/50 bg-[#0E4EB2] text-[#F4F7FF] font-semibold"
              : "border-transparent text-[#9EB2DB] hover:border-[#011F65] hover:bg-[#011F65]/60 hover:text-[#F4F7FF]"
          }`}
        >
          <Link
            href={dashboardItem.href}
            onClick={onNavigate}
            className="ui-pressable flex min-h-9.5 flex-1 items-center gap-3 rounded-lg px-3 py-2 text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF]"
          >
            <DashIcon
              className={`h-4 w-4 shrink-0 transition-colors duration-200 ${
                dashActive ? "text-[#F4F7FF]" : "text-[#2078CF]"
              }`}
            />
            <span className="truncate">{dashboardItem.label}</span>
          </Link>
          <button
            type="button"
            aria-label={hideAll ? "Expand all modules" : "Collapse all modules"}
            aria-expanded={!hideAll}
            onClick={() => setHideAll((v) => !v)}
            title={hideAll ? "Expand all modules" : "Collapse all modules"}
            className="ui-pressable mr-1 rounded p-1.5 text-[#9EB2DB] transition-colors hover:text-[#F4F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF]"
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ease-out ${
                hideAll ? "-rotate-90" : ""
              }`}
            />
          </button>
        </div>

        {/* Section Divider */}
        <div className="pt-3 pb-1">
          <p className="px-3 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9EB2DB]">
            Operational Modules
          </p>
        </div>

        {/* Nav Groups with Animated Accordions */}
        {navGroups.map((group) => {
          const Icon = group.icon;
          const groupActive = group.children.some((child) => child.href === pathname);
          const isOpen = !hideAll && (openGroups[group.label] ?? true);

          return (
            <div key={group.label} className="space-y-0.5">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() =>
                  setOpenGroups((s) => ({ ...s, [group.label]: !(s[group.label] ?? true) }))
                }
                className={`ui-pressable flex min-h-8.5 w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold tracking-wide transition-all duration-200 ease-out hover:bg-[#011F65]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF] ${
                  groupActive ? "text-[#F4F7FF]" : "text-[#9EB2DB] hover:text-[#F4F7FF]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors duration-200 ${
                    groupActive ? "text-[#2078CF]" : "text-[#9EB2DB]"
                  }`}
                />
                <span className="flex-1 truncate">{group.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-[#9EB2DB] transition-transform duration-200 ease-out ${
                    isOpen ? "" : "-rotate-90"
                  }`}
                />
              </button>

              {/* Animated Accordion Panel */}
              <div className={`ui-accordion-grid ${isOpen ? "open" : ""}`}>
                <div className="ui-accordion-inner ml-3.5 space-y-0.5 border-l border-[#011F65] pl-2.5 pt-0.5">
                  {group.children.map((child) => {
                    const active = pathname === child.href;
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onNavigate}
                        className={`ui-pressable relative flex min-h-8 items-center gap-2 rounded-md py-1.5 text-xs font-medium transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF] ${
                          active
                            ? "border-l-2 border-[#2078CF] bg-[#0E4EB2]/40 pl-2.5 font-semibold text-[#F4F7FF]"
                            : "border-l-2 border-transparent pl-2.5 text-[#9EB2DB] hover:bg-[#011F65]/50 hover:text-[#F4F7FF]"
                        }`}
                      >
                        <span className="truncate">{child.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Info & Build Tag */}
      <div className="border-t border-[#011F65] p-3">
        <Link
          href="/info"
          onClick={onNavigate}
          className="ui-pressable flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-[#9EB2DB] transition-colors duration-200 hover:bg-[#011F65]/60 hover:text-[#F4F7FF]"
        >
          <span>System Information</span>
          <span className="font-mono text-[10px] text-[#2078CF] tabular-nums">v0.1.0</span>
        </Link>
      </div>
    </nav>
  );
}
