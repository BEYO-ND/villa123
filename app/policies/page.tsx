import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Policies & Terms", description: `Reservation policies, house rules, and terms for ${site.name}.` };

function PolicySection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-10 border-b border-[rgba(13,13,12,0.1)] last:border-b-0">
      <h2 className="font-serif text-[34px] text-[#0d0d0c]">{title}</h2>
      <div className="mt-5 space-y-4 text-[16px] leading-[1.9] text-[#3a3a37] max-w-[900px]">{children}</div>
    </section>
  );
}

export default function PoliciesPage() {
  return (
    <>
      <PageHero eyebrow="Policies" title="Policies & terms." description="Clear information to help you plan your stay with confidence. Final policies are confirmed by management at the time of booking." image={images.detail} imageAlt="Villa interior detail" />
      <section className="section-pad">
        <div className="container-shell max-w-[980px]">
          <div className="bg-[#ffffff] border border-[rgba(13,13,12,0.1)] p-6 md:p-10 mb-10">
            <p className="text-[15px] leading-[1.9] text-[#3a3a37]">
              The policies below are provided as general guidance for {site.name}. Specific terms, rates, deposits, and cancellation conditions may vary by reservation and will be confirmed by management in writing. If there is any difference, the written confirmation for your reservation applies.
            </p>
          </div>

          <PolicySection id="checkin" title="Check-in & check-out">
            <p><strong className="text-[#0d0d0c] font-medium">Check-in:</strong> {site.property.checkIn} (subject to confirmation).</p>
            <p><strong className="text-[#0d0d0c] font-medium">Check-out:</strong> {site.property.checkOut} (subject to confirmation).</p>
            <p>Early check-in or late check-out may be possible depending on availability. Please request in advance.</p>
          </PolicySection>

          <PolicySection id="reservations" title="Reservation requests">
            <p>Submitting a reservation request through the website does not automatically confirm your booking.</p>
            <p>All requests are reviewed by the management team. Availability, pricing, and booking details are confirmed before a reservation is finalized.</p>
            <p>You will receive a status update after review (confirmed, awaiting deposit, declined, or other applicable status).</p>
          </PolicySection>

          <PolicySection id="payment" title="Payment policy">
            <p>Accepted payment methods may include bank transfer, deposit payment, approved online payment, or payment on arrival (where permitted). Available options are confirmed by management for your reservation.</p>
            <p>If a deposit is required, the reservation may be held as awaiting deposit until the deposit is received within the stated time.</p>
            <p>Any online payment confirmation is based on verified server-side payment notification, not only a browser redirect.</p>
          </PolicySection>

          <PolicySection id="cancellation" title="Cancellation policy">
            <p>Cancellation terms depend on the rate/booking conditions confirmed for your stay. The applicable cancellation policy will be shared during the reservation process.</p>
            <p>Please contact management as early as possible if you need to change or cancel a reservation.</p>
          </PolicySection>

          <PolicySection id="house-rules" title="House rules">
            <p>Maximum occupancy: up to {site.property.maxGuests} overnight guests unless otherwise approved in writing.</p>
            <p>Guests are expected to respect the property, neighbours, and local community.</p>
            <p>Events, parties, pets, smoking areas, and special uses must be confirmed with management in advance.</p>
            <p>Guests are responsible for any damage caused during their stay, subject to assessment by management.</p>
          </PolicySection>

          <PolicySection id="privacy" title="Privacy policy">
            <p>We collect only the information needed to handle your enquiry or reservation request (such as name, contact details, dates, and guest count).</p>
            <p>Reservation and payment processing is handled through the Hospitality Plus system and authorised payment providers where applicable.</p>
            <p>We do not store raw card details on this website.</p>
            <p>For privacy requests, please contact the management team using the contact details on the Contact page.</p>
          </PolicySection>

          <PolicySection id="terms" title="Terms & conditions">
            <p>By submitting a reservation request, you confirm that the information provided is accurate and that you agree to the applicable reservation policies and house rules.</p>
            <p>The villa is offered subject to availability, management approval, and the confirmed booking terms.</p>
            <p>Management may refuse or cancel bookings where policies are not met or where required information is incomplete.</p>
            <p>These terms may be updated by management. The version confirmed with your reservation applies to that reservation.</p>
          </PolicySection>
        </div>
      </section>
    </>
  );
}
