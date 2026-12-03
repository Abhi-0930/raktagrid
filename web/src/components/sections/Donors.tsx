"use client";

import Image from "next/image";
import {
  GraduationCapIcon,
  HandHeartIcon,
  HeartbeatIcon,
  LightningIcon,
  ShareNetworkIcon,
} from "@phosphor-icons/react";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { photos } from "@/lib/photos";

function Tile({
  className = "",
  icon,
  title,
  body,
  tag,
}: {
  className?: string;
  icon: ReactNode;
  title: string;
  body: string;
  tag?: string;
}) {
  return (
    <div
      data-reveal="scale"
      className={`card relative flex flex-col overflow-hidden rounded-[1.75rem] p-6 md:p-7 ${className}`}
    >
      <div className="relative flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush text-blood-ink">
          {icon}
        </span>
        {tag && (
          <span className="rounded-full border border-silver bg-white px-2.5 py-1 text-[0.6875rem] font-medium text-slate-500">{tag}</span>
        )}
      </div>
      <h3 className="relative mt-auto pt-10 text-xl font-bold tracking-[-0.025em] text-ink md:text-[1.375rem]">{title}</h3>
      <p className="relative mt-2 text-[0.9375rem] leading-relaxed text-slate-600">{body}</p>
    </div>
  );
}

function Photo({
  src,
  alt,
  className = "",
  children,
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  children?: ReactNode;
  sizes: string;
}) {
  return (
    <div data-reveal="scale" className={`relative overflow-hidden rounded-[1.75rem] border border-silver ${className}`}>
      <div data-parallax className="absolute inset-[-12%_0]">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d12]/85 via-[#0b0d12]/15 to-transparent" />
      {children}
    </div>
  );
}

export default function Donors() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="donors" ref={root} className="relative overflow-x-clip bg-white py-24 md:py-36" aria-labelledby="donors-title">
      <div className="blush-glow pointer-events-none absolute -left-60 top-20 h-[44rem] w-[44rem]" aria-hidden />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow" data-reveal>For donors</p>
            <h2
              id="donors-title"
              data-reveal
              className="mt-5 max-w-2xl text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[1] tracking-[-0.045em] text-ink"
            >
              Give an hour. Get back more than you expect.
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-slate-600 md:text-lg md:leading-relaxed">
            Donating should fit around lectures and exams, not compete with them. Beyond the obvious,
            here’s what being on RaktaGrid gets you.
          </p>
        </div>

        <div className="mt-16 grid auto-rows-[minmax(15.5rem,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Photo
            src={photos.students.src}
            alt={photos.students.alt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="min-h-[22rem] md:col-span-2 lg:row-span-2"
          >
            <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-9">
              <p className="eyebrow !text-white/85">Made for NSS volunteers</p>
              <p className="mt-3 max-w-md font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.08] tracking-[-0.035em]">
                Healthy, willing students, already minutes from the hospitals that need them.
              </p>
            </div>
          </Photo>

          <Tile
            icon={<IconBook />}
            title="NSS hours, logged"
            body="We’re working with college NSS chapters so every donation counts toward your service hours."
            tag="Planned"
          />
          <Tile
            icon={<IconHeart />}
            title="Family priority"
            tag="At launch"
            body="Our Karma system means active donors get top priority if their own family ever needs blood."
          />
          <Tile
            className="lg:col-span-2"
            icon={<IconPulse />}
            title="A free health check-up"
            body="Haemoglobin and lipid reports with each visit, so you leave knowing more about your own health."
            tag="Planned with partner hospitals"
          />

          <Photo
            src={photos.donation.src}
            alt={photos.donation.alt}
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
            className="min-h-[15.5rem]"
          />
          <Tile
            icon={<IconBolt />}
            title="Skip the queue"
            body="Arrive through a ping and go straight in. No waiting in the lobby."
            tag="Planned"
          />
          <Tile
            className="md:col-span-2"
            icon={<IconShare />}
            title="See your impact"
            body="Get a note when your blood reaches a patient, made to share to your story in one tap."
          />
        </div>
      </div>
    </section>
  );
}

const ic = { weight: "duotone" as const, className: "h-6 w-6", "aria-hidden": true };
const IconBook = () => <GraduationCapIcon {...ic} />;
const IconHeart = () => <HandHeartIcon {...ic} />;
const IconPulse = () => <HeartbeatIcon {...ic} />;
const IconBolt = () => <LightningIcon {...ic} />;
const IconShare = () => <ShareNetworkIcon {...ic} />;
