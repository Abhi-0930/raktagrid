"use client";

import { useRef } from "react";
import { ArrowBendUpRightIcon, CheckCircleIcon, XCircleIcon } from "@phosphor-icons/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";

const statement =
  "When someone needs blood today, families forward the same desperate message to hundreds of strangers and wait. Hospital staff work the phones, one number at a time. The donors who could help are often only minutes away. They just never hear about it.";

const before = [
  "Forwards keep circulating long after the need is met",
  "Blood groups are self-reported and often wrong",
  "Donor numbers spread across dozens of groups",
  "Staff lose hours calling lists by hand",
];

const after = [
  "One broadcast, only to matching donors within 5 km",
  "Blue Tick: blood group locked after a hospital cross-match",
  "Masked calls and in-app chat. Numbers stay private",
  "Live acceptances on a single dashboard",
];

export default function Problem() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-word]",
          { color: "#cbd5e1" },
          {
            color: "#0b0d12",
            ease: "none",
            stagger: 0.04,
            scrollTrigger: { trigger: "[data-statement]", start: "top 80%", end: "bottom 50%", scrub: 0.6 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-x-clip bg-white py-24 md:py-36" aria-labelledby="problem-title">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <p className="eyebrow h-fit lg:sticky lg:top-32" data-reveal>
            <span id="problem-title">The problem</span>
          </p>
          <p
            data-statement
            className="font-display text-[clamp(1.75rem,3.4vw,3.1rem)] font-semibold leading-[1.14] tracking-[-0.035em] text-ink"
          >
            {statement.split(" ").map((w, i) => (
              <span key={i} data-word className="inline-block">
                {w}&nbsp;
              </span>
            ))}
          </p>
        </div>

        <div className="mt-20 grid gap-5 md:mt-28 md:grid-cols-2">
          {/* today */}
          <div data-reveal className="rounded-[1.75rem] border border-dashed border-slate-300 bg-mist p-7 md:p-10">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-slate-500">Today</h3>
              <span className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-500">
                Forward and hope
              </span>
            </div>

            <div className="mt-8 max-w-sm rounded-2xl rounded-tl-md border border-silver bg-white p-4 text-[0.9375rem] leading-snug text-slate-600 shadow-sm">
              <p className="mb-1.5 flex items-center gap-1 text-[0.6875rem] italic text-slate-400">
                <ArrowBendUpRightIcon weight="bold" className="h-3 w-3" aria-hidden />
                Forwarded many times
              </p>
              <p>
                URGENT!! B+ blood needed at a hospital in Secunderabad. Please share in all groups and
                call the number below 🙏
              </p>
              <p className="mt-2 text-right text-[0.6875rem] text-slate-400">3 days ago</p>
            </div>

            <ul className="mt-9 space-y-3.5">
              {before.map((b) => (
                <li key={b} className="flex gap-3 text-slate-500">
                  <Cross />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* with raktagrid */}
          <div data-reveal className="card relative overflow-hidden rounded-[1.75rem] p-7 md:p-10">
            <div className="relative flex items-center justify-between">
              <h3 className="text-xl font-semibold text-ink">With RaktaGrid</h3>
              <span className="rounded-full bg-blush px-3 py-1 text-xs font-semibold text-blood-ink">
                Precise · Private · Verified
              </span>
            </div>

            <div className="relative mt-8 flex max-w-sm items-center gap-4 rounded-2xl border border-silver bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,.05)]">
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush">
                <span className="animate-ping-soft absolute inset-0 rounded-full border border-blood/50" />
                <span className="h-2.5 w-2.5 rounded-full bg-blood" />
              </span>
              <div className="min-w-0">
                <p className="font-display font-bold text-ink">B+ needed · 2.1 km away</p>
                <p className="truncate text-sm text-slate-500">Partner hospital, Secunderabad · Tap to respond</p>
              </div>
            </div>

            <ul className="relative mt-9 space-y-3.5">
              {after.map((a) => (
                <li key={a} className="flex gap-3 font-medium text-ink">
                  <Check />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Check({ className = "mt-0.5 h-5 w-5 shrink-0 text-blood" }: { className?: string }) {
  return <CheckCircleIcon weight="fill" className={className} aria-hidden />;
}

function Cross() {
  return <XCircleIcon weight="fill" className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" aria-hidden />;
}
