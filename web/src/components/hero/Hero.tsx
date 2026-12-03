"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react";
import { scrollToId } from "../SmoothScroll";

const NetworkScene = dynamic(() => import("./NetworkScene"), {
  ssr: false,
  loading: () => null,
});

const facts = [
  { k: "5 km", v: "Precision radius around the hospital" },
  { k: "1 ping", v: "Instead of a hundred forwards" },
  { k: "0", v: "Donor numbers ever exposed" },
  { k: "₹0", v: "Free for donors & patients, always" },
];

const trust = ["Free for donors", "Hospital-verified blood groups", "Numbers stay private"];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  // The canvas is client-only (ssr: false), so reading matchMedia at init is safe.
  const [still] = useState(prefersReducedMotion);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ delay: 0.1 });
        tl.from("[data-hero-line]", { yPercent: 110, duration: 1.3, stagger: 0.1 })
          .from("[data-hero-fade]", { opacity: 0, y: 22, stagger: 0.08 }, 0.35)
          .from("[data-hero-stage]", { opacity: 0, y: 40, scale: 0.97, duration: 1.6 }, 0.2)
          .from("[data-hero-fact]", { opacity: 0, y: 16, stagger: 0.06 }, 0.8);

        gsap.to("[data-hero-stage]", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section id="top" ref={root} className="relative isolate overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      {/* atmosphere */}
      <div className="bg-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" aria-hidden />
      <div className="blush-glow absolute -right-40 -top-40 -z-10 h-[52rem] w-[52rem]" aria-hidden />

      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          {/* copy */}
          <div>
            <h1 className="font-display text-[clamp(2.75rem,8.5vw,5.25rem)] font-bold leading-[0.95] tracking-[-0.05em] text-ink lg:text-[clamp(2.75rem,5.9vw,5.25rem)]">
              <span className="block overflow-hidden pb-[0.05em]">
                <span data-hero-line className="block">Blood, within</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <span data-hero-line className="text-gradient-red block">five kilometres.</span>
              </span>
            </h1>

            <p data-hero-fade className="mt-6 max-w-[32rem] text-[1.0625rem] leading-relaxed text-slate-600 md:text-lg">
              RaktaGrid connects hospitals to verified, willing student donors nearby. When blood is
              needed, one precise ping reaches the right people in minutes. No more forwarded
              messages to strangers.
            </p>

            <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#join" className="btn-primary" onClick={jump("join")}>
                Become a donor <Arrow />
              </a>
              <a href="#hospitals" className="btn-secondary" onClick={jump("hospitals")}>
                I represent a hospital
              </a>
            </div>

            <ul data-hero-fade className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-slate-500">
              {trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <TickCircle /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* live map card */}
          <div ref={stage} data-hero-stage className="relative">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-[2rem] border border-silver bg-gradient-to-b from-white to-mist shadow-[0_40px_80px_-40px_rgba(15,23,42,0.35)] sm:aspect-square">
              <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(circle_at_center,black_30%,transparent_75%)]" aria-hidden />
              <div className="absolute inset-0">
                <NetworkScene still={still} paused={paused} />
              </div>

              {/* header chip */}
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-silver bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-600 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live broadcast preview
              </div>

              {/* legend */}
              <div className="absolute bottom-4 left-4 hidden items-center gap-4 rounded-full border border-silver bg-white/90 px-4 py-2 text-xs text-slate-500 backdrop-blur sm:flex">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blood" /> Matched donor</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-slate-400" /> Other donors</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-ink" /> Hospital</span>
              </div>
            </div>

          </div>
        </div>

        {/* facts */}
        <dl className="mt-20 grid grid-cols-2 overflow-hidden rounded-3xl border border-silver bg-white md:mt-24 md:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.k}
              data-hero-fact
              className={`p-6 md:p-7 ${i % 2 === 1 ? "border-l border-silver" : ""} ${i >= 2 ? "border-t border-silver md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
            >
              <dt className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">{f.k}</dt>
              <dd className="mt-1.5 text-sm leading-snug text-slate-500">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function TickCircle() {
  return (
    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blush text-blood-ink">
      <CheckIcon weight="bold" className="h-3 w-3" aria-hidden />
    </span>
  );
}

export function Arrow({ className = "h-[1.1em] w-[1.1em]" }: { className?: string }) {
  return <ArrowRightIcon weight="bold" className={className} aria-hidden />;
}
