import Link from "next/link";
import { site } from "@/lib/site";

const explore = [
  { href: "/about", label: "The Villa" },
  { href: "/accommodation", label: "Accommodation" },
  { href: "/facilities", label: "Facilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/experiences", label: "Experiences" },
  { href: "/location", label: "Location" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#0d0d0c] text-white">
      <div className="container-shell pt-20 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-12 border-b border-white/25">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-white/60 mb-4">Direct Reservations · Dankotuwa, Sri Lanka</p>
            <p className="font-serif text-[clamp(4rem,13vw,13rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.02em]">VILLA 123</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {site.social.instagram && <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="px-5 py-3 border border-white/40 text-[11px] font-bold tracking-[0.18em] uppercase hover:bg-white hover:text-[#0d0d0c] transition-colors">Instagram ↗</a>}
            {site.social.facebook && <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="px-5 py-3 border border-white/40 text-[11px] font-bold tracking-[0.18em] uppercase hover:bg-white hover:text-[#0d0d0c] transition-colors">Facebook ↗</a>}
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 xl:grid-cols-12 py-14 border-b border-white/25">
          <div className="xl:col-span-4">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/60 mb-5">About</p>
            <p className="text-[15px] leading-[1.8] text-white/80 max-w-[340px]">
              Villa 123 by Shaura Villas — a private four-bedroom villa with a pool in Dankotuwa. Whole-villa stays for up to eight guests.
            </p>
          </div>
          <div className="xl:col-span-2">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/60 mb-5">Explore</p>
            <ul className="space-y-3">
              {explore.map((l) => <li key={l.href}><Link href={l.href} className="text-[13px] font-semibold tracking-[0.06em] uppercase text-white/80 hover:text-white">{l.label}</Link></li>)}
            </ul>
          </div>
          <div className="xl:col-span-2">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/60 mb-5">Plan</p>
            <ul className="space-y-3">
              {[["/reservations","Reservations"],["/reservations/status","Check Status"],["/contact","Contact"],["/policies","Policies"]].map(([href,label]) => (
                <li key={href}><Link href={href} className="text-[13px] font-semibold tracking-[0.06em] uppercase text-white/80 hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="xl:col-span-4">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/60 mb-5">Contact</p>
            <div className="space-y-4 text-[14px]">
              <div><p className="text-[10px] font-bold tracking-[0.18em] uppercase text-white/45 mb-1">Phone / WhatsApp</p><a href={`tel:${site.contact.phoneTel}`} className="text-[17px] font-semibold hover:underline">{site.contact.phone}</a></div>
              <div><p className="text-[10px] font-bold tracking-[0.18em] uppercase text-white/45 mb-1">Address</p><p className="text-white/80 leading-[1.7]">{site.contact.address}</p></div>
              <div><p className="text-[10px] font-bold tracking-[0.18em] uppercase text-white/45 mb-1">Email</p><p className="text-white/80">{site.contact.email === "TBD" ? "Available on request" : site.contact.email}</p></div>
            </div>
            <a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-invert mt-7 !py-3 !px-5">WhatsApp ↗</a>
          </div>
        </div>

        <div className="pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[12px] tracking-[0.08em] uppercase text-white/50">
          <p>&copy; {new Date().getFullYear()} {site.name}</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/policies" className="hover:text-white">Policies</Link>
            <Link href="/policies#privacy" className="hover:text-white">Privacy</Link>
            <Link href="/policies#terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
