import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Experiences", description: `Optional experiences at ${site.name}: in-house chef, BBQ, airport transfers, and local arrangements.` };

const items = [
  { title: "In-house chef", image: images.dining, imageAlt: "Dining area at Villa 123", text: "Enjoy freshly prepared meals in the comfort of the villa. Menus and availability can be arranged with management before or during your stay.", note: "Available on request. Charges apply." },
  { title: "BBQ arrangements", image: images.garden, imageAlt: "Garden and outdoor area at Villa 123", text: "Make an evening of it with a BBQ at the villa — perfect for families and groups who want a relaxed, private dining experience.", note: "Available on request. Charges may apply." },
  { title: "Airport transfers", image: images.exterior, imageAlt: "Villa 123 exterior in Dankotuwa", text: "Arrive and depart with ease. Airport transport can be arranged through the Villa 123 team based on your schedule.", note: "Available on request. Charges apply." },
  { title: "Special occasions", image: images.pool, imageAlt: "Private pool at Villa 123", text: "Celebrating something meaningful? Let us know in advance and we'll advise what arrangements may be possible at the villa.", note: "Subject to approval and villa policy." },
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHero eyebrow="Experiences" title="A few thoughtful extras for your stay." description="Optional services can be arranged to make your time at Villa 123 even more comfortable." image={images.dining} imageAlt="Dining area at Villa 123" />
      <section className="section-pad">
        <div className="container-shell">
          <div className="grid gap-10 md:grid-cols-2">
            {items.map((it) => (
              <article key={it.title} className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#d8d7d2]">
                  <Image src={it.image} alt={it.imageAlt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
                <h2 className="mt-6 font-serif text-[34px] text-[#0d0d0c]">{it.title}</h2>
                <p className="mt-3 text-[16px] leading-[1.85] text-[#3a3a37]">{it.text}</p>
                <p className="mt-4 text-[13px] tracking-[0.02em] text-[#0d0d0c]">{it.note}</p>
              </article>
            ))}
          </div>
          <div className="mt-14 bg-[#e8e7e2] border border-[rgba(13,13,12,0.08)] p-8 md:p-10">
            <h3 className="font-serif text-[30px] text-[#0d0d0c]">Request an experience</h3>
            <p className="mt-3 text-[16px] leading-[1.85] text-[#3a3a37] max-w-[700px]">You can mention any optional services in your reservation request, or contact the team directly. All services are subject to availability, confirmation, and applicable charges.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/reservations" className="btn-primary">Request a Reservation</Link>
              <Link href="/contact" className="btn-outline">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
