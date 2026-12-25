import Image from "next/image";
import Link from "next/link";
import { BookingPanel } from "@/components/booking-panel";
import { TiltTile } from "@/components/tilt-tile";
import { ThreeGallery } from "@/components/three-sections";
import { site } from "@/lib/site";
import { images } from "@/lib/images";

const faqs = [
  { q: "Is the whole villa private?", a: "Yes. Villa 123 is reserved exclusively for your group, subject to management confirmation." },
  { q: "How many guests can stay?", a: `Up to ${site.property.maxGuests} overnight guests across 4 bedrooms. We do not offer separate room bookings.` },
  { q: "How do reservations work?", a: "Choose your dates, submit a request, and our team will confirm availability and next steps directly with you." },
  { q: "What payment options are available?", a: "Payment methods are confirmed by management after your request is reviewed." },
  { q: "Can you arrange chef, BBQ, or transfers?", a: "Yes. Request these when you book or contact the team directly. All services are subject to availability and confirmation." },
];

const experiences = [
  { title: "In-House Chef", text: "Meals prepared at the villa. Arranged with the team in advance.", image: images.dining },
  { title: "Private BBQ", text: "Outdoor BBQ setup for your group.", image: images.garden },
  { title: "Airport Transfers", text: "Pick-up and drop-off from Bandaranaike International Airport (~30 min).", image: images.exterior },
];

