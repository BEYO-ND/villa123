"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { site } from "@/lib/site";
import { formatCurrency, formatDateLong, nightsBetween, todayISO } from "@/lib/format";
import type { AvailabilityResult, ReservationResponse } from "@/lib/types";
import { ReservationReceipt } from "@/components/reservation-receipt";

type Step = 1 | 2 | 3 | 4 | 5;

const serviceOptions = [
  "In-house chef",
  "BBQ arrangement",
  "Airport transfer",
  "Special occasion arrangement",
];

export function ReservationFlow() {
  const sp = useSearchParams();
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [availability, setAvailability] = useState<AvailabilityResult | null>(null);
  const [result, setResult] = useState<ReservationResponse | null>(null);

  const [checkIn, setCheckIn] = useState(sp.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(sp.get("checkOut") || "");
  const [adults, setAdults] = useState(Number(sp.get("adults") || "2"));
  const [children, setChildren] = useState(Number(sp.get("children") || "0"));

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [acceptedPolicies, setAcceptedPolicies] = useState(false);

  const minDate = todayISO();
  const nights = useMemo(() => nightsBetween(checkIn, checkOut), [checkIn, checkOut]);

  useEffect(() => {
    // auto-check if query params present
    if (sp.get("checkIn") && sp.get("checkOut") && step === 1 && !availability && !loading) {
      // don't auto-fire; let user click. (prevents surprise requests)
    }
  }, [sp, step, availability, loading]);

  function validateDates() {
    if (!checkIn || !checkOut) return "Please select check-in and check-out dates.";
    if (checkIn < minDate) return "Check-in cannot be in the past.";
    if (checkOut <= checkIn) return "Check-out must be after check-in.";
    if (nights < site.property.minNights) return `Minimum stay is ${site.property.minNights} night(s).`;
    if (adults < 1) return "At least 1 adult is required.";
    if (adults + children > site.property.maxGuests) return `Maximum occupancy is ${site.property.maxGuests} guests.`;
    return "";
  }

  async function onCheckAvailability(e?: React.FormEvent) {
    e?.preventDefault();
    const v = validateDates();
    if (v) { setError(v); return; }
    setLoading(true); setError(""); setAvailability(null);
    try {
      const params = new URLSearchParams({ checkIn, checkOut, adults: String(adults), children: String(children) });
      const res = await fetch(`/api/public/availability?${params.toString()}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Unable to check availability.");
      setAvailability(data as AvailabilityResult);
      setStep(2);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to check availability.");
    } finally {
      setLoading(false);
    }
  }

  function goToDetails() {
    if (!availability?.available) return;
    setError(""); setStep(3);
  }

  function goToReview(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (fullName.trim().length < 2) return setError("Full name is required.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("A valid email address is required.");
    if (phone.trim().length < 7) return setError("A valid phone number (with country code) is required.");
    if (country.trim().length < 2) return setError("Country is required.");
    setStep(4);
  }

  async function submit() {
    if (!acceptedPolicies) { setError("Please accept the reservation terms and policies."); return; }
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/public/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checkIn, checkOut, adults, children,
          fullName, email, phone, country,
          specialRequests, arrivalTime, services, acceptedPolicies,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Unable to submit reservation request.");
      setResult(data as ReservationResponse);
      setStep(5);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit reservation request.");
    } finally {
      setLoading(false);
    }
  }

  function toggleService(s: string) {
    setServices((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8">
        {/* Progress */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["Dates", "Availability", "Your details", "Review", "Received"].map((label, i) => {
            const n = (i + 1) as Step;
            const active = step === n;
            const done = step > n;
            return (
              <div key={label} className={`px-3 py-2 text-[12px] tracking-[0.04em] border ${active ? "bg-[#0d0d0c] text-[#f3f2ee] border-[#0d0d0c]" : done ? "bg-[#e8e7e2] text-[#0d0d0c] border-[#d8d7d2]" : "bg-transparent text-[#62625d] border-[rgba(13,13,12,0.15)]"}`}>
                {i + 1}. {label}
              </div>
            );
          })}
        </div>

        {error && <div className="form-message error mb-6" role="alert">{error}</div>}

        {/* STEP 1 */}
        {step === 1 && (
          <form onSubmit={onCheckAvailability} className="bg-[#ffffff] border border-[rgba(13,13,12,0.1)] p-6 md:p-8">
            <p className="eyebrow">Step 1</p>
            <h2 className="font-serif text-[36px] text-[#0d0d0c] mt-4">Select your dates.</h2>
            <p className="mt-3 text-[15px] leading-[1.8] text-[#3a3a37]">Choose your stay dates and number of guests. We'll check live availability through the reservation system.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="checkIn">Check-in</label>
                <input id="checkIn" className="field-input" type="date" min={minDate} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required />
              </div>
              <div>
                <label className="field-label" htmlFor="checkOut">Check-out</label>
                <input id="checkOut" className="field-input" type="date" min={checkIn || minDate} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required />
              </div>
              <div>
                <label className="field-label" htmlFor="adults">Adults</label>
                <select id="adults" className="field-input" value={adults} onChange={(e) => setAdults(Number(e.target.value))}>
                  {Array.from({ length: site.property.maxAdults }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? "adult" : "adults"}</option>)}
                </select>
              </div>
              <div>
                <label className="field-label" htmlFor="children">Children</label>
                <select id="children" className="field-input" value={children} onChange={(e) => setChildren(Number(e.target.value))}>
                  {Array.from({ length: site.property.maxChildren + 1 }, (_, i) => i).map((n) => <option key={n} value={n}>{n} {n === 1 ? "child" : "children"}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary" disabled={loading}>{loading ? "Checking..." : "Check Availability"}</button>
              <p className="text-[13px] text-[#62625d]">Times shown in {site.property.timezone}.</p>
            </div>
          </form>
        )}

        {/* STEP 2 */}
        {step === 2 && availability && (
          <div className="bg-[#ffffff] border border-[rgba(13,13,12,0.1)] p-6 md:p-8">
            <p className="eyebrow">Step 2</p>
            <h2 className="font-serif text-[36px] text-[#0d0d0c] mt-4">{availability.available ? "Good news — your dates are available." : "Those dates are not available."}</h2>
            <p className="mt-3 text-[15px] leading-[1.8] text-[#3a3a37]">
              {availability.available
                ? "Review the estimate below, then continue to enter your details. Final confirmation is provided by management."
                : (availability.message || "Please try different dates or contact us for assistance.")}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="p-4 bg-[#e8e7e2]"><p className="field-label">Check-in</p><p className="text-[17px] text-[#0d0d0c]">{formatDateLong(availability.checkIn)}</p></div>
              <div className="p-4 bg-[#e8e7e2]"><p className="field-label">Check-out</p><p className="text-[17px] text-[#0d0d0c]">{formatDateLong(availability.checkOut)}</p></div>
              <div className="p-4 bg-[#e8e7e2]"><p className="field-label">Guests</p><p className="text-[17px] text-[#0d0d0c]">{availability.adults} adult{availability.adults !== 1 ? "s" : ""}{availability.children ? `, ${availability.children} child${availability.children !== 1 ? "ren" : ""}` : ""}</p></div>
              <div className="p-4 bg-[#e8e7e2]"><p className="field-label">Nights</p><p className="text-[17px] text-[#0d0d0c]">{availability.nights}</p></div>
            </div>

            {availability.available && (
              <div className="mt-8 border border-[rgba(13,13,12,0.1)]">
                <div className="px-5 py-4 border-b border-[rgba(13,13,12,0.1)] bg-[#f3f2ee]">
                  <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-[#0d0d0c]">Estimated price</p>
                </div>
                <div className="px-5 py-4 space-y-3 text-[15px]">
                  <div className="flex justify-between gap-4"><span className="text-[#3a3a37]">Subtotal ({availability.nights} night{availability.nights !== 1 ? "s" : ""})</span><span className="text-[#0d0d0c]">{formatCurrency(availability.subtotal, availability.currency)}</span></div>
                  {availability.taxes > 0 && <div className="flex justify-between gap-4"><span className="text-[#3a3a37]">Taxes</span><span className="text-[#0d0d0c]">{formatCurrency(availability.taxes, availability.currency)}</span></div>}
                  {availability.fees > 0 && <div className="flex justify-between gap-4"><span className="text-[#3a3a37]">Fees</span><span className="text-[#0d0d0c]">{formatCurrency(availability.fees, availability.currency)}</span></div>}
                  <div className="flex justify-between gap-4 pt-3 border-t border-[rgba(13,13,12,0.1)] font-medium"><span className="text-[#0d0d0c]">Estimated total</span><span className="text-[#0d0d0c]">{formatCurrency(availability.total, availability.currency)}</span></div>
                  {availability.depositAmount != null && availability.depositAmount > 0 && <div className="flex justify-between gap-4 text-[#3a3a37]"><span>Deposit (if required)</span><span>{formatCurrency(availability.depositAmount, availability.currency)}</span></div>}
                </div>
              </div>
            )}

            {availability.available && (
              <p className="mt-4 text-[13px] leading-[1.8] text-[#62625d]">This is an estimate based on current rates. Final amount and deposit requirements are confirmed by management.</p>
            )}

            <div className="mt-8 flex flex-wrap gap-4">
              {availability.available ? (
                <button type="button" className="btn-primary" onClick={goToDetails}>Continue</button>
              ) : null}
              <button type="button" className="btn-outline" onClick={() => { setStep(1); setAvailability(null); }}>Change Dates</button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <form onSubmit={goToReview} className="bg-[#ffffff] border border-[rgba(13,13,12,0.1)] p-6 md:p-8">
            <p className="eyebrow">Step 3</p>
            <h2 className="font-serif text-[36px] text-[#0d0d0c] mt-4">Your details.</h2>
            <p className="mt-3 text-[15px] leading-[1.8] text-[#3a3a37]">We’ll use this information to review your request and contact you with confirmation.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="field-label" htmlFor="fullName">Full name *</label>
                <input id="fullName" className="field-input" required value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" maxLength={120} />
              </div>
              <div>
                <label className="field-label" htmlFor="email">Email address *</label>
                <input id="email" className="field-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              </div>
              <div>
                <label className="field-label" htmlFor="phone">Phone number (with country code) *</label>
                <input id="phone" className="field-input" required value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="+94 ..." />
              </div>
              <div>
                <label className="field-label" htmlFor="country">Country *</label>
                <input id="country" className="field-input" required value={country} onChange={(e) => setCountry(e.target.value)} autoComplete="country-name" />
              </div>
              <div>
                <label className="field-label" htmlFor="arrivalTime">Estimated arrival time (optional)</label>
                <input id="arrivalTime" className="field-input" value={arrivalTime} onChange={(e) => setArrivalTime(e.target.value)} placeholder="e.g. 3:00 PM" />
              </div>
              <div className="sm:col-span-2">
                <label className="field-label">Optional services (request only)</label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {serviceOptions.map((s) => (
                    <label key={s} className="flex items-center gap-3 text-[15px] text-[#0d0d0c]">
                      <input type="checkbox" checked={services.includes(s)} onChange={() => toggleService(s)} className="w-4 h-4 accent-[#0d0d0c]" />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="field-label" htmlFor="specialRequests">Special requests (optional)</label>
                <textarea id="specialRequests" className="field-input !min-h-[120px] py-3" value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} maxLength={1000} placeholder="Any notes for the team..." />
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <button type="submit" className="btn-primary">Review Request</button>
              <button type="button" className="btn-outline" onClick={() => setStep(2)}>Back</button>
            </div>
          </form>
        )}

        {/* STEP 4 */}
        {step === 4 && availability && (
          <div className="bg-[#ffffff] border border-[rgba(13,13,12,0.1)] p-6 md:p-8">
            <p className="eyebrow">Step 4</p>
            <h2 className="font-serif text-[36px] text-[#0d0d0c] mt-4">Review your request.</h2>
            <p className="mt-3 text-[15px] leading-[1.8] text-[#3a3a37]">Please confirm the details below before submitting. This is a reservation request, not an instant confirmation.</p>

            <div className="mt-8 divide-y divide-[rgba(13,13,12,0.1)] border-y border-[rgba(13,13,12,0.1)]">
              {[
                ["Villa", site.name],
                ["Check-in", formatDateLong(checkIn)],
                ["Check-out", formatDateLong(checkOut)],
                ["Nights", String(nights)],
                ["Guests", `${adults} adult${adults !== 1 ? "s" : ""}${children ? `, ${children} child${children !== 1 ? "ren" : ""}` : ""}`],
                ["Name", fullName],
                ["Email", email],
                ["Phone", phone],
                ["Country", country],
                ["Arrival time", arrivalTime || "Not specified"],
                ["Requested services", services.length ? services.join(", ") : "None"],
                ["Special requests", specialRequests || "None"],
                ["Estimated total", formatCurrency(availability.total, availability.currency)],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6 py-4 text-[15px]">
                  <span className="text-[#62625d]">{k}</span>
                  <span className="text-[#0d0d0c] sm:text-right">{v}</span>
                </div>
              ))}
            </div>

            <label className="mt-8 flex items-start gap-3 text-[14px] leading-[1.8] text-[#0d0d0c]">
              <input type="checkbox" checked={acceptedPolicies} onChange={(e) => setAcceptedPolicies(e.target.checked)} className="mt-1 w-4 h-4 accent-[#0d0d0c]" />
              <span>I understand this is a reservation request (subject to management review and confirmation) and I agree to the <a href="/policies" className="underline underline-offset-4" target="_blank">policies and terms</a>.</span>
            </label>

            <div className="mt-8 flex flex-wrap gap-4">
              <button type="button" className="btn-primary" onClick={submit} disabled={loading}>{loading ? "Submitting..." : "Submit Reservation Request"}</button>
              <button type="button" className="btn-outline" onClick={() => setStep(3)} disabled={loading}>Back</button>
            </div>
          </div>
        )}

        {/* STEP 5 */}
        {step === 5 && result && (
          <div className="bg-[#ffffff] border border-[rgba(13,13,12,0.1)] p-6 md:p-8">
            <p className="eyebrow">Request received</p>
            <h2 className="font-serif text-[36px] text-[#0d0d0c] mt-4">Thank you, {result.guestName.split(" ")[0] || "there"}.</h2>
            <div className="form-message success mt-6">
              Your reservation request has been received. Our management team will review your request and contact you with confirmation and further details.
            </div>
            <div className="mt-8 divide-y divide-[rgba(13,13,12,0.1)] border-y border-[rgba(13,13,12,0.1)]">
              {[
                ["Reference", result.reference],
                ["Status", result.statusLabel || "Pending Management Approval"],
                ["Check-in", formatDateLong(result.checkIn)],
                ["Check-out", formatDateLong(result.checkOut)],
                ["Guests", `${result.adults} adult${result.adults !== 1 ? "s" : ""}${result.children ? `, ${result.children} child${result.children !== 1 ? "ren" : ""}` : ""}`],
                ["Name", result.guestName],
                ["Email", result.email],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6 py-4 text-[15px]">
                  <span className="text-[#62625d]">{k}</span>
                  <span className="text-[#0d0d0c] sm:text-right">{v}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[14px] leading-[1.8] text-[#3a3a37]">
              Save your reference number. You can check your request status using the tracking link below.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a className="btn-primary" href={`/reservations/status?token=${encodeURIComponent(result.trackingToken)}`}>Check Request Status</a>
              <a className="btn-outline" href="/contact">Contact Us</a>
            </div>

            <ReservationReceipt
              data={{
                reference: result.reference,
                statusLabel: result.statusLabel || "Pending Management Approval",
                checkIn: result.checkIn,
                checkOut: result.checkOut,
                nights: result.nights,
                adults: result.adults,
                children: result.children,
                guestName: result.guestName,
                email: result.email,
                total: result.total,
                currency: result.currency,
                trackingToken: result.trackingToken,
              }}
            />
          </div>
        )}
      </div>

      {/* Side summary */}
      <aside className="lg:col-span-4">
        <div className="bg-[#e8e7e2] border border-[rgba(13,13,12,0.08)] p-6 md:p-7 sticky top-[100px]">
          <p className="font-serif text-[28px] text-[#0d0d0c]">Your stay</p>
          <div className="mt-6 space-y-4 text-[15px]">
            <div className="flex justify-between gap-4"><span className="text-[#62625d]">Villa</span><span className="text-[#0d0d0c] text-right">{site.name}</span></div>
            <div className="flex justify-between gap-4"><span className="text-[#62625d]">Check-in</span><span className="text-[#0d0d0c]">{checkIn ? formatDateLong(checkIn) : "Select date"}</span></div>
            <div className="flex justify-between gap-4"><span className="text-[#62625d]">Check-out</span><span className="text-[#0d0d0c]">{checkOut ? formatDateLong(checkOut) : "Select date"}</span></div>
            <div className="flex justify-between gap-4"><span className="text-[#62625d]">Nights</span><span className="text-[#0d0d0c]">{nights || "—"}</span></div>
            <div className="flex justify-between gap-4"><span className="text-[#62625d]">Guests</span><span className="text-[#0d0d0c]">{adults} adult{adults !== 1 ? "s" : ""}{children ? `, ${children} child${children !== 1 ? "ren" : ""}` : ""}</span></div>
          </div>
          {availability?.available && (
            <div className="mt-6 pt-5 border-t border-[rgba(13,13,12,0.12)]">
              <div className="flex justify-between gap-4 text-[15px]"><span className="text-[#62625d]">Estimated total</span><span className="text-[#0d0d0c] font-medium">{formatCurrency(availability.total, availability.currency)}</span></div>
              <p className="mt-2 text-[12px] leading-[1.7] text-[#62625d]">Estimate only. Final confirmation by management.</p>
            </div>
          )}
          <div className="mt-8 pt-5 border-t border-[rgba(13,13,12,0.12)] space-y-2 text-[13px] text-[#62625d]">
            <p>Check-in: {site.property.checkIn}</p>
            <p>Check-out: {site.property.checkOut}</p>
            <p>Max guests: {site.property.maxGuests}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
