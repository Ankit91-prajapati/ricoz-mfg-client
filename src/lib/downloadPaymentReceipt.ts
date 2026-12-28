import type { PaymentReceipt } from "@/services/payments.service";

function escapePdfText(value: string): string {
  return value
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function formatAmountAscii(paise: number, currency = "INR"): string {
  const major = (Number.isFinite(paise) ? paise : 0) / 100;
  const formatted = major.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${(currency || "INR").toUpperCase()} ${formatted}`;
}

function formatReceiptDate(iso?: string): string {
  if (!iso) return new Date().toLocaleString("en-IN");
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-IN", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function buildReceiptPdf(receipt: PaymentReceipt): Uint8Array {
  const receiptNo =
    receipt.receiptNo ||
    receipt.receiptNumber ||
    `RCPT-${receipt.orderId.replace(/^order_/, "").toUpperCase()}`;
  const paidDate = formatReceiptDate(receipt.paidAt || receipt.updatedAt || receipt.createdAt);
  const amountText = formatAmountAscii(receipt.amount, receipt.currency);

  const rows: Array<[string, string]> = [
    ["Receipt No", receiptNo],
    ["Order ID", receipt.orderId],
    ["Payment ID", receipt.paymentId || "N/A"],
    ["Amount Paid", amountText],
    ["Status", (receipt.status || "PAID").toUpperCase()],
    ["Purpose", receipt.purpose || "General Payment"],
    ["Reference ID", receipt.referenceId || "N/A"],
    ["Paid Date / Time", paidDate],
  ];

  const commands: string[] = [
    // Header banner
    "0.08 0.14 0.28 rg",
    "48 708 499 84 re f",
    "BT",
    "/F2 18 Tf",
    "1 1 1 rg",
    "68 756 Td",
    "(RICOZ MFG) Tj",
    "0 -20 Td",
    "/F1 10 Tf",
    "0.82 0.87 0.96 rg",
    "(OFFICIAL PAYMENT RECEIPT) Tj",
    "ET",
    // Summary highlight box
    "0.95 0.97 0.99 rg",
    "48 632 499 58 re f",
    "0.84 0.88 0.94 RG",
    "1 w",
    "48 632 499 58 re S",
    "BT",
    "/F1 9 Tf",
    "0.35 0.42 0.52 rg",
    "68 670 Td",
    "(TOTAL AMOUNT PAID) Tj",
    "0 -22 Td",
    "/F2 16 Tf",
    "0.06 0.12 0.24 rg",
    `(${escapePdfText(amountText)}) Tj`,
    "ET",
    // Paid pill
    "0.86 0.97 0.90 rg",
    "448 648 78 24 re f",
    "BT",
    "/F2 10 Tf",
    "0.06 0.45 0.24 rg",
    "473 656 Td",
    "(PAID) Tj",
    "ET",
  ];

  let y = 592;
  for (const [label, value] of rows) {
    commands.push(
      "BT",
      "/F2 10 Tf",
      "0.35 0.42 0.52 rg",
      `68 ${y} Td`,
      `(${escapePdfText(label)}) Tj`,
      "/F1 10 Tf",
      "0.08 0.12 0.20 rg",
      `150 0 Td`,
      `(${escapePdfText(value)}) Tj`,
      "ET",
      "0.90 0.92 0.95 RG",
      "0.5 w",
      `68 ${y - 12} m 526 ${y - 12} l S`
    );
    y -= 34;
  }

  commands.push(
    "BT",
    "/F1 8.5 Tf",
    "0.45 0.52 0.62 rg",
    "68 84 Td",
    "(Generated electronically by Ricoz Manufacturing Platform. No signature required.) Tj",
    "ET"
  );

  const stream = commands.join("\n");
  const encoder = new TextEncoder();

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
    `6 0 obj\n<< /Length ${encoder.encode(stream).length} >>\nstream\n${stream}\nendstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return encoder.encode(pdf);
}

export function downloadPaymentReceipt(receipt: PaymentReceipt): void {
  if (typeof window === "undefined") return;

  const bytes = buildReceiptPdf(receipt);
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);

  const safeOrderId = receipt.orderId.replace(/[^a-zA-Z0-9_-]/g, "_");
  const link = document.createElement("a");
  link.href = url;
  link.download = `ricoz-receipt-${safeOrderId}.pdf`;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
