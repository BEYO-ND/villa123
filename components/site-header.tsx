"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const nav = [
  { href: "/about", label: "The Villa" },
  { href: "/accommodation", label: "Rooms" },
  { href: "/facilities", label: "Facilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/experiences", label: "Experiences" },
  { href: "/location", label: "Location" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const transparent = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${transparent ? "bg-transparent text-white border-b border-white/25" : "bg-white text-[#0d0d0c] border-b border-[#0d0d0c]"}`}>
      <div className="container-shell">
        <div className="flex items-center justify-between gap-6 h-[76px]">
          <Link href="/" className="flex items-baseline gap-3 leading-none" aria-label={`${site.name} home`}>
            <span className="font-serif text-[38px] font-extrabold tracking-[-0.01em] uppercase leading-none">Villa 123</span>
            <span className="hidden sm:inline text-[9px] font-bold tracking-[0.24em] uppercase opacity-70">By Shaura Villas</span>
          </Link>

          <nav className="hidden xl:flex items-center gap-8" aria-label="Primary navigation">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}
                className={`text-[11px] font-bold tracking-[0.16em] uppercase transition-opacity ${pathname === item.href ? "opacity-100 underline underline-offset-[6px]" : "opacity-70 hover:opacity-100"}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden xl:flex items-center gap-7">
            <a href={`tel:${site.contact.phoneTel}`} className="text-[11px] font-bold tracking-[0.12em] uppercase opacity-80 hover:opacity-100">
              {site.contact.phone}
            </a>
            <Link href="/reservations" className={`btn-primary !py-3 !px-6 ${transparent ? "btn-invert" : ""}`}>
              Book Now
            </Link>
          </div>

          <button type="button" className="xl:hidden inline-flex items-center justify-center w-11 h-11 -mr-2" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)}>
            <span className="sr-only">Menu</span>
            <div className="w-6 flex flex-col gap-[6px]">
              <span className={`block h-[2px] bg-current transition-transform duration-200 ${open ? "translate-y-[8px] rotate-45" : ""}`} />
              <span className={`block h-[2px] bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`block h-[2px] bg-current transition-transform duration-200 ${open ? "-translate-y-[8px] -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`xl:hidden overflow-hidden transition-all duration-200 bg-white border-t border-[#0d0d0c] ${open ? "max-h-[620px]" : "max-h-0 border-transparent"}`}>
        <nav className="container-shell py-5 flex flex-col" aria-label="Mobile navigation">
          {[...nav, { href: "/contact", label: "Contact" }, { href: "/policies", label: "Policies" }].map((item) => (
            <Link key={item.href} href={item.href} className={`py-3.5 font-serif text-[28px] font-bold uppercase leading-none border-b border-[rgba(13,13,12,0.18)] ${pathname === item.href ? "text-[#0d0d0c]" : "text-[#62625d]"}`}>
              {item.label}
            </Link>
          ))}
          <Link href="/reservations" className="btn-primary mt-6 w-full">Book Your Stay</Link>
        </nav>
      </div>
    </header>
  );
}
