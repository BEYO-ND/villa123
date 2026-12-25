"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

type Props = {
  src: string;
  alt: string;
  label?: string;
  href?: string;
  sizes?: string;
  aspect?: string;
  className?: string;
  intensity?: number;
};

/** Editorial photograph with pointer-driven CSS 3D perspective depth. */
export function TiltTile({
  src,
  alt,
  label,
  href,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  aspect = "aspect-[4/5]",
  className = "",
  intensity = 1,
}: Props) {
  const stageRef = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = stageRef.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-py * intensity * 2).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(px * intensity * 2).toFixed(2)}deg`);
  }

  function onLeave() {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  const content = (
    <div ref={stageRef} className={`tilt-stage ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className={`tilt-body relative w-full ${aspect} overflow-hidden bg-[#d8d7d2]`}>
        <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} />
        {label && (
          <span className="tilt-badge absolute bottom-4 left-4 bg-[#0d0d0c] text-[#f3f2ee] px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  );

  return href ? <Link href={href} className="block group">{content}</Link> : content;
}
