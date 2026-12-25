import Image from "next/image";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
};

export function PageHero({ eyebrow, title, description, image, imageAlt }: Props) {
  return (
    <section className="relative pt-36 pb-14 md:pt-44 md:pb-20 min-h-[56vh] flex items-end overflow-hidden bg-[#0d0d0c]">
      <Image src={image} alt={imageAlt} fill priority className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.20)_35%,rgba(0,0,0,0.78)_100%)]" />
      <div className="relative container-shell">
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1 className="font-serif text-[clamp(3.2rem,8.5vw,8rem)] font-extrabold uppercase leading-[0.88] text-white mt-5 max-w-[1100px]">{title}</h1>
        {description && <p className="mt-7 max-w-[640px] text-[16px] md:text-[18px] leading-[1.7] text-white/85">{description}</p>}
      </div>
    </section>
  );
}
