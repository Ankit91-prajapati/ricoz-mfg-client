"use client";

import { UserButton } from "@clerk/nextjs";
import { ArrowUpRight, Eye, Menu, ShieldAlert, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, useCallback, type ReactNode } from "react";
import { FullScreenSpinner } from "@/components/ui/Spinner";
import { useAuth } from "@/hooks/useAuth";
import { ricozClerkAppearance } from "@/lib/clerkAppearance";
import { adminService } from "@/services/admin.service";
import { adminNav } from "./nav-config";

const hasClerkKey = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
  !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.includes("localhost")
);

function Nav({
  onNavigate,
  adminUser,
}: {
  onNavigate?: () => void;
  adminUser?: { email: string; role: string; name?: string } | null;
}) {
  const pathname = usePathname();
  const isPreview = pathname.startsWith("/admin/preview") && process.env.NODE_ENV !== "production";
  const { user } = useAuth();

  const displayEmail =
    adminUser?.email ||
    user?.email ||
    (isPreview ? "preview@ricoz.mfg" : "admin@ricoz.mfg");

  const displayName =
    adminUser?.name ||
    user?.name ||
    user?.username ||
    "System Administrator";

  const initials = (displayName || "Admin")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <nav className="flex h-full w-64 flex-col border-r border-[#011F65] bg-[#020C47] text-[#F4F7FF]">
      {/* Brand Header */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-[#011F65] px-5">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
            isPreview
              ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
              : "border-[#011F65] bg-[#0E4EB2] text-[#F4F7FF]"
          }`}
        >
          {isPreview ? <Eye className="h-4 w-4" /> : <ShieldAlert className="h-4 w-4" />}
        </span>
        <div className="leading-tight">
          <span className="block font-display text-sm font-bold text-[#F4F7FF]">
            Ricoz Admin
          </span>
          <span
            className={`block font-mono text-[10px] font-bold uppercase ${
              isPreview ? "text-amber-400" : "text-[#2078CF]"
            }`}
          >
            {isPreview ? "UI PREVIEW" : "CONSOLE"}
          </span>
        </div>
      </div>

      {/* Nav Link Items */}
      <ul className="flex-1 space-y-1 overflow-y-auto px-3 py-4 theme-scrollbar">
        {adminNav.map(({ href, label, icon: Icon }) => {
          const targetHref = isPreview ? href.replace("/admin", "/admin/preview") : href;
          const active = href === "/admin" ? pathname === targetHref : pathname.startsWith(targetHref);
          return (
            <li key={href}>
              <Link
                href={targetHref}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-lg border-l-2 px-3 py-2 text-xs font-semibold transition-all duration-200 ease-out ${
                  active
                    ? isPreview
                      ? "border-amber-400 bg-amber-500/15 text-amber-200"
                      : "border-[#2078CF] bg-[#0E4EB2] text-[#F4F7FF]"
                    : "border-transparent text-[#9EB2DB] hover:bg-[#011F65]/60 hover:text-[#F4F7FF]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active
                      ? isPreview
                        ? "text-amber-400"
                        : "text-[#F4F7FF]"
                      : "text-[#2078CF]"
                  }`}
                />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Bottom Profile & Navigation Section */}
      <div className="space-y-3 border-t border-[#011F65] bg-[#000521]/50 p-3.5">
        <Link
          href="/dashboard"
          className="group flex items-center justify-between rounded-lg border border-[#011F65] bg-[#000521] px-3 py-2 text-xs font-semibold text-[#9EB2DB] transition-all duration-200 hover:border-[#2078CF] hover:text-[#F4F7FF]"
        >
          <span className="flex items-center gap-2">
            <span className="text-[#2078CF]">←</span>
            <span>Back to Ricoz ERP</span>
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#9EB2DB] group-hover:text-[#F4F7FF]" />
        </Link>

        <div className="rounded-xl border border-[#011F65] bg-[#000521] p-3">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              {!isPreview && hasClerkKey ? (
                <UserButton appearance={ricozClerkAppearance} />
              ) : (
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold ${
                    isPreview
                      ? "border-amber-500/50 bg-amber-500/20 text-amber-200"
                      : "border-[#011F65] bg-[#0E4EB2] text-[#F4F7FF]"
                  }`}
                >
                  {initials || "AD"}
                </div>
              )}
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#000521] bg-emerald-400" />
            </div>

            <div className="min-w-0 flex-1 overflow-hidden">
              <div className="flex items-center justify-between gap-1.5">
                <span className="truncate text-xs font-bold text-[#F4F7FF]" title={displayName}>
                  {displayName}
                </span>
                <span
                  className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
                    isPreview
                      ? "border border-amber-500/40 bg-amber-500/20 text-amber-200"
                      : "border border-[#011F65] bg-[#020C47] text-[#2078CF]"
                  }`}
                >
                  {isPreview ? "SANDBOX" : "ADMIN"}
                </span>
              </div>
              <p
                className="mt-0.5 truncate font-mono text-[11px] font-medium text-[#9EB2DB]"
                title={displayEmail}
              >
                {displayEmail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isPreview = pathname.startsWith("/admin/preview") && process.env.NODE_ENV !== "production";
  const { user, loading } = useAuth();
  const [adminSession, setAdminSession] = useState<{
    authenticated: boolean;
    user?: { email: string; role: string; name?: string };
  } | null>(null);
  const [healthStatus, setHealthStatus] = useState<{
    online: boolean;
    url?: string;
    statusText?: string;
    dataSource?: string;
    databaseStatus?: string;
  } | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [open, setOpen] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const closeDrawer = useCallback(() => {
    setOpen(false);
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
        setOpen(true);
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
    let active = true;
    if (isPreview) {
      Promise.resolve().then(() => {
        if (active) setCheckingSession(false);
      });
      return () => {
        active = false;
      };
    }
    Promise.allSettled([adminService.checkSession(), adminService.checkHealth()])
      .then(([sessionResult, healthResult]) => {
        if (!active) return;
        if (sessionResult.status === "fulfilled") {
          setAdminSession(sessionResult.value);
        } else {
          setAdminSession({ authenticated: false });
        }
        if (healthResult.status === "fulfilled") {
          setHealthStatus(healthResult.value);
        }
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, [isPreview, loading, user?.role]);

  if (!isPreview) {
    if ((loading || checkingSession) && !adminSession?.authenticated && user?.role !== "admin") {
      return <FullScreenSpinner />;
    }

    const isClerkAdmin = user?.role === "admin";
    const isSessionAdmin = Boolean(adminSession?.authenticated && adminSession?.user?.role === "admin");
    const hasAdminPrivilege = isClerkAdmin || isSessionAdmin;

    if (!hasAdminPrivilege && !loading && !checkingSession) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#000521] px-4 text-center">
          <ShieldAlert className="h-10 w-10 text-rose-400" />
          <h1 className="mt-4 font-display text-xl font-bold text-[#F4F7FF]">
            Administrator Access Required
          </h1>
          <p className="mt-1 max-w-sm text-sm text-[#9EB2DB]">
            {user
              ? `${user.email} does not possess the administrator role in the active database.`
              : "Unable to retrieve employee profile from the server."}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <Link
              href="/admin/preview"
              className="rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 transition"
            >
              Explore Design Preview →
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full border border-[#011F65] bg-[#020C47] px-4 py-2 text-xs font-semibold text-[#2078CF] hover:text-[#F4F7FF] transition"
            >
              Return to Dashboard
            </Link>
          </div>
        </div>
      );
    }
  }

  const activeAdminUser =
    adminSession?.user ||
    (user?.role === "admin"
      ? { email: user.email, role: user.role, name: user.name || user.username }
      : null);

  return (
    <div className="flex min-h-dvh h-dvh overflow-hidden bg-[#000521] text-[#F4F7FF]">
      <div className="hidden lg:block shrink-0">
        <Nav adminUser={activeAdminUser} />
      </div>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin Navigation">
          <div
            className="ui-drawer-backdrop absolute inset-0 bg-[#000521]/80 backdrop-blur-xs ui-drawer-backdrop-enter"
            onClick={closeDrawer}
          />
          <div
            onTouchStart={handleDrawerTouchStart}
            onTouchEnd={handleDrawerTouchEnd}
            className="ui-drawer-panel relative h-full w-72 max-w-[calc(100vw-3rem)] ui-drawer-panel-enter touch-manipulation"
          >
            <Nav onNavigate={closeDrawer} adminUser={activeAdminUser} />
            <button
              aria-label="Close menu"
              onClick={closeDrawer}
              className="ui-pressable min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-3 top-3 z-10 rounded-full border border-[#011F65] bg-[#000521] p-2.5 text-[#9EB2DB] transition hover:border-[#2078CF] hover:text-[#F4F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {isPreview && (
          <div className="flex items-center justify-between border-b border-amber-500/30 bg-amber-500/10 px-4 py-1.5 font-mono text-xs text-amber-300 shrink-0">
            <span>PREVIEW MODE // Non-persistent Demonstration Sandbox</span>
            <Link href="/admin/login" className="underline hover:text-[#F4F7FF]">
              Exit Preview
            </Link>
          </div>
        )}

        {!isPreview && healthStatus?.online === false && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 border-b border-rose-500/40 bg-rose-950/60 px-3 sm:px-4 py-1.5 text-xs text-rose-300 shrink-0">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
              <span>
                BACKEND SERVICE UNREACHABLE
                {healthStatus.url ? ` (${healthStatus.url})` : ""}:{" "}
                {healthStatus.statusText || "Verify backend server is running and reachable."}
              </span>
            </span>
            <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-200">
              OFFLINE
            </span>
          </div>
        )}

        {!isPreview && healthStatus?.online && healthStatus?.dataSource === "store" && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 border-b border-amber-500/30 bg-amber-950/40 px-3 sm:px-4 py-1.5 text-xs text-amber-300 shrink-0">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              <span>STANDBY MODE: Primary database is offline. In-memory data store active; writes will not survive server restart.</span>
            </span>
            <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
              STANDBY MEMORY
            </span>
          </div>
        )}

        {!isPreview && healthStatus?.online && healthStatus?.dataSource === "database" && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 border-b border-[#011F65] bg-[#020C47] px-3 sm:px-4 py-1.5 text-xs text-[#9EB2DB] shrink-0">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#2078CF]" />
              <span>LIVE DATABASE: Primary MongoDB connected. Persistent storage verified.</span>
            </span>
            <span className="rounded-full border border-[#011F65] bg-[#000521] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#2078CF]">
              LIVE MONGO
            </span>
          </div>
        )}

        <header className="flex h-14 shrink-0 items-center justify-between border-b border-[#011F65] bg-[#020C47] px-3 sm:px-6 lg:hidden">
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="ui-pressable min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-[#011F65] bg-[#000521] p-2.5 text-[#9EB2DB] transition hover:border-[#2078CF] hover:text-[#F4F7FF] touch-manipulation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-mono text-xs font-bold text-[#F4F7FF]">Ricoz Admin</span>
        </header>

        <main className="flex-1 overflow-y-auto bg-[#000521] p-3 sm:p-6 lg:p-8 theme-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}
