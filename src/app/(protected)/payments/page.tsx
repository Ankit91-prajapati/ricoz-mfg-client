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
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
          Payments &amp; Billing
        </h1>
        <p className="mt-1 text-xs text-slate-400 sm:text-sm">
          Initiate Razorpay payments and track verified transaction history.
        </p>
      </div>

      <section className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4 sm:p-5">
        <h2 className="text-base font-semibold text-slate-100">Make a Payment</h2>
        <p className="mt-0.5 text-xs text-slate-400">
          Orders are created and verified server-side via Razorpay.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Input
            id="pay-amount"
            label="Amount (INR)"
            type="number"
            min="1"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="500"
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
          />
        </div>

        <div className="mt-4 flex items-center justify-end">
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
            onSuccess={() => setRefreshKey((k) => k + 1)}
          />
        </div>
      </section>

      <PaymentHistory refreshKey={refreshKey} />
    </div>
  );
}
