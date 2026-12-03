import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, Container, Kicker } from "@/components/ui/primitives";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export default function PageHero({
  kicker,
  title,
  lede,
  crumbs,
  path,
  actions,
  image,
  imageAlt = "",
  children,
}: {
  kicker?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  crumbs: { label: string; href?: string }[];
  /** This page's path, used for the breadcrumb structured data. */
  path?: string;
  actions?: ReactNode;
  image?: string | StaticImageData;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="hero-bg relative isolate overflow-hidden text-white">
      <JsonLd data={breadcrumbJsonLd(crumbs, path)} />
      <div className="dot-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <Container className={image ? "grid items-center gap-10 py-14 lg:grid-cols-12 lg:py-20" : "py-14 lg:py-20"}>
        <div className={image ? "lg:col-span-7" : "max-w-4xl"}>
          <Breadcrumbs items={crumbs} />
          {kicker ? <Kicker dark className="mt-8">{kicker}</Kicker> : null}
          <h1 className="mt-4 text-[clamp(2.3rem,5vw,3.75rem)] text-white">{title}</h1>
          {lede ? <div className="mt-6 max-w-2xl text-xl leading-relaxed text-white/85">{lede}</div> : null}
          {actions ? <div className="mt-9 flex flex-wrap gap-4">{actions}</div> : null}
          {children}
        </div>
        {image ? (
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl lg:col-span-5 lg:block">
            <Image src={image} alt={imageAlt} fill priority quality={70} sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover object-[50%_25%]" />
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" aria-hidden />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
