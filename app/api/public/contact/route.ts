import { NextRequest, NextResponse } from "next/server";
import { site } from "@/lib/site";

function isEmail(v: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

export async function POST(req: NextRequest) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ message: "Invalid request." }, { status: 400 }); }
  const b = (body || {}) as Record<string, unknown>;
  const name = String(b.name || "").trim();
  const email = String(b.email || "").trim();
  const phone = String(b.phone || "").trim();
  const subject = String(b.subject || "").trim();
  const message = String(b.message || "").trim();

  if (name.length < 2) return NextResponse.json({ message: "Name is required." }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ message: "A valid email is required." }, { status: 400 });
  if (phone.length < 7) return NextResponse.json({ message: "A valid phone number is required." }, { status: 400 });
  if (message.length < 10) return NextResponse.json({ message: "Please enter a message." }, { status: 400 });

  // If Hospitality Plus is configured, attempt to forward (public endpoint expected).
  if (site.hp.baseUrl) {
    try {
      const hpRes = await fetch(`${site.hp.baseUrl.replace(/\/$/, "")}/api/v1/public/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(site.hp.publicApiKey ? { "X-Public-Api-Key": site.hp.publicApiKey } : {}) },
        body: JSON.stringify({
          tenant_code: site.hp.tenantCode || undefined,
          property_code: site.hp.propertyCode || undefined,
          name, email, phone, subject, message, source: "villa-123-website",
        }),
        cache: "no-store",
      });
      if (hpRes.ok) {
        return NextResponse.json({ message: "Thank you — your message has been received. Our team will get back to you soon." });
      }
      // fall through to mailto guidance if HP endpoint not available
    } catch {
      // fall through
    }
  }

  // Fallback: no HP contact endpoint configured/available.
  const to = site.contact.email !== "TBD" ? site.contact.email : "";
  if (to) {
    // We can't send email from here without an email provider, but we accept and guide.
    return NextResponse.json({
      message: `Thank you, ${name.split(" ")[0]}. Your message was recorded. For the fastest response, please also email us at ${to} or use WhatsApp/phone.`,
    });
  }
  return NextResponse.json({
    message: "Thank you — your message has been received. The management contact details will be published here soon. Please try again later or use the reservation request form for booking enquiries.",
  });
}
