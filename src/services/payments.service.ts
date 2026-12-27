import { api } from "./api";

export type PaymentStatus = "created" | "paid" | "failed" | "refunded";

export interface PaymentRecord {
  _id: string;
  userId: string;
  orderId: string;
  paymentId?: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  purpose?: string;
  referenceId?: string;
  notes?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderPayload {
  amount: number;
  currency?: string;
  purpose?: string;
  referenceId?: string;
  notes?: Record<string, unknown>;
}

export interface CreateOrderResponse {
  success: boolean;
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
}

export interface VerifyPaymentPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  message: string;
  data: PaymentRecord;
}

export interface PaymentReceipt {
  receiptNo?: string;
  receiptNumber?: string;
  orderId: string;
  paymentId?: string;
  amount: number;
  currency?: string;
  status: string;
  purpose?: string;
  referenceId?: string;
  paidAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export const paymentsApi = {
  async createOrder(payload: CreateOrderPayload): Promise<CreateOrderResponse> {
    const { data } = await api.post<CreateOrderResponse>("/api/v1/payments/create-order", payload);
    return data;
  },

  async verifyPayment(payload: VerifyPaymentPayload): Promise<VerifyPaymentResponse> {
    const { data } = await api.post<VerifyPaymentResponse>("/api/v1/payments/verify", payload);
    return data;
  },

  async getMyPayments(): Promise<PaymentRecord[]> {
    const { data } = await api.get<{ success: boolean; data: PaymentRecord[] }>(
      "/api/v1/payments/me"
    );
    return Array.isArray(data?.data) ? data.data : [];
  },

  async getReceipt(orderId: string): Promise<PaymentReceipt> {
    const { data } = await api.get<{ success?: boolean; data?: PaymentReceipt } | PaymentReceipt>(
      `/api/v1/payments/${encodeURIComponent(orderId)}/receipt`
    );
    if (data && typeof data === "object" && "data" in data && data.data) {
      return data.data;
    }
    return data as PaymentReceipt;
  },
};
