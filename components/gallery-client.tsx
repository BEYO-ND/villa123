"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, useCallback } from "react";
import { galleryItems, type GalleryItem } from "@/lib/images";

const categories = ["All", "Bedrooms", "Living", "Pool & Outdoors", "Dining", "Details"] as const;
type Category = (typeof categories)[number];

export function GalleryClient() {
  const [active, setActive] = useState<Category>("All");
  const [index, setIndex] = useState<number | null>(null);

  const items = useMemo(() => (active === "All" ? galleryItems : galleryItems.filter((i) => i.category === active)), [active]);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => setIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length)), [items.length]);
  const next = useCallback(() => setIndex((i) => (i === null ? null : (i + 1) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [index, close, prev, next]);

  // reset index when filter changes
  useEffect(() => { setIndex(null); }, [active]);

  return (
    <div>
      <div className="flex flex-wrap gap-2 md:gap-3">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={`px-4 py-2 text-[13px] tracking-[0.04em] border transition-colors ${
              active === c ? "bg-[#0d0d0c] text-[#f3f2ee] border-[#0d0d0c]" : "bg-transparent text-[#0d0d0c] border-[rgba(13,13,12,0.2)] hover:border-[#0d0d0c] hover:text-[#0d0d0c]"
            }`}
            aria-pressed={active === c}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, i) => (
          <div key={`${item.src}-${i}`} className="tilt-stage" onPointerMove={(e) => {
            if (e.pointerType === "touch") return;
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--rx", `${(-((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(2)}deg`);
            e.currentTarget.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(2)}deg`);
          }} onPointerLeave={(e) => {
            e.currentTarget.style.setProperty("--rx", "0deg");
            e.currentTarget.style.setProperty("--ry", "0deg");
          }}>
            <button
              type="button"
              className="tilt-body group relative w-full aspect-[4/5] overflow-hidden bg-[#d8d7d2] text-left"
              onClick={() => setIndex(i)}
              aria-label={`Open image: ${item.alt}`}
            >
              <Image src={item.src} alt={item.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(20,24,20,0.35)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute bottom-4 left-4 text-[11px] tracking-[0.14em] uppercase text-[#f3ede4] opacity-0 group-hover:opacity-100 transition-opacity duration-300">{item.category}</span>
            </button>
          </div>
        ))}
      </div>

      {index !== null && items[index] && (
        <div className="fixed inset-0 z-[80] bg-[rgba(24,24,22,0.92)] flex items-center justify-center p-4 md:p-8" role="dialog" aria-modal="true" aria-label="Image viewer">
          <button type="button" className="absolute top-4 right-4 md:top-6 md:right-6 w-11 h-11 text-[#f3f2ee] border border-[rgba(248,244,238,0.3)] hover:bg-[rgba(248,244,238,0.08)]" onClick={close} aria-label="Close">×</button>
          <button type="button" className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 text-[#f3f2ee] border border-[rgba(248,244,238,0.3)] hover:bg-[rgba(248,244,238,0.08)]" onClick={prev} aria-label="Previous image">‹</button>
          <button type="button" className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 text-[#f3f2ee] border border-[rgba(248,244,238,0.3)] hover:bg-[rgba(248,244,238,0.08)]" onClick={next} aria-label="Next image">›</button>
          <div className="relative w-full max-w-[1200px] h-[78vh]">
            <Image src={items[index].src} alt={items[index].alt} fill className="object-contain" sizes="100vw" priority />
          </div>
          <div className="absolute bottom-4 md:bottom-6 left-0 right-0 text-center px-6">
            <p className="text-[13px] text-[#d8d1c6]">{items[index].alt}</p>
            <p className="text-[12px] text-[#8a8a84] mt-1">{index + 1} / {items.length}</p>
          </div>
        </div>
      )}
    </div>
  );
}
