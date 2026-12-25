import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { ReservationFlow } from "@/components/reservation-flow";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Reservations", description: `Check availability and request a reservation at ${site.name} in Dankotuwa, Sri Lanka.` };

export default function ReservationsPage() {
  return (
    <>
      <PageHero eyebrow="Reservations" title="Request your stay." description="Check availability, review the estimated price, and send your reservation request. Our team will confirm availability and next steps." image={images.bedroom} imageAlt="Bedroom" />
      <section className="section-pad">
        <div className="container-shell">
          <Suspense fallback={<div className="text-[15px] text-[#62625d]">Loading reservation form...</div>}>
            <ReservationFlow />
          </Suspense>
        </div>
      </section>
    </>
  );
}
