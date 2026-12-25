// Property images for Villa 123 by Shaura Villas (Dankotuwa, Sri Lanka).
// Primary gallery images sourced from the public Airbnb listing for Villa 123 By Shaura Villas.
// Replace/add official management-provided photos anytime.
const ab = (id: string, w = 1200) =>
  `https://a0.muscache.com/im/pictures/${id}?im_w=${w}`;

export const images = {
  // Real Villa 123 photos (Airbnb listing)
  hero: ab("hosting/Hosting-1464270197255693995/original/d8deee86-e1c2-487c-b331-374fc1d1be78.jpeg", 1200),
  exterior: ab("hosting/Hosting-1464270197255693995/original/d8deee86-e1c2-487c-b331-374fc1d1be78.jpeg", 1200),
  pool: ab("hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDI3MDE5NzI1NTY5Mzk5NQ==/original/6fd28e5c-48cf-4693-a630-806a49701201.jpeg", 1200),
  living: ab("hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDI3MDE5NzI1NTY5Mzk5NQ==/original/1f40c6f6-0ad0-4af5-98a2-9d3091abb0ec.jpeg", 1200),
  bedroom: ab("hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDI3MDE5NzI1NTY5Mzk5NQ==/original/165060ed-9409-49e4-8093-37460ea7de78.jpeg", 1200),
  bedroom2: ab("hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDI3MDE5NzI1NTY5Mzk5NQ==/original/3b08313d-9bea-4f88-a598-8ddb344f27c6.jpeg", 1200),
  bedroom3: ab("hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDI3MDE5NzI1NTY5Mzk5NQ==/original/30004ae7-703f-4fba-9d77-688a4495409c.jpeg", 1200),
  bathroom: ab("hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDI3MDE5NzI1NTY5Mzk5NQ==/original/8de3b6fc-ff90-41f8-a74a-f13cd3d7283c.jpeg", 1200),
  dining: ab("hosting/Hosting-1464270197255693995/original/f4a60827-611a-4dd0-9fd5-925f2ad11364.jpeg", 1200),
  kitchen: ab("hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDI3MDE5NzI1NTY5Mzk5NQ==/original/c8b1f533-e3dd-4b7c-a353-c845b67515c2.jpeg", 1200),
  garden: ab("hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDI3MDE5NzI1NTY5Mzk5NQ==/original/c232f2a6-e1ee-4bfb-9f42-cfde8f471038.jpeg", 1200),
  bar: ab("hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDI3MDE5NzI1NTY5Mzk5NQ==/original/7259fad7-be51-41fe-9b41-196e173f2e8a.jpeg", 1200),
  detail: ab("hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDI3MDE5NzI1NTY5Mzk5NQ==/original/8de3b6fc-ff90-41f8-a74a-f13cd3d7283c.jpeg", 1200),
  extra: ab("hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ2NDI3MDE5NzI1NTY5Mzk5NQ==/original/f3cd6bca-6146-4e38-aee5-45b00bc9c5b5.jpeg", 1200),
  // alternate real Villa 123 photo for secondary heroes
  heroAlt: ab("hosting/Hosting-1464270197255693995/original/f4a60827-611a-4dd0-9fd5-925f2ad11364.jpeg", 1200),
};

export type GalleryItem = { src: string; alt: string; category: "Bedrooms" | "Living" | "Pool & Outdoors" | "Dining" | "Details"; };

export const galleryItems: GalleryItem[] = [
  { src: images.hero, alt: "Villa 123 exterior and pool", category: "Pool & Outdoors" },
  { src: images.pool, alt: "Private swimming pool at Villa 123", category: "Pool & Outdoors" },
  { src: images.garden, alt: "Garden and outdoor area at Villa 123", category: "Pool & Outdoors" },
  { src: images.living, alt: "Living area at Villa 123", category: "Living" },
  { src: images.bar, alt: "Bar and entertainment area at Villa 123", category: "Living" },
  { src: images.detail, alt: "Interior detail at Villa 123", category: "Details" },
  { src: images.extra, alt: "Villa 123 interior", category: "Details" },
  { src: images.bedroom, alt: "Bedroom at Villa 123", category: "Bedrooms" },
  { src: images.bedroom2, alt: "Bedroom at Villa 123", category: "Bedrooms" },
  { src: images.bedroom3, alt: "Bedroom at Villa 123", category: "Bedrooms" },
  { src: images.dining, alt: "Dining area at Villa 123", category: "Dining" },
  { src: images.kitchen, alt: "Kitchen at Villa 123", category: "Dining" },
];

// Full set used by the 3D carousel, which selects a responsive subset per viewport.
export const carouselItems: GalleryItem[] = galleryItems;
