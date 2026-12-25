import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: `Contact ${site.name} for reservations, availability questions, and special arrangements.` };

function Detail({ label, value, href }: { label: string; value: string; href?: string }) {
  const isTbd = !value || value === "TBD";
  return (
    <div className="py-5 border-b border-[rgba(13,13,12,0.1)]">
      <p className="field-label">{label}</p>
      {isTbd ? <p className="text-[16px] text-[#62625d]">{value || "TBD"}</p> : href ? <a href={href} className="text-[17px] text-[#0d0d0c] hover:text-[#0d0d0c] underline underline-offset-4 decoration-[rgba(13,13,12,0.25)]">{value}</a> : <p className="text-[17px] text-[#0d0d0c]">{value}</p>}
    </div>
  );
}

export default function ContactPage() {
  const wa = site.contact.whatsappUrl;
  return (
    <>
      <PageHero eyebrow="Contact" title="We’re here to help." description="Have a question about the villa, availability, or a special request? Send us a message and we’ll get back to you." image={images.garden} imageAlt="Villa garden" />
      <section className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Get in touch</p>
            <h2 className="heading-section mt-5 text-[clamp(2rem,4vw,3rem)]">Contact Villa 123.</h2>
            <p className="mt-6 text-[16px] leading-[1.9] text-[#3a3a37]">For reservation enquiries, special arrangements, or any questions about your stay, reach out using the details below.</p>
            <div className="mt-8 border-t border-[rgba(13,13,12,0.1)]">
              <Detail label="Management" value={site.contact.person} />
              <Detail label="Phone" value={site.contact.phone} href={site.contact.phoneTel || undefined} />
              <Detail label="Email" value={site.contact.email} href={site.contact.email && site.contact.email !== "TBD" ? `mailto:${site.contact.email}` : undefined} />
              <Detail label="WhatsApp" value={site.contact.whatsapp} href={wa || undefined} />
              <Detail label="Address" value={site.contact.address} />
            </div>
            <p className="mt-6 text-[13px] leading-[1.8] text-[#62625d]">Contact details marked TBD will be confirmed by management before launch.</p>
          </div>
          <div className="lg:col-span-7">
            <div className="bg-[#ffffff] border border-[rgba(13,13,12,0.1)] p-6 md:p-10">
              <h3 className="font-serif text-[32px] text-[#0d0d0c]">Send a message</h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#3a3a37]">Tell us about your plans and we’ll respond as soon as possible.</p>
              <div className="mt-8"><ContactForm /></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
