"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { formatCurrency, formatDateLong } from "@/lib/format";
import type { ReservationStatus } from "@/lib/types";
import { ReservationReceipt } from "@/components/reservation-receipt";

export function StatusLookup() {
  const sp = useSearchParams();
  const [token, setToken] = useState(sp.get("token") || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<ReservationStatus | null>(null);

  async function lookup(t: string) {
    if (!t.trim()) { setError("Please enter your tracking reference."); return; }
    setLoading(true); setError(""); setStatus(null);
    try {
      const res = await fetch(`/api/public/reservations/${encodeURIComponent(t.trim())}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Unable to find that reservation.");
      setStatus(data as ReservationStatus);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to retrieve status.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const t = sp.get("token");
    if (t) { lookup(t); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sp]);

  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); lookup(token); }} className="bg-[#ffffff] border border-[rgba(13,13,12,0.1)] p-6 md:p-8">
        <label className="field-label" htmlFor="token">Tracking reference</label>
        <div className="flex flex-col sm:flex-row gap-4">
          <input id="token" className="field-input flex-1" value={token} onChange={(e) => setToken(e.target.value)} placeholder="Paste your tracking reference" required />
          <button type="submit" className="btn-primary !min-h-[54px]" disabled={loading}>{loading ? "Checking..." : "Check Status"}</button>
        </div>
        <p className="mt-3 text-[13px] text-[#62625d]">This was provided when you submitted your reservation request.</p>
      </form>

      {error && <div className="form-message error mt-6" role="alert">{error}</div>}

      {status && (
        <div className="mt-8 bg-[#ffffff] border border-[rgba(13,13,12,0.1)] p-6 md:p-8">
          <p className="eyebrow">Reservation status</p>
          <h2 className="font-serif text-[36px] text-[#0d0d0c] mt-4">{status.statusLabel}</h2>
          <div className="mt-8 divide-y divide-[rgba(13,13,12,0.1)] border-y border-[rgba(13,13,12,0.1)]">
            {[
              ["Reference", status.reference],
              ["Guest", status.guestName],
              ["Check-in", formatDateLong(status.checkIn)],
              ["Check-out", formatDateLong(status.checkOut)],
              ["Nights", String(status.nights)],
              ["Guests", `${status.adults} adult${status.adults !== 1 ? "s" : ""}${status.children ? `, ${status.children} child${status.children !== 1 ? "ren" : ""}` : ""}`],
              ["Estimated total", status.total != null ? formatCurrency(status.total, status.currency || "LKR") : "To be confirmed"],
              ["Payment status", status.paymentStatus || "Not applicable / to be confirmed"],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6 py-4 text-[15px]">
                <span className="text-[#62625d]">{k}</span>
                <span className="text-[#0d0d0c] sm:text-right">{v}</span>
              </div>
            ))}
          </div>
          {status.notes && <p className="mt-6 text-[15px] leading-[1.8] text-[#3a3a37]">{status.notes}</p>}
          <p className="mt-6 text-[13px] text-[#62625d]">If you need help, please contact the Villa 123 team and mention your reference.</p>

          <ReservationReceipt
            data={{
              reference: status.reference,
              statusLabel: status.statusLabel,
              checkIn: status.checkIn,
              checkOut: status.checkOut,
              nights: status.nights,
              adults: status.adults,
              children: status.children,
              guestName: status.guestName,
              total: status.total,
              currency: status.currency,
              trackingToken: token.trim(),
              paymentStatus: status.paymentStatus,
            }}
          />
        </div>
      )}
    </div>
  );
}
