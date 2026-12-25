"use client";

import dynamic from "next/dynamic";

// Client-only WebGL scene: no Three.js in the server bundle or SSR HTML.
export const ThreeGallery = dynamic(() => import("./three-gallery").then((m) => m.ThreeGallery), { ssr: false });
