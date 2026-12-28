"use client";

import { isAxiosError } from "axios";
import { CheckCircle2, CreditCard, Download } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";
import { downloadPaymentReceipt } from "@/lib/downloadPaymentReceipt";
import { loadRazorpay } from "@/lib/loadRazorpay";
import { paymentsApi, type PaymentRecord } from "@/services/payments.service";
import { getErrorMessage } from "@/utils/getErrorMessage";

interface RazorpayPayButtonProps {
  /** Amount in major currency units (e.g., INR). Converted to paise on the backend. */
  amount: number;
  currency?: string;
  purpose?: string;
  referenceId?: string;
  notes?: Record<string, unknown>;
  label?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  disabled?: boolean;
  className?: string;
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  onSuccess?: (payment: PaymentRecord) => void;
  onError?: (message: string) => void;
  onDismiss?: () => void;
}

export default function RazorpayPayButton({
  amount,
  currency = "INR",
  purpose,
  referenceId,
  notes,
  label = "Pay Now",
  prefill,
  disabled = false,
  className = "",
  variant = "primary",
  size = "md",
  onSuccess,
  onError,
  onDismiss,
}: RazorpayPayButtonProps) {
  const [loading, setLoading] = useState(false);
  const [verifiedPayment, setVerifiedPayment] = useState<PaymentRecord | null>(null);
  const [downloadingReceipt, setDownloadingReceipt] = useState(false);

  async function handleDownloadReceipt() {
    if (!verifiedPayment) return;
    setDownloadingReceipt(true);
    try {
      const receipt = await paymentsApi.getReceipt(verifiedPayment.orderId);
      downloadPaymentReceipt(receipt);
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not download payment receipt."));
    } finally {
      setDownloadingReceipt(false);
    }
  }

  async function handlePay() {
    if (!Number.isFinite(amount) || amount <= 0) {
      const msg = "Enter a valid positive payment amount.";
      toast.error(msg);
      onError?.(msg);
      return;
    }

    setVerifiedPayment(null);
    setLoading(true);
    try {
      const order = await paymentsApi.createOrder({
        amount,
        currency,
        purpose,
        referenceId,
        notes,
      });

      const loaded = await loadRazorpay();
      if (!loaded || !window.Razorpay) {
        const msg = "Unable to load Razorpay Checkout. Check your internet connection.";
        toast.error(msg);
        onError?.(msg);
        setLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Ricoz MFG",
        description: purpose ? `Payment for ${purpose}` : "Ricoz Manufacturing Payment",
        order_id: order.orderId,
        prefill,
        theme: { color: "#2563eb" },
        handler: async (response) => {
          try {
            const verified = await paymentsApi.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            setVerifiedPayment(verified.data);
            toast.success("Payment verified successfully");
            onSuccess?.(verified.data);
          } catch (verifyErr) {
            const msg = getErrorMessage(verifyErr, "Payment verification failed.");
            toast.error(msg);
            onError?.(msg);
          } finally {
            setLoading(false);
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            onDismiss?.();
          },
        },
      });

      rzp.on("payment.failed", (failure) => {
        const msg = failure.error?.description || "Payment failed. Please try again.";
        toast.error(msg);
        onError?.(msg);
        setLoading(false);
      });

      rzp.open();
    } catch (err) {
      let msg = getErrorMessage(err, "Could not initiate payment.");
      if (isAxiosError(err) && err.response?.status === 503) {
        msg = err.response.data?.message || "Payment gateway is not configured";
      }
      toast.error(msg);
      onError?.(msg);
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-stretch gap-3 sm:items-end">
      <Button
        type="button"
        variant={variant}
        size={size}
        loading={loading}
        disabled={disabled || loading}
        onClick={handlePay}
        className={className}
      >
        {!loading && <CreditCard className="h-4 w-4 shrink-0" />}
        <span>{label}</span>
      </Button>

      {verifiedPayment && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200"
        >
          <span className="inline-flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>Payment confirmed ({verifiedPayment.orderId})</span>
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            loading={downloadingReceipt}
            onClick={() => void handleDownloadReceipt()}
          >
            {!downloadingReceipt && <Download className="h-3.5 w-3.5 shrink-0" />}
            <span>Download Receipt</span>
          </Button>
        </div>
      )}
    </div>
  );
}
