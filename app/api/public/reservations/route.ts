import { NextRequest, NextResponse } from "next/server";
import { createReservation } from "@/lib/hp";
import { isValidDate, nightsBetween, todayISO } from "@/lib/format";
import { site } from "@/lib/site";

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }
  const b = (body || {}) as Record<string, unknown>;
  const checkIn = String(b.checkIn || "");
  const checkOut = String(b.checkOut || "");
  const adults = Number(b.adults || 0);
  const children = Number(b.children || 0);
  const fullName = String(b.fullName || "").trim();
  const email = String(b.email || "").trim();
  const phone = String(b.phone || "").trim();
  const country = String(b.country || "").trim();
  const specialRequests = String(b.specialRequests || "").trim();
  const arrivalTime = String(b.arrivalTime || "").trim();
  const services = Array.isArray(b.services) ? b.services.map(String).slice(0, 20) : [];
  const acceptedPolicies = Boolean(b.acceptedPolicies);

  if (!isValidDate(checkIn) || !isValidDate(checkOut)) return NextResponse.json({ message: "Valid dates are required." }, { status: 400 });
  if (checkIn < todayISO()) return NextResponse.json({ message: "Check-in cannot be in the past." }, { status: 400 });
  if (checkOut <= checkIn) return NextResponse.json({ message: "Check-out must be after check-in." }, { status: 400 });
  if (nightsBetween(checkIn, checkOut) < site.property.minNights) return NextResponse.json({ message: `Minimum stay is ${site.property.minNights} night(s).` }, { status: 400 });
  if (adults < 1 || adults > site.property.maxAdults) return NextResponse.json({ message: "Invalid adult count." }, { status: 400 });
  if (children < 0 || children > site.property.maxChildren) return NextResponse.json({ message: "Invalid children count." }, { status: 400 });
  if (adults + children > site.property.maxGuests) return NextResponse.json({ message: `Maximum occupancy is ${site.property.maxGuests} guests.` }, { status: 400 });
  if (fullName.length < 2 || fullName.length > 120) return NextResponse.json({ message: "Full name is required." }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ message: "A valid email address is required." }, { status: 400 });
  if (phone.length < 7 || phone.length > 30) return NextResponse.json({ message: "A valid phone number (with country code) is required." }, { status: 400 });
  if (country.length < 2) return NextResponse.json({ message: "Country is required." }, { status: 400 });
  if (!acceptedPolicies) return NextResponse.json({ message: "Please accept the reservation terms and policies." }, { status: 400 });

  try {
    const result = await createReservation({
      checkIn,
      checkOut,
      adults,
      children,
      fullName,
      email,
      phone,
      country,
      specialRequests: specialRequests || undefined,
      arrivalTime: arrivalTime || undefined,
      services,
      acceptedPolicies,
    });
    return NextResponse.json(result, { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unable to submit reservation request right now.";
    return NextResponse.json({ message }, { status: 502 });
  }
}
