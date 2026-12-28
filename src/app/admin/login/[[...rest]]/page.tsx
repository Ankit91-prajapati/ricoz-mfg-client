import { ShieldAlert } from "lucide-react";
import Link from "next/link";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#000521] px-4 py-8 sm:py-12">
      {/* Subtle hairline vertical structural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 ricoz-grid-lines"
      />

      <div className="relative z-10 mb-6 text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#011F65] bg-[#020C47] text-[#2078CF]">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F7FF]">
          Admin Console
        </h1>
        <p className="mt-1 text-xs text-[#9EB2DB]">
          Private central command for user governance & plant master telemetry.
        </p>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <AdminLoginForm />
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-center">
        {process.env.NODE_ENV !== "production" && (
          <>
            <Link
              href="/admin/preview"
              className="text-xs font-semibold text-[#2078CF] hover:text-[#F4F7FF] transition-colors"
            >
              Explore UI Design Preview →
            </Link>
            <span className="text-[#011F65] hidden sm:inline">•</span>
          </>
        )}
        <Link href="/" className="text-xs text-[#9EB2DB] hover:text-[#F4F7FF] transition-colors">
          ← Return to Ricoz
        </Link>
      </div>
    </div>
  );
}
