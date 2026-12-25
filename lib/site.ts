export const site = {
  name: "Villa 123 by Shaura Villas",
  shortName: "Villa 123",
  brand: "Shaura Villas",
  location: "Dankotuwa, Sri Lanka",
  tagline: "A private tropical villa retreat in Dankotuwa",
  description:
    "Villa 123 by Shaura Villas is a private luxury villa in Dankotuwa, Sri Lanka — 4 bedrooms, private pool, and warm hospitality for up to 8 guests.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // Public contact details (from public listings). Confirm with management before launch.
  contact: {
    person: "Shaura Villas",
    phone: "+94 77 123 4495",
    phoneTel: "+94771234495",
    whatsapp: "+94 77 123 4495",
    whatsappUrl: "https://wa.me/94771234495",
    email: "TBD",
    address: "123 Negombo Road, Dankotuwa 61130, Sri Lanka",
    mapEmbedUrl:
      "https://www.google.com/maps?q=ShAura+villas+Villa+123+Wadula+Dankotuwa&z=15&output=embed",
    mapDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=ShAura+villas+Villa+123+Dankotuwa",
  },
  social: {
    facebook: "https://www.facebook.com/p/Villa123-by-Shaura-Villas-61559597867129/",
    instagram: "https://www.instagram.com/villa.123_/",
    tiktok: "",
  },
  property: {
    bedrooms: 4,
    bathrooms: 2,
    maxGuests: 8,
    maxAdults: 8,
    maxChildren: 6,
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    timezone: "Asia/Colombo",
    currency: "LKR",
    minNights: 1,
    bookingNoticeHours: 0,
  },
  // Hospitality Plus integration (server-side). Set in environment.
  hp: {
    // Base URL of Hospitality Plus backend, e.g. http://localhost:8000
    baseUrl: process.env.HP_API_BASE_URL || "",
    // Public booking API key/token if configured on HP side
    publicApiKey: process.env.HP_PUBLIC_API_KEY || "",
    // Tenant/property identifiers configured in Hospitality Plus
    tenantCode: process.env.HP_TENANT_CODE || "",
    propertyCode: process.env.HP_PROPERTY_CODE || "",
    propertyId: process.env.HP_PROPERTY_ID || "",
  },
} as const;

export type SiteConfig = typeof site;
