import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { StatusLookup } from "@/components/status-lookup";
import { images } from "@/lib/images";

export const metadata: Metadata = { title: "Reservation Status", description: "Check the status of your Villa 123 reservation request." };

export default function ReservationStatusPage() {
  return (
    <>
      <PageHero eyebrow="Reservation status" title="Check your request." description="Enter your reservation tracking reference to see the latest status." image={images.living} imageAlt="Villa interior" />
      <section className="section-pad">
        <div className="container-shell max-w-[860px]">
          <Suspense fallback={<div className="text-[15px] text-[#62625d]">Loading...</div>}>
            <StatusLookup />
          </Suspense>
        </div>
      </section>
    </>
  );
}
