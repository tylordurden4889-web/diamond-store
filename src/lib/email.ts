/**
 * Email service. Uses Resend in production. In dev, logs to console.
 * Replace `resend` with SendGrid/SES if preferred — interface is the same.
 */
import { Resend } from "resend";
import { siteConfig } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const FROM = process.env.EMAIL_FROM ?? "MAISON <noreply@maison.lk>";

async function send(to: string, subject: string, html: string) {
  if (!resend) {
    console.log(`[email:dev] To: ${to} | Subject: ${subject}`);
    return;
  }
  await resend.emails.send({ from: FROM, to, subject, html });
}

const wrapper = (title: string, body: string) => `
<!doctype html><html><body style="margin:0;background:#f7f7f5;font-family:Inter,Helvetica,Arial,sans-serif;color:#0a0a0a">
  <div style="max-width:560px;margin:0 auto;padding:32px 24px;background:#fff">
    <h1 style="font-family:Georgia,serif;font-size:28px;letter-spacing:6px;text-align:center;margin:0 0 24px;font-weight:500">MAISON</h1>
    <h2 style="font-family:Georgia,serif;font-size:24px;font-weight:500;margin:24px 0 12px">${title}</h2>
    ${body}
    <hr style="border:none;border-top:1px solid #eee;margin:32px 0"/>
    <p style="font-size:12px;color:#888;text-align:center;letter-spacing:.5px">
      ${siteConfig.address}<br/>${siteConfig.email} · ${siteConfig.phone}
    </p>
  </div>
</body></html>`;

export function sendWelcomeEmail(email: string, name: string) {
  return send(
    email,
    "Welcome to MAISON",
    wrapper(
      `Welcome, ${name.split(" ")[0]}.`,
      `<p style="line-height:1.7;color:#333">You're now part of the MAISON community. Use code <strong>WELCOME10</strong> for 10% off your first order.</p>
       <p style="margin-top:24px"><a href="${siteConfig.url}/shop" style="display:inline-block;background:#0a0a0a;color:#fff;padding:14px 28px;text-decoration:none;letter-spacing:2px;font-size:11px;text-transform:uppercase">Start Shopping</a></p>`,
    ),
  );
}

export function sendPasswordResetEmail(email: string, token: string) {
  const link = `${siteConfig.url}/reset-password?token=${token}`;
  return send(
    email,
    "Reset your MAISON password",
    wrapper(
      "Reset your password",
      `<p style="line-height:1.7;color:#333">We received a request to reset your password. Click the link below to choose a new one. The link expires in 30 minutes.</p>
       <p style="margin-top:24px"><a href="${link}" style="display:inline-block;background:#0a0a0a;color:#fff;padding:14px 28px;text-decoration:none;letter-spacing:2px;font-size:11px;text-transform:uppercase">Reset Password</a></p>
       <p style="font-size:12px;color:#888;margin-top:16px">If you didn't request this, ignore this email.</p>`,
    ),
  );
}

export function sendOrderConfirmationEmail(
  email: string,
  order: {
    orderNumber: string;
    total: number;
    items: { name: string; quantity: number; unitPrice: number; size?: string; color?: string }[];
    shipping: { line1: string; city: string; province: string };
  },
) {
  const itemsHtml = order.items
    .map(
      (it) =>
        `<tr><td style="padding:12px 0;border-bottom:1px solid #eee">
          <strong>${it.name}</strong>${it.color ? ` · ${it.color}` : ""}${it.size ? ` · ${it.size}` : ""}
          <br/><span style="font-size:12px;color:#888">Qty: ${it.quantity}</span>
        </td><td style="text-align:right;padding:12px 0;border-bottom:1px solid #eee;font-weight:500">${formatPrice(it.unitPrice * it.quantity)}</td></tr>`,
    )
    .join("");

  return send(
    email,
    `Order ${order.orderNumber} confirmed`,
    wrapper(
      "We've received your order.",
      `<p style="line-height:1.7;color:#333">Thank you for shopping with MAISON. Your order is being prepared.</p>
       <p style="font-size:12px;color:#888;margin-top:16px">Order number: <strong style="color:#000">${order.orderNumber}</strong></p>
       <table style="width:100%;border-collapse:collapse;margin-top:16px">${itemsHtml}
         <tr><td style="padding-top:14px;font-weight:600">Total</td><td style="text-align:right;padding-top:14px;font-weight:600">${formatPrice(order.total)}</td></tr>
       </table>
       <p style="margin-top:20px;font-size:13px;color:#555">Ship to: ${order.shipping.line1}, ${order.shipping.city}, ${order.shipping.province}</p>
       <p style="margin-top:24px"><a href="${siteConfig.url}/order/${order.orderNumber}" style="display:inline-block;background:#0a0a0a;color:#fff;padding:14px 28px;text-decoration:none;letter-spacing:2px;font-size:11px;text-transform:uppercase">Track Order</a></p>`,
    ),
  );
}

export function sendShippingUpdateEmail(email: string, orderNumber: string, status: string) {
  return send(
    email,
    `Order ${orderNumber} update — ${status}`,
    wrapper(
      `Your order is now ${status.toLowerCase()}.`,
      `<p style="line-height:1.7;color:#333">Track your order in real time using the link below.</p>
       <p style="margin-top:24px"><a href="${siteConfig.url}/order/${orderNumber}" style="display:inline-block;background:#0a0a0a;color:#fff;padding:14px 28px;text-decoration:none;letter-spacing:2px;font-size:11px;text-transform:uppercase">Track Order</a></p>`,
    ),
  );
}

export function sendAbandonedCartEmail(email: string, recoverToken: string) {
  const link = `${siteConfig.url}/cart?recover=${recoverToken}`;
  return send(
    email,
    "Your bag is waiting",
    wrapper(
      "Don't miss out.",
      `<p style="line-height:1.7;color:#333">You left some pieces in your bag. Complete checkout in two clicks — and use code <strong>COMEBACK10</strong> for 10% off.</p>
       <p style="margin-top:24px"><a href="${link}" style="display:inline-block;background:#0a0a0a;color:#fff;padding:14px 28px;text-decoration:none;letter-spacing:2px;font-size:11px;text-transform:uppercase">Recover My Bag</a></p>`,
    ),
  );
}

export function sendLowStockAlertEmail(email: string, productName: string, stock: number) {
  return send(
    email,
    `Low stock alert: ${productName}`,
    wrapper(
      "Inventory alert",
      `<p style="line-height:1.7;color:#333"><strong>${productName}</strong> is down to <strong>${stock}</strong> units. Reorder or hide on the storefront.</p>`,
    ),
  );
}
