"use client";

import { useState } from "react";
import { KeyRound, Lock, Mail, ShieldAlert } from "lucide-react";
import { SignIn } from "@clerk/nextjs";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { ricozClerkAppearance } from "@/lib/clerkAppearance";

export default function AdminLoginForm() {
  const [tab, setTab] = useState<"direct" | "sso">("direct");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        throw new Error(data.message || `Authentication failed with status ${res.status}`);
      }

      window.location.href = "/admin";
    } catch (err: unknown) {
      const e = err as Error;
      setError(e.message || "Failed to authenticate administrator credentials.");
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Tab Switcher */}
      <div className="flex rounded-full border border-[#011F65] bg-[#020C47] p-1 mb-5">
        <button
          type="button"
          onClick={() => {
            setTab("direct");
            setError(null);
          }}
          className={`flex-1 py-2 px-3 rounded-full text-xs font-semibold transition-all duration-200 ease-out ${
            tab === "direct"
              ? "bg-[#0E4EB2] text-[#F4F7FF]"
              : "text-[#9EB2DB] hover:text-[#F4F7FF]"
          }`}
        >
          Direct Admin Access
        </button>
        <button
          type="button"
          onClick={() => {
            setTab("sso");
            setError(null);
          }}
          className={`flex-1 py-2 px-3 rounded-full text-xs font-semibold transition-all duration-200 ease-out ${
            tab === "sso"
              ? "bg-[#0E4EB2] text-[#F4F7FF]"
              : "text-[#9EB2DB] hover:text-[#F4F7FF]"
          }`}
        >
          Clerk SSO Login
        </button>
      </div>

      {tab === "direct" ? (
        <div className="rounded-xl border border-[#011F65] bg-[#020C47] p-6 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-start gap-2.5 rounded-lg border border-rose-500/40 bg-rose-950/40 p-3 text-xs text-rose-300">
                <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <Input
              label="Administrator Email"
              type="email"
              icon={Mail}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@ricoz.mfg"
            />

            <Input
              label="Cryptographic Password"
              type="password"
              icon={Lock}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
            />

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                loading={loading}
                className="w-full min-h-[44px] rounded-full font-semibold text-sm"
              >
                <KeyRound className="h-4 w-4 mr-2" />
                Authenticate Admin Session
              </Button>
            </div>
          </form>
        </div>
      ) : (
        <div className="flex justify-center">
          <SignIn
            path="/admin/login"
            routing="path"
            forceRedirectUrl="/admin"
            signUpUrl="/sign-up"
            appearance={ricozClerkAppearance}
          />
        </div>
      )}
    </div>
  );
}
