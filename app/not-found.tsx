import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center pt-24">
      <div className="container-shell text-center max-w-[640px] py-20">
        <p className="eyebrow justify-center">Page not found</p>
        <h1 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] text-[#0d0d0c] mt-5">This page isn’t here.</h1>
        <p className="mt-5 text-[17px] leading-[1.9] text-[#3a3a37]">The page you’re looking for may have moved, or the link may be incorrect.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">Go Home</Link>
          <Link href="/contact" className="btn-outline">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
