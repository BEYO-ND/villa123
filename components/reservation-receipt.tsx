"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { site } from "@/lib/site";
import { formatCurrency, formatDateLong } from "@/lib/format";

export type ReceiptData = {
  reference: string;
  statusLabel: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  guestName: string;
  email?: string;
  total?: number;
  currency?: string;
  trackingToken: string;
  paymentStatus?: string;
  issuedAt?: string;
};

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function ReservationReceipt({ data }: { data: ReceiptData }) {
  const [qr, setQr] = useState<string>("");
  const [trackUrl, setTrackUrl] = useState("");

  useEffect(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : site.url;
    const url = `${origin}/reservations/status?token=${encodeURIComponent(data.trackingToken)}`;
    setTrackUrl(url);
    QRCode.toDataURL(url, { width: 240, margin: 1, color: { dark: "#0d0d0c", light: "#ffffff" } })
      .then(setQr)
      .catch(() => setQr(""));
  }, [data.trackingToken]);

  const issued = data.issuedAt || new Date().toLocaleString("en-GB", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Colombo" });
  const guests = `${data.adults} adult${data.adults !== 1 ? "s" : ""}${data.children ? `, ${data.children} child${data.children !== 1 ? "ren" : ""}` : ""}`;
  const total = data.total != null ? formatCurrency(data.total, data.currency || "LKR") : "To be confirmed";

  function download() {
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Reservation Receipt - ${esc(data.reference)}</title>
<style>
  body{margin:0;background:#f3f2ee;color:#0d0d0c;font-family:Arial,Helvetica,sans-serif;}
  .wrap{max-width:800px;margin:32px auto;padding:0 16px;}
  .card{background:#fff;border:1px solid #d8d7d2;padding:32px;}
  .eyebrow{font-size:11px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#62625d;margin:0 0 10px;}
  h1{font-size:40px;line-height:1;letter-spacing:-.01em;margin:0;font-weight:700;text-transform:uppercase;}
  .sub{margin-top:10px;color:#3a3a37;font-size:14px;line-height:1.7;}
  .grid{display:grid;grid-template-columns:1fr 220px;gap:24px;margin-top:28px;align-items:start;}
  .rows{border-top:1px solid #d8d7d2;border-bottom:1px solid #d8d7d2;}
  .row{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid #ecebe7;font-size:14px;}
  .row:last-child{border-bottom:none;}
  .k{color:#62625d;} .v{color:#0d0d0c;text-align:right;font-weight:500;}
  .qrbox{border:1px solid #d8d7d2;padding:16px;text-align:center;background:#fafaf8;}
  .qrbox img{width:180px;height:180px;display:block;margin:0 auto 10px;}
  .qrbox p{margin:0;font-size:11px;color:#62625d;line-height:1.6;word-break:break-word;}
  .note{margin-top:24px;padding-top:16px;border-top:1px solid #d8d7d2;font-size:12px;line-height:1.8;color:#62625d;}
  .brand{margin-top:18px;font-size:12px;color:#62625d;line-height:1.8;}
  @media(max-width:700px){.grid{grid-template-columns:1fr;}.qrbox img{width:160px;height:160px;}}
  @media print{body{background:#fff;}.wrap{margin:0;max-width:none;padding:0;}.card{border:none;padding:0;}}
</style>
</head>
<body>
  <div class="wrap"><div class="card">
    <p class="eyebrow">Villa 123 by Shaura Villas · Dankotuwa, Sri Lanka</p>
    <h1>Reservation Receipt</h1>
    <p class="sub">Reference <strong>${esc(data.reference)}</strong> · ${esc(data.statusLabel)}</p>
    <div class="grid">
      <div class="rows">
        ${[
          ["Reference", data.reference],
          ["Status", data.statusLabel],
          ["Guest name", data.guestName],
          ["Email", data.email || "—"],
          ["Check-in", formatDateLong(data.checkIn)],
          ["Check-out", formatDateLong(data.checkOut)],
          ["Nights", String(data.nights)],
          ["Guests", guests],
          ["Estimated total", total],
          ["Payment status", data.paymentStatus || "To be confirmed"],
          ["Issued", issued],
        ].map(([k, v]) => `<div class="row"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`).join("")}
      </div>
      <div class="qrbox">
        ${qr ? `<img src="${qr}" alt="QR code for reservation status" />` : ""}
        <p><strong>Scan to check status</strong></p>
        <p style="margin-top:6px;">${esc(trackUrl)}</p>
      </div>
    </div>
    <div class="note">
      <strong>Important:</strong> This receipt confirms your reservation request was received. Reservation confirmation, final amounts, and payment/deposit instructions are provided by Villa 123 management. For assistance contact ${esc(site.contact.phone)}${site.contact.email !== "TBD" ? ` · ${esc(site.contact.email)}` : ""}.
    </div>
    <div class="brand">${esc(site.contact.address)}<br/>${esc(site.name)}</div>
  </div></div>
</body>
</html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `villa-123-reservation-${data.reference}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function printReceipt() {
    const win = window.open("", "_blank", "width=900,height=900");
    if (!win) { download(); return; }
    const html = `<!doctype html><html><head><meta charset="utf-8"/><title>Reservation Receipt - ${esc(data.reference)}</title>
<style>body{margin:0;background:#fff;color:#0d0d0c;font-family:Arial,Helvetica,sans-serif;}.wrap{max-width:800px;margin:24px auto;padding:0 16px;}.card{background:#fff;border:1px solid #d8d7d2;padding:28px;}.eyebrow{font-size:11px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#62625d;margin:0 0 10px;}h1{font-size:38px;line-height:1;margin:0;font-weight:700;text-transform:uppercase;}.sub{margin-top:10px;color:#3a3a37;font-size:14px;}.grid{display:grid;grid-template-columns:1fr 220px;gap:24px;margin-top:24px;align-items:start;}.rows{border-top:1px solid #d8d7d2;border-bottom:1px solid #d8d7d2;}.row{display:flex;justify-content:space-between;gap:16px;padding:11px 0;border-bottom:1px solid #ecebe7;font-size:14px;}.row:last-child{border-bottom:none;}.k{color:#62625d;}.v{color:#0d0d0c;text-align:right;font-weight:500;}.qrbox{border:1px solid #d8d7d2;padding:16px;text-align:center;background:#fafaf8;}.qrbox img{width:170px;height:170px;display:block;margin:0 auto 10px;}.qrbox p{margin:0;font-size:11px;color:#62625d;line-height:1.6;word-break:break-word;}.note{margin-top:22px;padding-top:14px;border-top:1px solid #d8d7d2;font-size:12px;line-height:1.8;color:#62625d;}@media print{.wrap{margin:0;max-width:none;}.card{border:none;padding:0;}}</style></head>
<body><div class="wrap"><div class="card">
<p class="eyebrow">Villa 123 by Shaura Villas · Dankotuwa, Sri Lanka</p>
<h1>Reservation Receipt</h1>
<p class="sub">Reference <strong>${esc(data.reference)}</strong> · ${esc(data.statusLabel)}</p>
<div class="grid"><div class="rows">
${[["Reference", data.reference],["Status", data.statusLabel],["Guest name", data.guestName],["Email", data.email || "—"],["Check-in", formatDateLong(data.checkIn)],["Check-out", formatDateLong(data.checkOut)],["Nights", String(data.nights)],["Guests", guests],["Estimated total", total],["Payment status", data.paymentStatus || "To be confirmed"],["Issued", issued]].map(([k,v])=>`<div class="row"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`).join("")}
</div><div class="qrbox">${qr ? `<img src="${qr}" alt="QR code"/>` : ""}<p><strong>Scan to check status</strong></p><p style="margin-top:6px;">${esc(trackUrl)}</p></div></div>
<div class="note"><strong>Important:</strong> This receipt confirms your reservation request was received. Confirmation, final amounts, and payment/deposit instructions are provided by Villa 123 management. Contact ${esc(site.contact.phone)}${site.contact.email !== "TBD" ? ` · ${esc(site.contact.email)}` : ""}.</div>
<div style="margin-top:14px;font-size:12px;color:#62625d;line-height:1.8;">${esc(site.contact.address)}<br/>${esc(site.name)}</div>
</div></div><script>window.onload=function(){window.print();};</script></body></html>`;
    win.document.write(html);
    win.document.close();
  }

  return (
    <div className="mt-8 bg-[#f3f2ee] border border-[rgba(13,13,12,0.14)] p-6 md:p-8" aria-label="Reservation receipt">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#62625d]">Receipt</p>
          <h3 className="mt-2 font-serif text-[30px] md:text-[36px] font-bold uppercase leading-[0.95] text-[#0d0d0c]">Reservation receipt</h3>
          <p className="mt-3 text-[14px] leading-[1.8] text-[#3a3a37]">Download or print this receipt. The QR code links to your live reservation status.</p>
        </div>
        <div className="shrink-0 border border-[rgba(13,13,12,0.14)] bg-white p-3 self-start">
          {qr ? <img src={qr} alt="QR code for reservation status" width={140} height={140} className="block w-[140px] h-[140px]" /> : <div className="w-[140px] h-[140px] bg-[#e8e7e2]" aria-hidden="true" />}
          <p className="mt-2 text-[10px] tracking-[0.12em] uppercase text-center text-[#62625d]">Scan for status</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 text-[14px]">
        {[
          ["Reference", data.reference],
          ["Status", data.statusLabel],
          ["Guest", data.guestName],
          ["Check-in", formatDateLong(data.checkIn)],
          ["Check-out", formatDateLong(data.checkOut)],
          ["Guests", guests],
          ["Estimated total", total],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-b border-[rgba(13,13,12,0.1)] pb-2">
            <span className="text-[#62625d]">{k}</span>
            <span className="text-[#0d0d0c] text-right">{v}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-4">
        <button type="button" className="btn-primary" onClick={download}>Download Receipt</button>
        <button type="button" className="btn-outline" onClick={printReceipt}>Print / Save as PDF</button>
      </div>
      <p className="mt-4 text-[12px] leading-[1.8] text-[#62625d]">The QR and link point to your status page: <span className="break-all">{trackUrl || "…"}</span></p>
    </div>
  );
}
