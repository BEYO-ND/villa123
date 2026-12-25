import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the Villa",
  description: `Learn about ${site.name} in Dankotuwa, Sri Lanka — a private luxury villa designed for calm, comfort, and warm hospitality.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About the Villa" title="A private retreat with a warm Sri Lankan welcome." description="Villa 123 by Shaura Villas was created for guests who value privacy, comfort, and the simple luxury of having a beautiful place entirely to themselves." image={images.exterior} imageAlt="Villa exterior" />
      <section className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          <div>
            <p className="eyebrow">The experience</p>
            <h2 className="heading-section mt-5 text-[clamp(2rem,4vw,3.2rem)]">Space to gather. Space to breathe.</h2>
            <div className="mt-8 space-y-5 text-[17px] leading-[1.9] text-[#3a3a37]">
              <p>Set in Dankotuwa, Sri Lanka, Villa 123 offers a calm alternative to busy hotels. Here, your group has the whole villa to itself — from the private pool to the living spaces, kitchen, and garden.</p>
              <p>Whether you're planning a family getaway, a weekend with friends, or a quiet celebration, the villa is designed to make your stay feel easy. Wake up slowly, spend the afternoon by the pool, share meals together, and end the day in comfort.</p>
              <p>Our team is available to help arrange the details that matter — from airport transfers to an in-house chef or a BBQ evening — so you can focus on enjoying your time.</p>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-[#d8d7d2]">
            <Image src={images.living} alt="Villa living space" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </div>
      </section>
      <section className="section-pad bg-[#e8e7e2]">
        <div className="container-shell grid gap-12 lg:grid-cols-3">
          {[
            { title: "Privacy", text: "The villa is reserved for your group, giving you the freedom to relax without interruption." },
            { title: "Comfort", text: "Thoughtful spaces — bedrooms, lounge, kitchen, and outdoor areas — make longer stays feel natural." },
            { title: "Care", text: "The Shaura Villas team supports your stay with clear communication and helpful arrangements." },
          ].map((v) => (
            <div key={v.title} className="border-t border-[#0d0d0c] pt-6">
              <h3 className="font-serif text-[34px] text-[#0d0d0c]">{v.title}</h3>
              <p className="mt-4 text-[16px] leading-[1.85] text-[#3a3a37]">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell text-center max-w-[760px]">
          <p className="eyebrow justify-center">Plan your visit</p>
          <h2 className="heading-section mt-5 text-[clamp(2rem,4vw,3.2rem)]">We'd love to welcome you.</h2>
          <p className="body-lead mt-6">Check availability for your dates and send a reservation request. Our team will review it and get back to you personally.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/reservations" className="btn-primary">Check Availability</Link>
            <Link href="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
