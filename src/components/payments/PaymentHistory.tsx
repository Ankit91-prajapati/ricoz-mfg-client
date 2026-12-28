"use client";

import { AlertCircle, CreditCard, Download, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import { downloadPaymentReceipt } from "@/lib/downloadPaymentReceipt";
import { paymentsApi, type PaymentRecord, type PaymentStatus } from "@/services/payments.service";
import { findMeta, type OptionMeta } from "@/types/common";
import { formatDate } from "@/utils/format";
import { getErrorMessage } from "@/utils/getErrorMessage";

const PAYMENT_STATUSES: readonly OptionMeta[] = [
  {
    value: "paid",
    label: "Paid",
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    dot: "bg-emerald-400",
  },
  {
    value: "created",
    label: "Pending",
    badge: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    dot: "bg-amber-400",
  },
  {
    value: "failed",
    label: "Failed",
    badge: "border-rose-500/30 bg-rose-500/10 text-rose-300",
    dot: "bg-rose-400",
  },
  {
    value: "refunded",
    label: "Refunded",
    badge: "border-slate-500/30 bg-slate-500/10 text-slate-300",
    dot: "bg-slate-400",
  },
];

function formatInrFromPaise(paise: number, currency = "INR"): string {
  const major = (Number.isFinite(paise) ? paise : 0) / 100;
  try {
    return major.toLocaleString("en-IN", {
      style: "currency",
      currency: currency || "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  } catch {
    return `₹${major.toFixed(2)}`;
  }
}

export default function PaymentHistory({ refreshKey = 0 }: { refreshKey?: number }) {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [downloadingOrderId, setDownloadingOrderId] = useState<string | null>(null);

  const handleDownloadReceipt = async (orderId: string) => {
    setDownloadingOrderId(orderId);
    try {
      const receipt = await paymentsApi.getReceipt(orderId);
      downloadPaymentReceipt(receipt);
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not download payment receipt."));
    } finally {
      setDownloadingOrderId((curr) => (curr === orderId ? null : curr));
    }
  };

  const loadPayments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await paymentsApi.getMyPayments();
      setPayments(items);
    } catch (err) {
      setError(getErrorMessage(err, "Could not load payment history."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPayments();
  }, [loadPayments, refreshKey]);

  return (
    <section className="rounded-xl border border-[#011F65] bg-[#020C47] overflow-hidden shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#011F65] bg-[#000521] px-5 py-4">
        <div>
          <h2 id="payment-history-heading" className="font-display text-base font-bold text-[#F4F7FF]">
            Payment History
          </h2>
          <p className="text-xs text-[#9EB2DB]">
            Recent transactions and verification status for your account.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => void loadPayments()}
          loading={loading}
          className="rounded-full"
        >
          {!loading && <RefreshCw className="h-3.5 w-3.5" />}
          <span>Refresh</span>
        </Button>
      </div>

      <div className="p-4 sm:p-5">
      {loading && payments.length === 0 ? (
        <div className="flex items-center justify-center gap-2 py-10 text-xs text-[#9EB2DB]">
          <Spinner className="text-[#2078CF]" />
          <span>Loading payments...</span>
        </div>
      ) : error ? (
        <div
          role="alert"
          className="flex flex-col items-start gap-3 rounded-lg border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => void loadPayments()}>
            Retry
          </Button>
        </div>
      ) : payments.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#011F65] bg-[#000521]/50 py-10 text-center">
          <CreditCard className="mb-2 h-8 w-8 text-[#2078CF]" />
          <p className="font-display text-sm font-semibold text-[#F4F7FF]">No payments yet</p>
          <p className="mt-1 text-xs text-[#9EB2DB]">
            Completed and pending Razorpay transactions will appear here.
          </p>
        </div>
      ) : (
        <>
          {/* Mobile stacked cards (320px+ friendly) */}
          <div className="space-y-3 sm:hidden">
            {payments.map((payment) => {
              const meta = findMeta(PAYMENT_STATUSES, payment.status as PaymentStatus);
              return (
                <article
                  key={payment._id || payment.orderId}
                  className="rounded-lg border border-[#011F65] bg-[#000521] p-3.5 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-[#F4F7FF] break-all tabular-nums">
                      {payment.orderId}
                    </span>
                    <Badge meta={meta} />
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-[#F4F7FF] tabular-nums">
                      {formatInrFromPaise(payment.amount, payment.currency)}
                    </span>
                    <span className="font-mono text-[11px] text-[#9EB2DB] tabular-nums">
                      {formatDate(payment.createdAt)}
                    </span>
                  </div>
                  {(payment.purpose || payment.referenceId) && (
                    <p className="mt-1.5 text-[11px] text-[#9EB2DB]">
                      {payment.purpose || "Payment"}
                      {payment.referenceId ? ` · ${payment.referenceId}` : ""}
                    </p>
                  )}
                  {payment.status === "paid" && (
                    <div className="mt-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="w-full rounded-full"
                        loading={downloadingOrderId === payment.orderId}
                        onClick={() => void handleDownloadReceipt(payment.orderId)}
                      >
                        {downloadingOrderId !== payment.orderId && (
                          <Download className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>Download Receipt</span>
                      </Button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Desktop semantic table */}
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="payment-history-heading"
            className="hidden overflow-x-auto rounded-lg border border-[#011F65] sm:block"
          >
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-[#000521] font-mono text-[11px] uppercase tracking-wider text-[#9EB2DB]">
                <tr className="border-b border-[#011F65]">
                  <th className="px-4 py-3 font-semibold">Order ID</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Purpose</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 text-right font-semibold">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#011F65]/60 bg-[#020C47] text-[#F4F7FF]">
                {payments.map((payment) => {
                  const meta = findMeta(PAYMENT_STATUSES, payment.status as PaymentStatus);
                  return (
                    <tr key={payment._id || payment.orderId} className="hover:bg-[#011F65]/40 transition-colors">
                      <td className="px-4 py-3 font-mono text-[11px] text-[#F4F7FF] tabular-nums">
                        {payment.orderId}
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-[#F4F7FF] tabular-nums">
                        {formatInrFromPaise(payment.amount, payment.currency)}
                      </td>
                      <td className="px-4 py-3">
                        <Badge meta={meta} />
                      </td>
                      <td className="px-4 py-3 text-[#9EB2DB]">
                        {payment.purpose || "—"}
                        {payment.referenceId ? (
                          <span className="ml-1.5 font-mono text-[11px] text-[#2078CF]">
                            ({payment.referenceId})
                          </span>
                        ) : null}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap font-mono text-[#9EB2DB] tabular-nums">
                        {formatDate(payment.createdAt)}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        {payment.status === "paid" ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="rounded-full"
                            loading={downloadingOrderId === payment.orderId}
                            onClick={() => void handleDownloadReceipt(payment.orderId)}
                          >
                            {downloadingOrderId !== payment.orderId && (
                              <Download className="h-3.5 w-3.5 shrink-0" />
                            )}
                            <span>Download Receipt</span>
                          </Button>
                        ) : (
                          <span className="text-[#9EB2DB]">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
      </div>
    </section>
  );
}
