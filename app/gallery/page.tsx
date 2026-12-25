import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { GalleryClient } from "@/components/gallery-client";
import { ThreeGallery } from "@/components/three-sections";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Gallery", description: `Photo gallery of ${site.name} in Dankotuwa, Sri Lanka.` };

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="See the villa for yourself." description="Real photographs of the spaces, details, and atmosphere of Villa 123 by Shaura Villas." image={images.pool} imageAlt="Private swimming pool at Villa 123" />
      <ThreeGallery />
      <section className="section-pad">
        <div className="container-shell">
          <GalleryClient />
          <p className="mt-10 text-[14px] text-[#62625d]">Photographs sourced from the public Villa 123 by Shaura Villas listing. Official management photography can replace these at any time.</p>
        </div>
      </section>
    </>
  );
}
