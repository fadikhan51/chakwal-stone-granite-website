import Image from "next/image";
import Link from "next/link";
import { ContactLink, MaterialIcon } from "@/components/ui";
import type { HomeContent } from "@/lib/content";

type HeroSectionProps = {
  content: HomeContent["hero"];
};

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section className="relative flex h-[100dvh] min-h-[600px] items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <Image
          src={content.image.mobile.src}
          alt={content.image.mobile.alt}
          fill
          priority
          className="object-cover object-center brightness-75 md:hidden"
          sizes="100vw"
        />
        <Image
          src={content.image.desktop.src}
          alt={content.image.desktop.alt}
          fill
          priority
          className="hidden object-cover object-center brightness-75 md:block"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-container-max px-margin-mobile text-center text-white md:px-margin-desktop">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mx-auto mb-6 max-w-4xl text-on-secondary">
          {content.title}
        </h1>
        <p className="font-body-lg text-body-lg mx-auto mb-10 max-w-2xl text-on-secondary/90">
          {content.description}
        </p>
        <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-6">
          <Link
            href={content.primaryCta.href}
            className="font-label-md w-full rounded-lg bg-tertiary px-8 py-4 text-center text-white transition-all hover:bg-tertiary-fixed-dim sm:w-auto"
          >
            {content.primaryCta.label}
          </Link>
          <ContactLink
            href={content.secondaryCta.href}
            className="font-label-md w-full rounded-lg border border-white bg-transparent px-8 py-4 text-center text-white transition-all hover:bg-white/10 sm:w-auto"
          >
            {content.secondaryCta.label}
          </ContactLink>
        </div>
      </div>
    </section>
  );
}

type IntroSectionProps = {
  content: HomeContent["intro"];
};

export function IntroSection({ content }: IntroSectionProps) {
  return (
    <section className="bg-surface py-section-padding" id={content.id}>
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-6">
              {content.title}
            </h2>
            {content.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 32)}
                className={`font-body-lg text-body-lg text-on-surface-variant ${
                  index < content.paragraphs.length - 1 ? "mb-6" : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="relative h-[500px] overflow-hidden rounded-xl shadow-lg">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              className="h-full w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

type ProductShowcaseSectionProps = {
  content: HomeContent["collection"];
};

export function ProductShowcaseSection({ content }: ProductShowcaseSectionProps) {
  return (
    <section
      className="stone-texture bg-surface-container-low py-section-padding"
      id={content.id}
    >
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
        <div className="mb-16 text-center">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
            {content.title}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mx-auto max-w-2xl">
            {content.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {content.items.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-xl border border-outline-variant/30 bg-surface-container-lowest shadow-sm transition-all hover:shadow-md"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                  {item.title}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="font-label-md text-tertiary transition-colors hover:text-on-tertiary-container"
                >
                  {item.linkLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type FeaturedStoneSectionProps = {
  content: HomeContent["featured"];
};

export function FeaturedStoneSection({ content }: FeaturedStoneSectionProps) {
  return (
    <section className="bg-surface py-section-padding">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col items-center overflow-hidden rounded-2xl bg-primary-container md:flex-row">
          <div className="w-full p-12 md:w-1/2 lg:p-20">
            <span className="font-label-md mb-6 inline-block rounded-full bg-tertiary/10 px-3 py-1 text-tertiary">
              {content.badge}
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-primary-container mb-6">
              {content.title}
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
              {content.description}
            </p>
            <ul className="mb-8 space-y-4">
              {content.features.map((feature) => (
                <li key={feature} className="flex items-start">
                  <MaterialIcon name="check_circle" className="mr-3 text-tertiary" />
                  <span className="font-body-md text-on-surface-variant">{feature}</span>
                </li>
              ))}
            </ul>
            <ContactLink
              href={content.cta.href}
              className="font-label-md inline-block rounded-lg bg-tertiary px-8 py-4 text-white transition-all hover:bg-tertiary-fixed-dim"
            >
              {content.cta.label}
            </ContactLink>
          </div>
          <div className="relative h-[400px] w-full md:h-[600px] md:w-1/2">
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              className="h-full w-full object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

type WhyChooseUsSectionProps = {
  content: HomeContent["whyChooseUs"];
};

export function WhyChooseUsSection({ content }: WhyChooseUsSectionProps) {
  return (
    <section className="bg-surface py-section-padding">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
        <div className="mb-16 text-center">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
            {content.title}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mx-auto max-w-2xl">
            {content.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {content.items.map((item) => (
            <div key={item.id} className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-tertiary-container text-tertiary">
                <MaterialIcon name={item.icon} className="text-3xl" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">
                {item.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
