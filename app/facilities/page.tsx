import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Facilities & Amenities",
  description: `Facilities at ${site.name}: private pool, kitchen, bar, BBQ, pool table, TV lounge, and more.`,
};

const groups = [
  { title: "Outdoor", items: ["Private swimming pool", "Garden & outdoor seating", "Outdoor dining area", "BBQ facilities", "Parking area"] },
  { title: "Living & entertainment", items: ["TV lounge", "Pool table", "Private bar area", "Comfortable shared living spaces"] },
  { title: "Kitchen & dining", items: ["Fully equipped kitchen", "Indoor dining space", "Outdoor dining option", "Refrigerator and cooking essentials (as provided)"] },
  { title: "Comfort & convenience", items: ["Air-conditioned spaces (as configured)", "Bedroom and bathroom essentials", "Private whole-villa stay", "Support from the management team"] },
];

export default function FacilitiesPage() {
  return (
    <>
      <PageHero eyebrow="Facilities" title="Everything in place for an easy stay." description="Villa 123 is set up with the comforts and amenities that make a private getaway feel effortless." image={images.pool} imageAlt="Pool and outdoor area" />
      <section className="section-pad">
        <div className="container-shell">
          <div className="max-w-[760px]">
            <p className="eyebrow">Amenities</p>
            <h2 className="heading-section mt-5 text-[clamp(2rem,4vw,3.2rem)]">Designed for comfort, indoors and out.</h2>
            <p className="body-lead mt-6">From the pool to the kitchen, every space is here for you to use at your own pace. If you need something specific arranged, our team will be happy to help.</p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {groups.map((g) => (
              <div key={g.title} className="bg-[#ffffff] border border-[rgba(13,13,12,0.1)] p-8">
                <h3 className="font-serif text-[30px] text-[#0d0d0c]">{g.title}</h3>
                <ul className="mt-6 space-y-4">
                  {g.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] text-[#3a3a37]">
                      <span className="mt-[10px] w-4 h-px bg-[#0d0d0c] flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[14px] text-[#62625d]">Amenities and configurations may be updated by management. Please confirm specific requirements when making a reservation.</p>
          <div className="mt-10"><Link href="/reservations" className="btn-primary">Check Availability</Link></div>
        </div>
      </section>
    </>
  );
}
