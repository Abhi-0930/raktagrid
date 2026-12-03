"use client";

import { useRef } from "react";
import { BroadcastIcon, MapPinAreaIcon, SealCheckIcon, ShieldCheckIcon } from "@phosphor-icons/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { scrollToId } from "../SmoothScroll";
import { Arrow } from "../hero/Hero";
import { BlueTick } from "./PhoneScreens";

const features = [
  {
    Icon: BroadcastIcon,
    title: "One-click broadcast",
    body: "Choose blood group, units, urgency and radius. Only matching donors nearby are notified.",
  },
  {
    Icon: SealCheckIcon,
    title: "Blue Tick verification",
    body: "See at a glance who is medically verified and who is self-reported, before anyone travels.",
  },
  {
    Icon: ShieldCheckIcon,
    title: "Privacy shield",
    body: "Masked calls and in-app chat. Personal numbers never change hands unless both sides agree.",
  },
  {
    Icon: MapPinAreaIcon,
    title: "Live response tracking",
    body: "Acceptances and ETAs update in real time, with cab dispatch for donors on the Pro plan.",
  },
];

const responses = [
  { id: "D-2041", group: "O−", km: "1.2", verified: true, status: "Accepted", eta: "12 min" },
  { id: "D-1187", group: "O−", km: "2.8", verified: true, status: "Accepted", eta: "19 min" },
  { id: "D-3302", group: "O−", km: "3.5", verified: false, status: "Viewing", eta: "—" },
];

/* deterministic scatter of donors on the mini map */
const dots = Array.from({ length: 46 }, (_, i) => {
  const a = i * 2.399963; // golden angle
  const r = Math.sqrt((i + 0.5) / 46) * 44;
  return {
    x: +(50 + Math.cos(a) * r * 1.05).toFixed(2),
    y: +(50 + Math.sin(a) * r).toFixed(2),
    match: i % 5 === 0,
    unverified: i % 11 === 3,
  };
});

