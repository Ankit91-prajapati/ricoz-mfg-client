"use client";

import { useState } from "react";
import PaymentHistory from "@/components/payments/PaymentHistory";
import RazorpayPayButton from "@/components/payments/RazorpayPayButton";
import Input from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";

export default function PaymentsPage() {
  const { user } = useAuth();
  const [amount, setAmount] = useState("500");
  const [purpose, setPurpose] = useState("purchase_order");
  const [referenceId, setReferenceId] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const numericAmount = Number(amount);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="border-b border-[#011F65] pb-5">
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-[#011F65] bg-[#020C47] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#2078CF]">
            BILLING // RAZORPAY
          </span>
        </div>
        <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F4F7FF] sm:text-3xl">
          Payments &amp; Billing
        </h1>
        <p className="mt-1 text-xs text-[#9EB2DB] sm:text-sm">
          Initiate Razorpay payments and track verified transaction history.
        </p>
      </div>

      <section className="rounded-xl border border-[#011F65] bg-[#020C47] p-5 sm:p-6 shadow-lg">
        <div className="border-b border-[#011F65] pb-3.5">
          <h2 className="font-display text-base font-bold text-[#F4F7FF]">Make a Payment</h2>
          <p className="mt-0.5 text-xs text-[#9EB2DB]">
            Orders are created and verified server-side via Razorpay.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            id="pay-amount"
            label="Amount (INR)"
            type="number"
            min="1"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="500"
            className="font-mono tabular-nums"
          />
          <Input
            id="pay-purpose"
            label="Purpose"
            type="text"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder="purchase_order"
          />
          <Input
            id="pay-ref"
            label="Reference ID (optional)"
            type="text"
            value={referenceId}
            onChange={(e) => setReferenceId(e.target.value)}
            placeholder="PO-001"
            className="font-mono"
          />
        </div>

        <div className="mt-5 flex items-center justify-end border-t border-[#011F65] pt-4">
          <RazorpayPayButton
            amount={numericAmount}
            purpose={purpose.trim() || undefined}
            referenceId={referenceId.trim() || undefined}
            prefill={{
              name: user?.name,
              email: user?.email,
            }}
            label={
              Number.isFinite(numericAmount) && numericAmount > 0
                ? `Pay ₹${numericAmount.toLocaleString("en-IN")}`
                : "Pay Now"
            }
            className="rounded-full px-6"
            onSuccess={() => setRefreshKey((k) => k + 1)}
          />
        </div>
      </section>

      <PaymentHistory refreshKey={refreshKey} />
    </div>
  );
}
