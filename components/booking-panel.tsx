"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/site";
import { todayISO } from "@/lib/format";

type Props = {
  compact?: boolean;
  initial?: {
    checkIn?: string;
    checkOut?: string;
    adults?: number;
    children?: number;
  };
  onSearch?: (v: { checkIn: string; checkOut: string; adults: number; children: number }) => void;
  submitLabel?: string;
};

export function BookingPanel({ compact, initial, onSearch, submitLabel = "Check Availability" }: Props) {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState(initial?.checkIn || "");
  const [checkOut, setCheckOut] = useState(initial?.checkOut || "");
  const [adults, setAdults] = useState(initial?.adults ?? 2);
  const [children, setChildren] = useState(initial?.children ?? 0);
  const [error, setError] = useState("");

  const minDate = todayISO();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!checkIn || !checkOut) { setError("Please select check-in and check-out dates."); return; }
    if (checkOut <= checkIn) { setError("Check-out must be after check-in."); return; }
    if (adults + children > site.property.maxGuests) { setError(`Maximum occupancy is ${site.property.maxGuests} guests.`); return; }
    const payload = { checkIn, checkOut, adults, children };
    if (onSearch) { onSearch(payload); return; }
    const p = new URLSearchParams({ checkIn, checkOut, adults: String(adults), children: String(children) });
    router.push(`/reservations?${p.toString()}`);
  }

  return (
    <form onSubmit={submit} aria-label="Check availability">
      <div className={`grid gap-3 ${compact ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-5" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"}`}>
        <div>
          <label className="field-label" htmlFor="booking-checkin">01 / Check-in</label>
          <input id="booking-checkin" className="field-input" type="date" min={minDate} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required />
        </div>
        <div>
          <label className="field-label" htmlFor="booking-checkout">02 / Check-out</label>
          <input id="booking-checkout" className="field-input" type="date" min={checkIn || minDate} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required />
        </div>
        <div>
          <label className="field-label" htmlFor="booking-adults">03 / Adults</label>
          <select id="booking-adults" className="field-input" value={adults} onChange={(e) => setAdults(Number(e.target.value))}>
            {Array.from({ length: site.property.maxAdults }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "adult" : "adults"}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="booking-children">04 / Children</label>
          <select id="booking-children" className="field-input" value={children} onChange={(e) => setChildren(Number(e.target.value))}>
            {Array.from({ length: site.property.maxChildren + 1 }, (_, i) => i).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "child" : "children"}</option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <button type="submit" className="btn-primary w-full min-h-[54px]">{submitLabel}</button>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12px] font-medium tracking-[0.04em] text-[#62625d] uppercase">
          Max {site.property.maxGuests} guests &middot; {site.property.checkIn} check-in &middot; {site.property.checkOut} check-out
        </p>
        {error && <p className="text-[13px] text-[#a3261c]" role="alert">{error}</p>}
      </div>
    </form>
  );
}
