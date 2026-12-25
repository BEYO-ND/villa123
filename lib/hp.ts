import "server-only";
import { site } from "./site";
import type { AvailabilityRequest, AvailabilityResult, ReservationRequest, ReservationResponse, ReservationStatus } from "./types";

type HpError = { detail?: string; message?: string };

function hpConfigured() {
  return Boolean(site.hp.baseUrl);
}

function hpUrl(path: string) {
  const base = site.hp.baseUrl.replace(/\/$/, "");
  return `${base}${path}`;
}

function hpHeaders() {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (site.hp.publicApiKey) headers["X-Public-Api-Key"] = site.hp.publicApiKey;
  return headers;
}

function baseParams() {
  const p = new URLSearchParams();
  if (site.hp.tenantCode) p.set("tenant_code", site.hp.tenantCode);
  if (site.hp.propertyCode) p.set("property_code", site.hp.propertyCode);
  if (site.hp.propertyId) p.set("property_id", site.hp.propertyId);
  return p;
}

async function hpFetch<T>(path: string, init?: RequestInit): Promise<T> {
  if (!hpConfigured()) {
    throw new Error(
      "Availability service is not configured. Please set HP_API_BASE_URL (Hospitality Plus) in the environment.",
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

export async function checkAvailability(input: AvailabilityRequest): Promise<AvailabilityResult> {
  const p = baseParams();
  p.set("check_in", input.checkIn);
  p.set("check_out", input.checkOut);
  p.set("adults", String(input.adults));
  p.set("children", String(input.children));
  return hpFetch<AvailabilityResult>(`/api/v1/public/availability?${p.toString()}`);
}

export async function createReservation(input: ReservationRequest): Promise<ReservationResponse> {
  return hpFetch<ReservationResponse>("/api/v1/public/reservations", {
    method: "POST",
    body: JSON.stringify({
      ...input,
      tenant_code: site.hp.tenantCode || undefined,
      property_code: site.hp.propertyCode || undefined,
      property_id: site.hp.propertyId || undefined,
    }),
  });
}

export async function getReservationStatus(token: string): Promise<ReservationStatus> {
  const p = baseParams();
  const qs = p.toString();
  return hpFetch<ReservationStatus>(
    `/api/v1/public/reservations/${encodeURIComponent(token)}${qs ? `?${qs}` : ""}`,
  );
}

export function getHpConfigStatus() {
  return {
    configured: hpConfigured(),
    baseUrlSet: Boolean(site.hp.baseUrl),
    tenantSet: Boolean(site.hp.tenantCode),
    propertySet: Boolean(site.hp.propertyCode || site.hp.propertyId),
  };
}
