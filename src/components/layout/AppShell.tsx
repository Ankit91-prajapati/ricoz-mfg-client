"use client";

import { UserButton } from "@clerk/nextjs";
import { Factory, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  focusWithoutScroll,
  getFocusableElements,
  isTopmostLayer,
  lockBodyScroll,
} from "@/components/ui/focus";
import { findNavItem } from "./nav-config";
import Sidebar from "./Sidebar";

export default function AppShell({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMounted, setDrawerMounted] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const pathname = usePathname();

  useEffect(() => {
    if (drawerOpen) {
      const raf = window.requestAnimationFrame(() => setDrawerMounted(true));
      return () => window.cancelAnimationFrame(raf);
    } else {
      const timer = window.setTimeout(() => setDrawerMounted(false), 240);
      return () => window.clearTimeout(timer);
    }
  }, [drawerOpen]);

  const navItem = findNavItem(pathname);
  const breadcrumb = navItem
    ? `${navItem.group} / ${navItem.label}`
    : pathname === "/dashboard"
    ? "Operations / Command Dashboard"
    : pathname === "/info"
    ? "System / Architecture & Info"
    : "Operations";

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  useEffect(() => {
    let edgeStartX = 0;
    let edgeStartY = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      edgeStartX = e.touches[0].clientX;
      edgeStartY = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.changedTouches.length !== 1) return;
      const deltaX = e.changedTouches[0].clientX - edgeStartX;
      const deltaY = e.changedTouches[0].clientY - edgeStartY;

      if (edgeStartX < 28 && deltaX > 50 && Math.abs(deltaY) < 60) {
        setDrawerOpen(true);
      }
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  const handleDrawerTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleDrawerTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;

    if (deltaX < -45 && Math.abs(deltaY) < 90) {
      closeDrawer();
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  useEffect(() => {
    if (!drawerOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const menuButton = menuButtonRef.current;
    const releaseBodyScroll = lockBodyScroll();

    const onKeyDown = (event: KeyboardEvent) => {
      const drawer = drawerRef.current;
      if (!drawer || !isTopmostLayer(drawer)) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = getFocusableElements(drawer);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first || !drawer.contains(document.activeElement))
      ) {
        event.preventDefault();
        focusWithoutScroll(last);
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        focusWithoutScroll(first);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    requestAnimationFrame(() => focusWithoutScroll(closeButtonRef.current));

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      releaseBodyScroll();
      requestAnimationFrame(() => {
        if (previouslyFocused?.isConnected) {
          focusWithoutScroll(previouslyFocused);
        } else {
          focusWithoutScroll(menuButton);
        }
      });
    };
  }, [closeDrawer, drawerOpen]);

  return (
    <div className="flex min-h-dvh h-dvh overflow-hidden bg-[#000521] text-[#F4F7FF]">
      {/* Desktop Persistent Sidebar */}
      <div className="hidden lg:block shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Drawer */}
      {drawerMounted && (
        <div
          ref={drawerRef}
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation drawer"
        >
          <div
            className={`ui-drawer-backdrop absolute inset-0 bg-[#000521]/80 backdrop-blur-xs ${
              drawerOpen ? "ui-drawer-backdrop-enter" : "ui-drawer-backdrop-exit"
            }`}
            onClick={closeDrawer}
          />
          <div
            onTouchStart={handleDrawerTouchStart}
            onTouchEnd={handleDrawerTouchEnd}
            className={`ui-drawer-panel relative h-full w-72 max-w-[calc(100vw-3rem)] shadow-2xl touch-manipulation ${
              drawerOpen ? "ui-drawer-panel-enter" : "ui-drawer-panel-exit"
            }`}
          >
            <Sidebar onNavigate={closeDrawer} />
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close navigation"
              onClick={closeDrawer}
              className="ui-pressable min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-3 top-3 z-10 rounded-full border border-[#011F65] bg-[#000521] p-2.5 text-[#9EB2DB] transition-colors hover:border-[#2078CF] hover:text-[#F4F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Workspace Column */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Sticky Topbar */}
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-[#011F65] bg-[#020C47] px-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              ref={menuButtonRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="ui-pressable min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-[#011F65] bg-[#000521] p-2.5 text-[#9EB2DB] transition-colors hover:border-[#2078CF] hover:text-[#F4F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF] lg:hidden touch-manipulation"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 lg:hidden">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0E4EB2] text-[#F4F7FF]">
                <Factory className="h-3.5 w-3.5" />
              </span>
              <span className="font-display font-bold text-sm tracking-tight text-[#F4F7FF]">
                Ricoz
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs font-medium min-w-0">
              <span className="text-[#9EB2DB]">Ricoz</span>
              <span className="text-[#011F65]">/</span>
              <span className="truncate font-semibold text-[#F4F7FF]">
                {breadcrumb}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-[#011F65] bg-[#000521] px-3 py-1 font-mono text-[11px] font-semibold text-[#2078CF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2078CF]" />
              <span>Plant 01 Operational</span>
            </div>

            <UserButton />
          </div>
        </header>

        <main className="theme-scrollbar flex-1 overflow-y-auto bg-[#000521] p-3 sm:p-6 lg:p-8">
          <div key={pathname} className="ui-page-transition">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
