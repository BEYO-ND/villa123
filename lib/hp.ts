import "server-only";
import { site } from "./site";
import { nightsBetween } from "./format";
import type { AvailabilityRequest, AvailabilityResult, ReservationRequest, ReservationResponse, ReservationStatus } from "./types";

type HpError = { detail?: string; message?: string; code?: string };

function hpConfigured() {
  return Boolean(site.hp.baseUrl && site.hp.publicApiKey);
}

function hpUrl(path: string) {
  const base = site.hp.baseUrl.replace(/\/$/, "");
  return `${base}${path}`;
}

function hpHeaders() {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (site.hp.publicApiKey) headers["X-Booking-Key"] = site.hp.publicApiKey;
  return headers;
}

async function hpFetch<T>(path: string, init?: RequestInit): Promise<T> {
  if (!site.hp.baseUrl) {
    throw new Error(
      "Availability service is not configured. Please set HP_API_BASE_URL (Hospitality Plus) in the environment.",
    );
  }
  if (!site.hp.publicApiKey) {
    throw new Error(
      "Availability service is not configured. Please set HP_PUBLIC_API_KEY (Hospitality Plus) in the environment.",
    );
  }
  const res = await fetch(hpUrl(path), {
    ...init,
    headers: { ...hpHeaders(), ...(init?.headers as Record<string, string> | undefined) },
    cache: "no-store",
  });
  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    const err = (data || {}) as HpError;
    const message =
      (typeof err.detail === "string" && err.detail) ||
      (typeof err.message === "string" && err.message) ||
      `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

function num(v: unknown, fallback = 0): number {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function statusLabel(status: string): string {
  const map: Record<string, string> = {
    pending: "Pending Management Approval",
    pending_approval: "Pending Management Approval",
    confirmed: "Confirmed",
    approved: "Approved",
    declined: "Declined",
    cancelled: "Cancelled",
    canceled: "Cancelled",
    expired: "Expired",
  };
  return map[status] || status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export async function checkAvailability(input: AvailabilityRequest): Promise<AvailabilityResult> {
  const data = await hpFetch<any>("/api/v1/public/booking/availability", {
    method: "POST",
    body: JSON.stringify({
      check_in_date: input.checkIn,
      check_out_date: input.checkOut,
      adults: input.adults,
      children: input.children,
    }),
  });

  const quote = data.quote || {};
  const nightlyRates = Array.isArray(quote.nightly_rates)
    ? quote.nightly_rates.map((r: any) => ({
        date: String(r.date),
        amount: num(r.amount),
        currency: String(quote.currency_code || site.property.currency),
      }))
    : [];

  const nights = num(quote.nights, nightsBetween(input.checkIn, input.checkOut));
  const currency = String(quote.currency_code || site.property.currency);

  return {
    available: Boolean(data.available),
    propertyName: String(data?.availability?.category_name || quote.accommodation_category_name || site.name),
    checkIn: String(quote.check_in_date || input.checkIn),
    checkOut: String(quote.check_out_date || input.checkOut),
    nights,
    adults: num(quote.adults, input.adults),
    children: num(quote.children, input.children),
    currency,
    nightlyRates,
    subtotal: num(quote.subtotal_amount),
    taxes: num(quote.tax_amount),
    fees: 0,
    total: num(quote.total_amount),
    depositAmount: quote.deposit_amount != null ? num(quote.deposit_amount) : null,
    restrictions: [],
    message: data.available ? undefined : "The selected dates are not available. Please try different dates.",
  };
}

export async function createReservation(input: ReservationRequest): Promise<ReservationResponse> {
  const name = input.fullName.trim();
  const parts = name.split(/\s+/).filter(Boolean);
  const guestFirstName = parts[0] || name;
  const guestLastName = parts.slice(1).join(" ") || "-";

  const servicesNote = input.services?.length ? `Requested services: ${input.services.join(", ")}` : "";
  const arrivalNote = input.arrivalTime ? `Estimated arrival: ${input.arrivalTime}` : "";
  const special = [input.specialRequests?.trim(), servicesNote, arrivalNote].filter(Boolean).join("\n");

  const data = await hpFetch<any>("/api/v1/public/booking/requests", {
    method: "POST",
    body: JSON.stringify({
      check_in_date: input.checkIn,
      check_out_date: input.checkOut,
      adults: input.adults,
      children: input.children,
      guest_first_name: guestFirstName,
      guest_last_name: guestLastName,
      guest_email: input.email,
      guest_phone: input.phone,
      guest_country: input.country,
      special_requests: special || undefined,
      currency_code: site.property.currency,
      idempotency_key: `web-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    }),
  });

  const requestId = String(data.request_id || data.id || "");
  const status = String(data.status || "pending");
  return {
    reference: requestId ? requestId.slice(0, 8).toUpperCase() : "PENDING",
    status,
    statusLabel: statusLabel(status),
    checkIn: String(data.check_in_date || input.checkIn),
    checkOut: String(data.check_out_date || input.checkOut),
    nights: nightsBetween(String(data.check_in_date || input.checkIn), String(data.check_out_date || input.checkOut)),
    adults: input.adults,
    children: input.children,
    guestName: input.fullName,
    email: input.email,
    total: data.total_amount != null ? num(data.total_amount) : undefined,
    currency: String(data.currency_code || site.property.currency),
    message: String(data.message || "Reservation request received."),
    trackingToken: requestId,
  };
}

export async function getReservationStatus(token: string): Promise<ReservationStatus> {
  const data = await hpFetch<any>(`/api/v1/public/booking/requests/${encodeURIComponent(token)}`);
  const status = String(data.status || "pending");
  const checkIn = String(data.check_in_date || "");
  const checkOut = String(data.check_out_date || "");
  return {
    reference: String(data.request_id || token).slice(0, 8).toUpperCase(),
    status,
    statusLabel: statusLabel(status),
    checkIn,
    checkOut,
    nights: checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0,
    adults: num(data.adults, 0),
    children: num(data.children, 0),
    guestName: [data.guest_first_name, data.guest_last_name].filter(Boolean).join(" ") || "Guest",
    total: data.total_amount != null ? num(data.total_amount) : undefined,
    currency: String(data.currency_code || site.property.currency),
    paymentStatus: data.payment_status ? String(data.payment_status) : undefined,
    updatedAt: data.updated_at || undefined,
    notes: data.message || undefined,
  };
}

export function getHpConfigStatus() {
  return {
    configured: hpConfigured(),
    baseUrlSet: Boolean(site.hp.baseUrl),
    tenantSet: Boolean(site.hp.tenantCode),
    propertySet: Boolean(site.hp.propertyCode || site.hp.propertyId),
  };
}