export default function HomePage() {
  return (
    <>
      {/* HERO — FULL BLEED EDITORIAL */}
      <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0d0d0c] text-white pb-[84px] lg:pb-4">
        <Image src={images.hero} alt="Villa 123 by Shaura Villas in Dankotuwa" fill priority className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 z-[2] bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.12)_30%,rgba(0,0,0,0.55)_70%,rgba(0,0,0,0.88)_100%)]" />
        <div className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,rgba(0,0,0,0.48)_0%,rgba(0,0,0,0.05)_60%,rgba(0,0,0,0)_100%)]" />

        <div className="relative z-10 container-shell pt-[116px] flex items-center justify-between text-[11px] font-bold tracking-[0.22em] uppercase text-white/80">
          <span>Dankotuwa / Sri Lanka</span>
          <span className="hidden sm:block">By Shaura Villas</span>
        </div>

        <div className="relative z-10 container-shell pb-0">
          <div className="max-w-[1320px]">
            <p className="fade-up text-[11px] font-bold tracking-[0.24em] uppercase text-white/75 mb-4">Private Whole-Villa Stays</p>
            <h1 className="fade-up-d1 font-serif text-[clamp(5.5rem,17vw,17rem)] font-extrabold uppercase leading-[0.78] tracking-[-0.02em] text-white">
              VILLA 123
            </h1>
            <div className="fade-up-d2 mt-7 pt-6 border-t border-white/40 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <p className="font-serif text-[clamp(1.8rem,3.6vw,3.3rem)] font-bold uppercase leading-[0.95] text-white max-w-[720px]">
                Four bedrooms. One private pool. No one else.
              </p>
              <div className="flex flex-wrap gap-3 lg:pb-1">
                <Link href="/reservations" className="btn-invert !min-w-[205px]">Check Availability</Link>
                <Link href="/gallery" className="btn-outline-light !min-w-[165px]">View Gallery</Link>
              </div>
            </div>
            <div className="fade-up-d3 mt-10 grid grid-cols-2 md:grid-cols-4 border-t border-white/25">
              {[["04", "Bedrooms"], ["02", "Bathrooms"], ["08", "Max Guests"], ["30 MIN", "From Airport"]].map(([v, l]) => (
                <div key={l} className="py-5 pr-4 border-r border-white/20 last:border-r-0 md:pl-6 md:first:pl-0 md:[&:nth-child(2)]:pl-6">
                  <p className="font-serif text-[40px] md:text-[48px] font-bold uppercase leading-none">{v}</p>
                  <p className="mt-1 text-[10px] font-bold tracking-[0.2em] uppercase text-white/65">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 01 / BOOKING */}
      <section className="bg-white border-b border-[#0d0d0c] py-12 md:py-14">
        <div className="container-shell">
          <div className="section-index !mb-8">
            <span>01 / Check Dates</span>
            <span className="hidden sm:block">Whole-Villa Reservations Only</span>
          </div>
          <BookingPanel />
        </div>
      </section>

      {/* 02 / THE VILLA */}
      <section className="section-pad bg-[#f3f2ee]">
        <div className="container-shell">
          <div className="section-index">
            <span>02 / The Villa</span>
            <span className="hidden sm:block">Dankotuwa, North Western Province</span>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <h2 className="heading-section text-[clamp(3rem,7.2vw,7.2rem)]">
                The whole villa.<br />Not a room.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-2">
              <p className="body-lead">
                Villa 123 by Shaura Villas is a private four-bedroom villa in Dankotuwa — a pool, garden, kitchen, bar, and living spaces reserved entirely for your group.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/about" className="btn-outline">About the Villa</Link>
                <Link href="/facilities" className="btn-primary">See Facilities</Link>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-3 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <TiltTile src={images.living} alt="Living area at Villa 123" aspect="aspect-[16/10]" sizes="(max-width: 1024px) 100vw, 66vw" label="Living & Lounge" />
              <div className="flex justify-between pt-3 text-[10px] font-bold tracking-[0.18em] uppercase">
                <span>Fig. 01 / Living &amp; Lounge</span>
                <span>Villa 123</span>
              </div>
            </div>
            <div className="lg:col-span-4 lg:pt-14">
              <TiltTile src={images.detail} alt="Interior detail at Villa 123" aspect="aspect-[3/4]" sizes="(max-width: 1024px) 100vw, 33vw" label="Interior" />
              <div className="flex justify-between pt-3 text-[10px] font-bold tracking-[0.18em] uppercase">
                <span>Fig. 02 / Interior</span>
                <span>Villa 123</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 / SPECIFICATIONS — BLACK INVERT */}
      <section className="section-pad bg-[#0d0d0c] text-white">
        <div className="container-shell">
          <div className="section-index section-index-light">
            <span>03 / Specifications</span>
            <span className="hidden sm:block">At a Glance</span>
          </div>
          <div className="border-t border-white/30">
            {[
              ["Bedrooms", "04"],
              ["Bathrooms", "02"],
              ["Maximum Overnight Guests", "08"],
              ["Swimming Pool", "Private"],
              ["Check-in", site.property.checkIn],
              ["Check-out", site.property.checkOut],
              ["Airport", "~30 min to CMB"],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-12 items-baseline gap-4 py-5 md:py-6 border-b border-white/25">
                <p className="col-span-7 md:col-span-5 text-[11px] font-bold tracking-[0.2em] uppercase text-white/65">{label}</p>
                <p className="col-span-5 md:col-span-7 text-right font-serif text-[clamp(2rem,4.2vw,4rem)] font-bold uppercase leading-none">{value}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[12px] tracking-[0.1em] uppercase text-white/55">
            Whole-villa bookings only · No separate room reservations
          </p>
        </div>
      </section>

      {/* 04 / SPACES — ASYMMETRIC EDITORIAL GRID */}
      <section className="section-pad bg-[#f3f2ee]">
        <div className="container-shell">
          <div className="section-index">
            <span>04 / The Spaces</span>
            <Link href="/gallery" className="hover:underline">Full Gallery ↗</Link>
          </div>
          <div className="grid gap-x-3 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <TiltTile href="/gallery" src={images.pool} alt="Private swimming pool at Villa 123" aspect="aspect-[4/3]" sizes="(max-width: 1024px) 100vw, 58vw" label="01 / Pool" />
              <div className="flex justify-between pt-3 text-[10px] font-bold tracking-[0.18em] uppercase">
                <span>01 / Pool</span><span>View ↗</span>
              </div>
            </div>
            <div className="lg:col-span-5 lg:pt-16">
              <TiltTile href="/gallery" src={images.bedroom} alt="Bedroom at Villa 123" aspect="aspect-[4/5]" sizes="(max-width: 1024px) 100vw, 42vw" label="02 / Bedroom" />
              <div className="flex justify-between pt-3 text-[10px] font-bold tracking-[0.18em] uppercase">
                <span>02 / Bedroom</span><span>View ↗</span>
              </div>
            </div>
            {[
              { src: images.kitchen, label: "03 / Kitchen", alt: "Kitchen at Villa 123" },
              { src: images.bar, label: "04 / Bar & Games", alt: "Bar area at Villa 123" },
              { src: images.garden, label: "05 / Garden", alt: "Garden at Villa 123" },
            ].map((it) => (
              <div key={it.label} className="lg:col-span-4">
                <TiltTile href="/gallery" src={it.src} alt={it.alt} aspect="aspect-[4/5]" sizes="(max-width: 1024px) 50vw, 33vw" label={it.label} />
                <div className="flex justify-between pt-3 text-[10px] font-bold tracking-[0.18em] uppercase">
                  <span>{it.label}</span><span>View ↗</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04A / INTERACTIVE 3D PHOTO INSTALLATION */}
      <ThreeGallery />

      {/* 05 / FULL-BLEED POOL */}
      <section className="relative min-h-[78vh] flex items-end overflow-hidden bg-[#0d0d0c] text-white">
        <Image src={images.pool} alt="Private pool at Villa 123" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.25)_0%,rgba(0,0,0,0.15)_40%,rgba(0,0,0,0.82)_100%)]" />
        <div className="relative container-shell py-16 md:py-24">
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-white/75 mb-4">05 / Outdoor Living</p>
          <h2 className="font-serif text-[clamp(4rem,12vw,12rem)] font-extrabold uppercase leading-[0.82]">Private Pool</h2>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <p className="max-w-[560px] text-[16px] md:text-[18px] leading-[1.7] text-white/85">
              Yours alone — morning swims, afternoon sun, and evenings that stay unhurried.
            </p>
            <Link href="/gallery" className="btn-invert">See All Photos</Link>
          </div>
        </div>
      </section>

      {/* 06 / EXPERIENCES — INDEX LIST */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="section-index">
            <span>06 / On Request</span>
            <span className="hidden sm:block">Arranged by Shaura Villas</span>
          </div>
          <div className="border-t border-[#0d0d0c]">
            {experiences.map((ex, i) => (
              <Link key={ex.title} href="/experiences" className="group grid grid-cols-12 items-center gap-4 md:gap-8 py-7 md:py-9 border-b border-[#0d0d0c] transition-colors hover:bg-[#f3f2ee]">
                <p className="col-span-2 md:col-span-1 text-[11px] font-bold tracking-[0.2em]">0{i + 1}</p>
                <div className="col-span-4 md:col-span-3 relative aspect-[4/3] overflow-hidden bg-[#d8d7d2]">
                  <Image src={ex.image} alt={ex.title} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" sizes="25vw" />
                </div>
                <h3 className="col-span-6 md:col-span-4 font-serif text-[clamp(2rem,3.6vw,3.5rem)] font-bold uppercase leading-[0.95]">{ex.title}</h3>
                <p className="hidden md:block md:col-span-3 text-[14px] leading-[1.7] opacity-75">{ex.text}</p>
                <p className="col-span-12 md:col-span-1 text-right text-[20px] leading-none transition-transform duration-300 group-hover:translate-x-1">↗</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 07 / LOCATION */}
      <section className="section-pad bg-[#e8e7e2]">
        <div className="container-shell">
          <div className="section-index">
            <span>07 / Location</span>
            <span className="hidden sm:block">North Western Province</span>
          </div>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-[clamp(3.2rem,6.5vw,6.5rem)] font-extrabold uppercase leading-[0.88]">Dankotuwa</h2>
                <div className="mt-10 space-y-7 border-t border-[#0d0d0c] pt-8">
                  <div>
                    <p className="field-label">Address</p>
                    <p className="text-[17px] font-medium">{site.contact.address}</p>
                  </div>
                  <div>
                    <p className="field-label">Airport</p>
                    <p className="text-[17px] font-medium">~30 minutes from Bandaranaike International Airport (CMB)</p>
                  </div>
                  <div>
                    <p className="field-label">Phone / WhatsApp</p>
                    <a href={`tel:${site.contact.phoneTel}`} className="text-[22px] font-bold tracking-[-0.01em] underline underline-offset-4">{site.contact.phone}</a>
                  </div>
                </div>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={site.contact.mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Get Directions ↗</a>
                <a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">WhatsApp ↗</a>
              </div>
            </div>
            <div className="lg:col-span-6 min-h-[440px] border border-[#0d0d0c] bg-[#d8d7d2] overflow-hidden">
              <iframe title="Villa 123 location map" src={site.contact.mapEmbedUrl} className="w-full h-full min-h-[440px] grayscale" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>

      {/* 08 / FAQ + DIRECT CONTACT */}
      <section className="section-pad bg-[#f3f2ee]">
        <div className="container-shell">
          <div className="section-index">
            <span>08 / Good to Know</span>
            <span className="hidden sm:block">Questions &amp; Answers</span>
          </div>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="bg-[#0d0d0c] text-white p-8 md:p-10">
                <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-white/60">Direct Reservations</p>
                <h3 className="mt-5 font-serif text-[clamp(2.4rem,4vw,3.8rem)] font-extrabold uppercase leading-[0.92]">Skip the middleman.</h3>
                <p className="mt-5 text-[15px] leading-[1.8] text-white/80">
                  Every request is reviewed by the Shaura Villas team directly. No automated approvals, no hidden booking fees.
                </p>
                <p className="mt-8 text-[10px] font-bold tracking-[0.2em] uppercase text-white/55">Phone / WhatsApp</p>
                <a href={`tel:${site.contact.phoneTel}`} className="mt-2 block font-serif text-[38px] font-bold uppercase leading-none hover:underline">{site.contact.phone}</a>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/reservations" className="btn-invert !py-3.5">Book Now</Link>
                  <a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-light !py-3.5">WhatsApp ↗</a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="divide-y divide-[#0d0d0c] border-y border-[#0d0d0c]">
                {faqs.map((faq) => (
                  <details key={faq.q} className="group py-6">
                    <summary className="flex items-start justify-between gap-6 cursor-pointer list-none font-serif text-[clamp(1.4rem,2.2vw,2rem)] font-bold uppercase leading-[1.05]">
                      <span>{faq.q}</span>
                      <span className="text-[26px] leading-none shrink-0 transition-transform duration-200 group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-4 pr-10 text-[15px] leading-[1.8] text-[#3a3a37] max-w-[640px]">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#0d0d0c] text-white py-24 md:py-32">
        <div className="container-shell">
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-white/60 mb-5">Your Dates / Your Villa</p>
          <h2 className="font-serif text-[clamp(4rem,11vw,11rem)] font-extrabold uppercase leading-[0.82]">Book Villa 123</h2>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/reservations" className="btn-invert !min-w-[240px]">Request a Reservation ↗</Link>
            <Link href="/contact" className="btn-outline-light">Contact the Team</Link>
          </div>
        </div>
      </section>

      {/* Mobile sticky bar */}
      <div className="mobile-book-bar">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="font-serif text-[24px] font-extrabold uppercase leading-none">Villa 123</p>
            <p className="text-[9px] font-bold tracking-[0.18em] uppercase text-white/60 mt-1">Dankotuwa · Whole Villa</p>
          </div>
          <Link href="/reservations" className="btn-invert !py-3 !px-5">Book Now</Link>
        </div>
      </div>
    </>
  );
}
