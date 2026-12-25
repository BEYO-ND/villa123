import { NextRequest, NextResponse } from "next/server";
import { checkAvailability } from "@/lib/hp";
import { isValidDate, nightsBetween, todayISO } from "@/lib/format";
import { site } from "@/lib/site";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const checkIn = sp.get("checkIn") || "";
  const checkOut = sp.get("checkOut") || "";
  const adults = Number(sp.get("adults") || "2");
  const children = Number(sp.get("children") || "0");

  if (!isValidDate(checkIn) || !isValidDate(checkOut)) {
    return NextResponse.json({ message: "Please provide valid check-in and check-out dates." }, { status: 400 });
  }
  if (checkIn < todayISO()) {
    return NextResponse.json({ message: "Check-in cannot be in the past." }, { status: 400 });
  }
  if (checkOut <= checkIn) {
    return NextResponse.json({ message: "Check-out must be after check-in." }, { status: 400 });
  }
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < site.property.minNights) {
    return NextResponse.json({ message: `Minimum stay is ${site.property.minNights} night(s).` }, { status: 400 });
  }
  if (!Number.isFinite(adults) || adults < 1 || adults > site.property.maxAdults) {
    return NextResponse.json({ message: `Adults must be between 1 and ${site.property.maxAdults}.` }, { status: 400 });
  }
  if (!Number.isFinite(children) || children < 0 || children > site.property.maxChildren) {
    return NextResponse.json({ message: `Children must be between 0 and ${site.property.maxChildren}.` }, { status: 400 });
  }
  if (adults + children > site.property.maxGuests) {
    return NextResponse.json({ message: `Maximum occupancy is ${site.property.maxGuests} guests.` }, { status: 400 });
  }

  try {
    const result = await checkAvailability({ checkIn, checkOut, adults, children });
    return NextResponse.json(result);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unable to check availability right now.";
    return NextResponse.json({ message }, { status: 502 });
  }
}
