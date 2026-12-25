import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accommodation",
  description: `Explore the bedrooms, living spaces, and amenities at ${site.name}. Four bedrooms, private pool, and space for up to ${site.property.maxGuests} guests.`,
};

const spaces = [
  { name: "Bedrooms", image: images.bedroom, details: ["4 bedrooms", "Comfortable bedding and restful interiors", "Space for up to 8 overnight guests", "Bedroom configurations confirmed by management"] },
  { name: "Bathrooms", image: images.bathroom, details: ["2 bathrooms", "Clean, practical, and well-maintained", "Essentials provided for guest comfort"] },
  { name: "Living & Lounge", image: images.living, details: ["TV lounge for relaxed evenings", "Pool table", "Private bar area", "Comfortable shared spaces"] },
  { name: "Kitchen & Dining", image: images.kitchen, details: ["Fully equipped kitchen", "Indoor/outdoor dining options", "BBQ facilities", "Optional in-house chef (on request)"] },
];

export default function AccommodationPage() {
  return (
    <>
      <PageHero eyebrow="Accommodation" title="Comfortable spaces, made for togetherness." description={`Four bedrooms, two bathrooms, and generous living areas — reserved entirely for your group of up to ${site.property.maxGuests} guests.`} image={images.bedroom} imageAlt="Villa bedroom" />
      <section className="section-pad">
        <div className="container-shell">
          <div className="max-w-[760px]">
            <p className="eyebrow">The villa</p>
            <h2 className="heading-section mt-5 text-[clamp(2rem,4vw,3.2rem)]">The whole villa, just for you.</h2>
            <p className="body-lead mt-6">Villa 123 is offered as a private whole-villa stay. Instead of sharing facilities with other guests, you and your group enjoy exclusive use of the property — including bedrooms, living areas, kitchen, garden, and pool.</p>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {spaces.map((space) => (
              <article key={space.name} className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#d8d7d2]">
                  <Image src={space.image} alt={`${space.name}`} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
                <h3 className="mt-6 font-serif text-[32px] text-[#0d0d0c]">{space.name}</h3>
                <ul className="mt-4 space-y-3">
                  {space.details.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-[15px] text-[#3a3a37]">
                      <span className="mt-[10px] w-4 h-px bg-[#0d0d0c] flex-shrink-0" />{d}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad bg-[#e8e7e2]">
        <div className="container-shell grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Good to know</p>
            <h2 className="heading-section mt-5 text-[clamp(2rem,4vw,3rem)]">Stay details.</h2>
            <div className="mt-8 space-y-0 divide-y divide-[rgba(13,13,12,0.12)] border-y border-[rgba(13,13,12,0.12)]">
              {[
                ["Maximum occupancy", `Up to ${site.property.maxGuests} overnight guests`],
                ["Bedrooms / bathrooms", `${site.property.bedrooms} bedrooms, ${site.property.bathrooms} bathrooms`],
                ["Check-in", site.property.checkIn],
                ["Check-out", site.property.checkOut],
                ["Reservation type", "Whole villa (private stay)"],
                ["Minimum stay", `${site.property.minNights} night(s) (subject to booking policy)`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-4 text-[15px]">
                  <span className="text-[#62625d]">{k}</span>
                  <span className="text-[#0d0d0c] text-right">{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">House guidelines</p>
            <h2 className="heading-section mt-5 text-[clamp(2rem,4vw,3rem)]">A few simple requests.</h2>
            <ul className="mt-8 space-y-4">
              {[
                "Please treat the villa and neighbourhood with care and respect.",
                "Maximum guest count must be respected for safety and comfort.",
                "Smoking/vaping policy is confirmed by management (please ask before arrival).",
                "Pets, events, and special arrangements require prior approval.",
                "Check-in/check-out times may be flexible subject to availability and confirmation.",
                "Full house rules and policies are shared during the reservation process.",
              ].map((r) => (
                <li key={r} className="flex items-start gap-3 text-[15px] leading-[1.8] text-[#3a3a37]">
                  <span className="mt-[10px] w-4 h-px bg-[#0d0d0c] flex-shrink-0" />{r}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[14px] text-[#62625d]">Final house rules, deposits, and policies are confirmed by management and may be updated.</p>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell text-center">
          <h2 className="heading-section text-[clamp(2rem,4vw,3rem)]">Ready to plan your stay?</h2>
          <p className="body-lead mt-5 max-w-[600px] mx-auto">Check availability for your dates and we'll take care of the rest.</p>
          <div className="mt-8"><Link href="/reservations" className="btn-primary">Check Availability</Link></div>
        </div>
      </section>
    </>
  );
}
