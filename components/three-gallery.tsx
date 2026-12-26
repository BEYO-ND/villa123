"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as THREE from "three";
import { carouselItems } from "@/lib/images";

const AUTO_ADVANCE_MS = 5500;
const STEP_SENSITIVITY = 0.0055;

/**
 * Well-behaved 3D photo carousel built from verified Villa 123 photography.
 * Discrete frame snapping, level frames, touch-safe horizontal drag,
 * hover/keyboard/manual control, and idle-only auto-advance.
 */
export function ThreeGallery() {
  const hostRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<{ step: (dir: number) => void } | null>(null);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);
  // Frame count adapts to viewport: 10 on wide screens, 7 on tablets, 5 on phones.
  const [frameCount, setFrameCount] = useState(10);
  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setFrameCount(10);
      else if (window.innerWidth >= 768) setFrameCount(7);
      else setFrameCount(5);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const items = useMemo(() => carouselItems.slice(0, frameCount), [frameCount]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: false, antialias: true, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x0d0d0c, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.touchAction = "pan-y";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0d0d0c);
    scene.fog = new THREE.Fog(0x0d0d0c, 9, 20);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 0.15, 4.3);
    camera.lookAt(0, 0, -1.1);

    const N = items.length;
    const stepAngle = (Math.PI * 2) / N;
    const radius = 5.6;
    const cardW = 2.35;
    const cardH = 2.9;

    const wall = new THREE.Group();
    wall.position.set(0, 0, -1.1 - radius);
    scene.add(wall);

    const disposables: Array<{ dispose: () => void }> = [];
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1b1b19, roughness: 0.5, metalness: 0.3 });
    const edgeMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 });
    const frameGeo = new THREE.BoxGeometry(cardW + 0.12, cardH + 0.12, 0.08);
    const frameEdgeGeo = new THREE.EdgesGeometry(frameGeo);
    disposables.push(frameMat, edgeMat, frameGeo, frameEdgeGeo);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    items.forEach((item, i) => {
      const a = i * stepAngle;
      const holder = new THREE.Group();
      holder.position.set(Math.sin(a) * radius, 0, Math.cos(a) * radius);
      holder.rotation.y = a;

      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.add(new THREE.LineSegments(frameEdgeGeo, edgeMat));
      holder.add(frame);

      // Unlit material keeps the real photography faithful to its original colour.
      const photoMat = new THREE.MeshBasicMaterial({
        color: 0x262624,
        transparent: true,
        opacity: 1,
        toneMapped: false,
      });
      // Start at frame size; resize to the image's natural aspect once loaded.
      const photoGeo = new THREE.PlaneGeometry(cardW, cardH);
      disposables.push(photoMat, photoGeo);
      const photo = new THREE.Mesh(photoGeo, photoMat);
      photo.position.z = 0.046;
      holder.add(photo);

      loader.load(
        item.src,
        (texture) => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

          const img = texture.image as { width?: number; height?: number } | undefined;
          const w = img?.width || 0;
          const h = img?.height || 0;
          if (w > 0 && h > 0) {
            // Contain-fit: preserve the photo's real aspect ratio inside the frame.
            const imgAspect = w / h;
            const cardAspect = cardW / cardH;
            let pw = cardW;
            let ph = cardH;
            if (imgAspect > cardAspect) {
              ph = cardW / imgAspect; // wider photo: fit width, letterbox
            } else {
              pw = cardH * imgAspect; // taller photo: fit height, pillarbox
            }
            photo.geometry.dispose();
            const fittedGeo = new THREE.PlaneGeometry(pw, ph);
            photo.geometry = fittedGeo;
            disposables.push(fittedGeo);
          }

          photoMat.map = texture;
          photoMat.color.setHex(0xffffff);
          photoMat.needsUpdate = true;
          disposables.push(texture);
        },
        undefined,
        () => {
          /* neutral panel remains if a photo fails */
        }
      );
      wall.add(holder);
    });

    const grid = new THREE.GridHelper(30, 30, 0xffffff, 0xffffff);
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((m) => { m.transparent = true; m.opacity = 0.1; });
    grid.position.y = -1.85;
    scene.add(grid);
    disposables.push(grid.geometry, ...gridMats);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x101010, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(2.5, 5, 6);
    scene.add(key);

    let angle = 0;
    let targetAngle = 0;
    let shownIndex = 0;
    let dragging = false;
    let dragDecided = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartAngle = 0;
    let hovering = false;
    let visible = true;
    let autoAnchor = performance.now();

    function indexFor(a: number) {
      return ((Math.round(-a / stepAngle) % N) + N) % N;
    }
    function syncIndex(a: number) {
      const idx = indexFor(a);
      if (idx !== shownIndex) {
        shownIndex = idx;
        setActive(idx);
      }
    }
    function step(dir: number) {
      targetAngle = Math.round(targetAngle / stepAngle) * stepAngle - dir * stepAngle;
      autoAnchor = performance.now();
      syncIndex(targetAngle);
    }
    apiRef.current = { step };

    function resize() {
      if (!host) return;
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      const narrow = w < 640;
      camera.aspect = w / h;
      camera.fov = narrow ? 56 : 42;
      camera.position.z = narrow ? 5.1 : 4.3;
      camera.updateProjectionMatrix();
      const scale = narrow ? 0.82 : 1;
      wall.scale.setScalar(scale);
      wall.position.z = -1.1 - radius * scale;
    }

    function onPointerDown(e: PointerEvent) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      dragDecided = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragStartAngle = targetAngle;
    }
    function onPointerMove(e: PointerEvent) {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (!dragDecided) {
        // Let vertical touch scrolling pass through; only claim clearly horizontal drags.
        if (Math.abs(dx) < 10 || Math.abs(dx) <= Math.abs(dy) * 1.2) return;
        dragDecided = true;
        try { host?.setPointerCapture?.(e.pointerId); } catch { /* ignore */ }
      }
      targetAngle = dragStartAngle + dx * STEP_SENSITIVITY;
      autoAnchor = performance.now();
      syncIndex(targetAngle);
    }
    function onPointerUp(e: PointerEvent) {
      if (!dragging) return;
      dragging = false;
      if (dragDecided) {
        targetAngle = Math.round(targetAngle / stepAngle) * stepAngle;
        syncIndex(targetAngle);
        try { host?.releasePointerCapture?.(e.pointerId); } catch { /* ignore */ }
      }
      dragDecided = false;
      autoAnchor = performance.now();
    }
    function onEnter() { hovering = true; }
    function onLeave() { hovering = false; autoAnchor = performance.now(); }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) autoAnchor = performance.now();
      visible = entry.isIntersecting;
    }, { threshold: 0.15 });
    observer.observe(host);
    window.addEventListener("resize", resize);
    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerup", onPointerUp);
    host.addEventListener("pointercancel", onPointerUp);
    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("pointerleave", onLeave);
    resize();

    let raf = 0;
    let lastNow = performance.now();
    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      if (!visible || document.hidden) return;

      // Discrete idle auto-advance: always lands exactly on a centred frame.
      const canAuto = !reducedMotion && !dragging && !hovering;
      if (canAuto && now - autoAnchor >= AUTO_ADVANCE_MS) step(1);

      const alpha = 1 - Math.exp(-10 * dt);
      angle += (targetAngle - angle) * alpha;
      if (Math.abs(targetAngle - angle) < 0.0008) angle = targetAngle;
      wall.rotation.y = angle;
      renderer.render(scene, camera);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      apiRef.current = null;
      observer.disconnect();
      window.removeEventListener("resize", resize);
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerup", onPointerUp);
      host.removeEventListener("pointercancel", onPointerUp);
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointerleave", onLeave);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [items]);

  if (failed) {
    return (
      <div className="bg-[#0d0d0c] text-white py-14">
        <div className="container-shell grid grid-cols-2 md:grid-cols-4 gap-3">
          {items.map((item) => (
            <div key={item.src} className="relative aspect-[4/5] bg-[#1c1c1a]">
              <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const current = items[active];

  return (
    <div className="bg-[#0d0d0c] text-white border-y border-white/20">
      <div className="container-shell py-10 md:py-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-white/60">04A / Spatial Study · 3D</p>
          <h2 className="mt-4 font-serif text-[clamp(2.6rem,6vw,5.6rem)] font-extrabold uppercase leading-[0.9]">
            The Villa, In Space.
          </h2>
        </div>
        <p className="max-w-[380px] text-[14px] leading-[1.7] text-white/65">
          Drag to turn the wall of Villa 123 photographs, or step through one frame at a time.
        </p>
      </div>

      <div
        ref={hostRef}
        tabIndex={0}
        role="group"
        aria-label="3D Villa 123 photo carousel. Use left and right arrow keys or drag to browse."
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); apiRef.current?.step(-1); }
          if (e.key === "ArrowRight") { e.preventDefault(); apiRef.current?.step(1); }
        }}
        className="relative h-[460px] md:h-[620px] w-full overflow-hidden cursor-grab active:cursor-grabbing select-none outline-none focus-visible:ring-1 focus-visible:ring-white"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0d0d0c] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d0d0c] to-transparent z-10" />
      </div>

      <div className="container-shell pb-10 md:pb-14">
        <div className="border-t border-white/30 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="min-w-0" aria-live="polite">
            <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-white/50">
              Frame {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} · {current.category}
            </p>
            <p className="mt-2 font-serif text-[clamp(1.5rem,3vw,2.4rem)] font-bold uppercase leading-none truncate">{current.alt}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => apiRef.current?.step(-1)}
              aria-label="Previous photograph"
              className="w-12 h-12 border border-white/40 text-[22px] hover:bg-white hover:text-[#0d0d0c] transition-colors"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => apiRef.current?.step(1)}
              aria-label="Next photograph"
              className="w-12 h-12 border border-white/40 text-[22px] hover:bg-white hover:text-[#0d0d0c] transition-colors"
            >
              ›
            </button>
            <Link href="/gallery" className="ml-3 text-[11px] font-bold tracking-[0.2em] uppercase text-white/80 hover:text-white underline underline-offset-4">
              Full Gallery ↗
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
