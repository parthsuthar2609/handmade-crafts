import { siteConfig } from "@/config/site";
import { formatVariant } from "@/lib/cart";
import type { CartItem } from "@/types/cart";

/**
 * Builds a PDF proforma invoice for the current cart, in the browser and without a library.
 * It is not a tax invoice: nothing has been ordered yet.
 * Courier is used because every character has the same width, which keeps columns aligned.
 * The built-in PDF fonts have no rupee sign, so amounts are written as "Rs".
 */

interface Totals {
  subtotal: number;
  shipping: number;
  total: number;
}

const WIDTH = 78; // characters per line
const LINES_PER_PAGE = 56;

const amount = (value: number) => `Rs ${value.toLocaleString("en-IN")}`;
const plain = (text: string) => text.replace(/[–—]/g, "-").replace(/\s*·\s*/g, ", ").replace(/[^\x20-\x7e]/g, "?");

function wrap(text: string, width: number): string[] {
  const lines: string[] = [];
  let rest = text;
  while (rest.length > width) {
    const space = rest.lastIndexOf(" ", width);
    const end = space > 0 ? space : width;
    lines.push(rest.slice(0, end));
    rest = rest.slice(end).trimStart();
  }
  return [...lines, rest];
}

const row = (name: string, quantity: string, price: string, value: string) =>
  name.padEnd(42) + quantity.padStart(5) + price.padStart(15) + value.padStart(16);

function invoiceLines(items: CartItem[], totals: Totals, date: Date): string[] {
  const rule = "-".repeat(WIDTH);
  const lines = [
    siteConfig.name.toUpperCase(),
    siteConfig.contact.address,
    `${siteConfig.contact.email}  |  ${siteConfig.contact.phone}`,
    "",
    "PROFORMA INVOICE",
    `Date: ${date.toLocaleDateString("en-IN")}`,
    "",
    rule,
    row("Item", "Qty", "Price", "Amount"),
    rule,
  ];
  for (const item of items) {
    const [first, ...others] = wrap(plain(item.name), 40);
    lines.push(row(first, String(item.quantity), amount(item.price), amount(item.price * item.quantity)));
    lines.push(...others);
    if (item.variant) lines.push(...wrap(plain(formatVariant(item.variant)), 40).map((text) => `  ${text}`));
  }
  const total = (label: string, value: string) => label.padStart(62) + value.padStart(16);
  lines.push(
    rule,
    total("Subtotal", amount(totals.subtotal)),
    total("Shipping", totals.shipping === 0 ? "Free" : amount(totals.shipping)),
    total("Total", amount(totals.total)),
    "",
    "This is not a tax invoice.",
  );
  return lines;
}

function buildPdf(lines: string[]): string {
  const pages: string[][] = [];
  for (let i = 0; i < lines.length; i += LINES_PER_PAGE) pages.push(lines.slice(i, i + LINES_PER_PAGE));

  // Object 1: catalogue, 2: page list, 3: font, then a page and its content for each page.
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${4 + i * 2} 0 R`).join(" ")}] >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>",
  ];
  pages.forEach((page, i) => {
    const text = page.map((line) => `(${plain(line).replace(/[\\()]/g, "\\$&")}) Tj T*`).join("\n");
    const stream = `BT /F1 10 Tf 13 TL 64 780 Td\n${text}\nET`;
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${5 + i * 2} 0 R >>`,
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    );
  });

  let pdf = "%PDF-1.4\n";
  const offsets = objects.map((body, i) => {
    const offset = pdf.length;
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
    return offset;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  pdf += offsets.map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
  return `${pdf}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
}

export function downloadCartInvoice(items: CartItem[], totals: Totals): void {
  const date = new Date();
  const url = URL.createObjectURL(new Blob([buildPdf(invoiceLines(items, totals, date))], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `invoice-${date.toISOString().slice(0, 10)}.pdf`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
