import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Location", description: `${site.name} is located in Dankotuwa, Sri Lanka. View directions and nearby points of interest.` };

export default function LocationPage() {
  return (
    <>
      <PageHero eyebrow="Location" title="In the calm of Dankotuwa, Sri Lanka." description="A peaceful setting in the North Western Province, within reach of the coast and the international airport." image={images.exterior} imageAlt="Villa 123 exterior in Dankotuwa" />
      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:gap-16 items-start">
          <div>
            <p className="eyebrow">Getting here</p>
            <h2 className="heading-section mt-5 text-[clamp(2rem,4vw,3rem)]">Find your way to Villa 123.</h2>
            <p className="body-lead mt-6">Villa 123 is located in Dankotuwa, Sri Lanka. For the exact address, directions, or to arrange an airport pickup, please contact the management team.</p>
            <div className="mt-8 space-y-6">
              <div>
                <p className="field-label">Address</p>
                <p className="text-[17px] text-[#3f3d3a] leading-[1.8]">{site.contact.address}</p>
              </div>
              <div>
                <p className="field-label">Area</p>
                <p className="text-[17px] text-[#3f3d3a] leading-[1.8]">Dankotuwa, North Western Province, Sri Lanka</p>
              </div>
              <div>
                <p className="field-label">Airport access</p>
                <p className="text-[17px] text-[#3f3d3a] leading-[1.8]">Bandaranaike International Airport (CMB) is accessible by road. Airport transfer arrangements are available on request.</p>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={site.contact.mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Open in Google Maps</a>
              <Link href="/contact" className="btn-outline">Ask for Directions</Link>
            </div>
          </div>
          <div className="min-h-[420px] lg:min-h-[560px] bg-[#d8d7d2] border border-[rgba(13,13,12,0.1)] overflow-hidden">
            <iframe title="Map showing Dankotuwa, Sri Lanka" src={site.contact.mapEmbedUrl} className="w-full h-full min-h-[420px] lg:min-h-[560px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
      <section className="section-pad bg-[#e8e7e2]">
        <div className="container-shell">
          <p className="eyebrow">Nearby</p>
          <h2 className="heading-section mt-5 text-[clamp(2rem,4vw,3rem)]">Explore the area.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { title: "Dankotuwa town", text: "Local shops, services, and the everyday rhythm of a Sri Lankan town are close by." },
              { title: "Negombo & the coast", text: "The west coast — beaches, seafood, and lagoon life — is within driving distance for day trips." },
              { title: "Cultural day trips", text: "Sri Lanka's North Western and Central regions offer temples, nature, and cultural sights within a day's journey." },
            ].map((p) => (
              <div key={p.title} className="bg-[#f3f2ee] border border-[rgba(13,13,12,0.1)] p-8">
                <h3 className="font-serif text-[28px] text-[#0d0d0c]">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.85] text-[#3a3a37]">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[14px] text-[#62625d]">Travel times depend on route and traffic. Contact us for local recommendations and transport arrangements.</p>
        </div>
      </section>
    </>
  );
}