export default function Hospitals() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-dash]",
          { rotateX: 16, y: 80, scale: 0.95 },
          {
            rotateX: 0,
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-dash-wrap]", start: "top 95%", end: "top 25%", scrub: 0.6 },
          },
        );
        gsap.from("[data-match-dot]", {
          scale: 0,
          opacity: 0,
          stagger: 0.05,
          duration: 0.6,
          ease: "back.out(3)",
          scrollTrigger: { trigger: "[data-dash-wrap]", start: "top 45%" },
        });
        gsap.from("[data-response]", {
          x: 30,
          opacity: 0,
          stagger: 0.15,
          duration: 0.9,
          scrollTrigger: { trigger: "[data-dash-wrap]", start: "top 40%" },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const requestPilot = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("rg:join-tab", { detail: "hospital" }));
    scrollToId("join");
  };

  return (
    <section id="hospitals" ref={root} className="relative overflow-x-clip bg-mist py-24 md:py-36" aria-labelledby="hospitals-title">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow" data-reveal>For hospitals &amp; blood banks</p>
            <h2
              id="hospitals-title"
              data-reveal
              className="mt-5 text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[1] tracking-[-0.045em] text-ink"
            >
              The fastest call your blood bank will ever make.
            </h2>
          </div>
          <div data-reveal className="lg:pb-2">
            <p className="text-slate-600 md:text-lg md:leading-relaxed">
              Replace hours on the phone with a single broadcast to verified donors nearby. Our pilot
              partner gets the full dashboard free for 90 days.
            </p>
            <a href="#join" onClick={requestPilot} className="btn-primary mt-7">
              Request a pilot <Arrow />
            </a>
          </div>
        </div>

        {/* Dashboard preview */}
        <div data-dash-wrap className="relative mt-16 [perspective:1600px] md:mt-20">
          <div className="blush-glow pointer-events-none absolute left-1/2 top-1/4 h-[40rem] w-[64rem] -translate-x-1/2" aria-hidden />
          <div
            data-dash
            className="relative origin-top overflow-hidden rounded-[1.75rem] border border-silver bg-white shadow-[0_60px_120px_-50px_rgba(15,23,42,0.4)] [transform-style:preserve-3d]"
            role="img"
            aria-label="Preview of the RaktaGrid hospital dashboard: a map of verified donors within 5 km, a broadcast composer and live donor responses."
          >
            {/* window bar */}
            <div className="flex items-center gap-2 border-b border-silver bg-mist/70 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="mx-auto hidden rounded-lg border border-silver bg-white px-4 py-1 text-xs text-slate-400 sm:block">
                dashboard.raktagrid.in / broadcast
              </span>
            </div>

            <div className="grid md:grid-cols-[13rem_1fr]">
              {/* sidebar */}
              <aside className="hidden border-r border-silver p-4 md:block">
                <p className="px-2 font-display text-sm font-bold text-ink">Partner Hospital</p>
                <p className="px-2 text-xs text-slate-400">Secunderabad</p>
                <ul className="mt-5 space-y-1 text-sm">
                  {["Broadcast", "Donor map", "Requests", "Inventory", "Analytics"].map((x, i) => (
                    <li
                      key={x}
                      className={`rounded-lg px-2.5 py-2 ${i === 0 ? "bg-blush font-semibold text-blood-ink" : "text-slate-500"}`}
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              </aside>

              <div className="grid gap-3 p-3 md:grid-cols-[1.4fr_1fr] md:p-4">
                {/* map */}
                <div className="relative min-h-[18rem] overflow-hidden rounded-2xl border border-silver bg-mist md:min-h-[25rem]">
                  <div className="bg-grid absolute inset-0 opacity-70" />
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                    <path d="M0 62 C 20 58, 35 70, 55 52 S 85 30, 100 34" stroke="#cbd5e1" strokeWidth="0.9" fill="none" />
                    <path d="M30 0 C 34 30, 40 55, 38 100" stroke="#cbd5e1" strokeWidth="0.7" fill="none" />
                    <path d="M0 28 C 30 32, 60 26, 100 72" stroke="#dbe2ea" strokeWidth="0.6" fill="none" />
                  </svg>
                  <div className="absolute left-1/2 top-1/2 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-blood/50 bg-blood/[0.06]">
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-blood/30 bg-white px-2 text-[0.6875rem] font-semibold text-blood-ink">
                      5 km
                    </span>
                  </div>
                  <div className="animate-ping-soft absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-blood/50" />
                  {dots.map((d, i) => (
                    <span
                      key={i}
                      data-match-dot={d.match ? "" : undefined}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${
                        d.match
                          ? "h-3 w-3 border-2 border-white bg-blood shadow-[0_2px_8px_rgba(230,57,70,.6)]"
                          : d.unverified
                            ? "h-2 w-2 bg-amber-400"
                            : "h-2 w-2 bg-slate-300"
                      }`}
                      style={{ left: `${d.x}%`, top: `${d.y}%` }}
                    />
                  ))}
                  <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-ink text-xs font-bold text-white shadow-lg">
                    H
                  </span>
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-3 rounded-xl border border-silver bg-white/95 px-3 py-2 text-[0.6875rem] text-slate-500">
                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blood" /> Matching</span>
                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-slate-300" /> Other groups</span>
                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-400" /> Unverified</span>
                  </div>
                </div>

                {/* composer + responses */}
                <div className="flex flex-col gap-3">
                  <div className="rounded-2xl border border-silver p-4">
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-slate-400">New broadcast</p>
                    <div className="mt-3 grid grid-cols-4 gap-1.5">
                      {["A+", "B+", "O+", "O−"].map((g) => (
                        <span
                          key={g}
                          className={`rounded-lg py-2 text-center text-sm font-bold ${
                            g === "O−" ? "bg-blood text-white" : "border border-silver text-slate-500"
                          }`}
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-1.5 text-sm">
                      <span className="flex justify-between rounded-lg border border-silver px-3 py-2 text-slate-500">
                        Units <b className="text-ink">2</b>
                      </span>
                      <span className="flex justify-between rounded-lg border border-silver px-3 py-2 text-slate-500">
                        Radius <b className="text-ink">5 km</b>
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-mist p-1 text-center text-sm">
                      <span className="rounded-md py-1.5 text-slate-500">Silent</span>
                      <span className="rounded-md bg-white py-1.5 font-semibold text-blood-ink shadow-sm">Red alert</span>
                    </div>
                    <div className="mt-3 flex h-11 items-center justify-center rounded-xl bg-ink text-sm font-semibold text-white">
                      Broadcast to 10 matching donors
                    </div>
                  </div>

                  <div className="flex-1 rounded-2xl border border-silver p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-slate-400">Responses</p>
                      <span className="flex items-center gap-1.5 text-[0.6875rem] font-semibold text-emerald-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1.5">
                      {responses.map((r) => (
                        <li key={r.id} data-response className="flex items-center gap-3 rounded-xl bg-mist px-3 py-2.5 text-sm">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blush text-xs font-bold text-blood-ink">
                            {r.group}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="flex items-center gap-1.5 font-semibold text-ink">
                              {r.id}
                              {r.verified ? (
                                <BlueTick className="h-3.5 w-3.5" />
                              ) : (
                                <span className="rounded bg-amber-50 px-1 text-[0.625rem] font-medium text-amber-700">self-reported</span>
                              )}
                            </p>
                            <p className="text-xs text-slate-500">{r.km} km away</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-xs font-semibold ${r.status === "Accepted" ? "text-emerald-600" : "text-slate-400"}`}>
                              {r.status}
                            </p>
                            <p className="text-xs text-slate-500">ETA {r.eta}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ Icon, ...f }) => (
            <div key={f.title} data-reveal className="card rounded-[1.5rem] p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush text-blood-ink">
                <Icon weight="duotone" className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-[-0.02em] text-ink">{f.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate-600">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
