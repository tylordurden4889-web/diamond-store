/**
 * Payment gateway abstraction.
 *
 * Each gateway exposes the same interface, so the checkout flow can swap
 * providers without touching the rest of the app. In production, replace
 * the mock implementations with real SDK calls (signed requests, IPN
 * verification, etc.).
 */
import { stripe } from "@/lib/payments/stripe";
import { kokoPay } from "@/lib/payments/koko";
import { mintPay } from "@/lib/payments/mintpay";
import { payzy } from "@/lib/payments/payzy";
import { codGateway } from "@/lib/payments/cod";

export type PaymentMethod = "CARD" | "STRIPE" | "KOKO" | "MINTPAY" | "PAYZY" | "COD";

export interface PaymentInitInput {
  orderNumber: string;
  amount: number; // minor units LKR
  currency: string;
  email: string;
  phone: string;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}

export interface PaymentInitResult {
  reference: string;
  redirectUrl?: string;
  status: "PENDING" | "REQUIRES_REDIRECT" | "PAID";
}

export interface PaymentGateway {
  init(input: PaymentInitInput): Promise<PaymentInitResult>;
  verify(reference: string): Promise<{ status: "PAID" | "FAILED" | "PENDING"; raw?: unknown }>;
  refund(reference: string, amount?: number): Promise<{ ok: boolean; raw?: unknown }>;
}

export const gateways: Record<PaymentMethod, PaymentGateway> = {
  CARD: stripe,
  STRIPE: stripe,
  KOKO: kokoPay,
  MINTPAY: mintPay,
  PAYZY: payzy,
  COD: codGateway,
};

export function getGateway(method: PaymentMethod): PaymentGateway {
  const g = gateways[method];
  if (!g) throw new Error(`Unsupported payment method: ${method}`);
  return g;
}
