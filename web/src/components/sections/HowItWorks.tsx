"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { PhoneFrame, ScreenAlert, ScreenJoin, ScreenVerified } from "./PhoneScreens";

const steps = [
  {
    n: "01",
    title: "Join in thirty seconds",
    body: "Add your name, college and blood group. Not sure of your group? Choose “I don’t know”, because a wrong guess is worse than none. At launch you sign in with an OTP. No passwords.",
    tag: "Free, forever",
    Screen: ScreenJoin,
  },
  {
    n: "02",
    title: "Get pinged only when it matters",
    body: "When a hospital within 5 km needs your blood group, you get either a silent nudge or a Red Alert, depending on urgency. Accept with one tap. Your number is never shown to the requester.",
    tag: "Matched by group + distance",
    Screen: ScreenAlert,
  },
  {
    n: "03",
    title: "Donate. Earn your Blue Tick.",
    body: "After your first donation, the hospital confirms your cross-match and your blood group is locked as medically verified. Hospitals can trust you, and you can see the difference you made.",
    tag: "Verified by the hospital",
    Screen: ScreenVerified,
  },
];

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const texts = gsap.utils.toArray<HTMLElement>("[data-step-text]");
        const screens = gsap.utils.toArray<HTMLElement>("[data-step-screen]");
        const dots = gsap.utils.toArray<HTMLElement>("[data-step-dot]");

        gsap.set(texts.slice(1), { opacity: 0, y: 40 });
        gsap.set(screens.slice(1), { opacity: 0, scale: 0.96, y: 30 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          scrollTrigger: {
            trigger: "[data-how-stage]",
            start: "top top",
            end: "+=240%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        tl.to("[data-how-progress]", { scaleY: 1, ease: "none", duration: 3 }, 0);
        tl.to("[data-how-progress-x]", { scaleX: 1, ease: "none", duration: 3 }, 0);
        tl.to("[data-phone]", { rotateY: -12, rotateX: 4, ease: "none", duration: 3 }, 0);

        for (let i = 1; i < steps.length; i++) {
          const at = i - 0.5;
          tl.to(texts[i - 1], { opacity: 0, y: -40, duration: 0.45 }, at)
            .to(texts[i], { opacity: 1, y: 0, duration: 0.45 }, at + 0.35)
            .to(screens[i - 1], { opacity: 0, scale: 0.96, y: -20, duration: 0.45 }, at)
            .to(screens[i], { opacity: 1, scale: 1, y: 0, duration: 0.45 }, at + 0.3)
            .to(dots[i], { backgroundColor: "#E63946", borderColor: "#E63946", color: "#ffffff", duration: 0.2 }, at + 0.3);
        }
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="how" ref={root} className="relative overflow-x-clip bg-mist" aria-labelledby="how-title">
      <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_40%)]" aria-hidden />
      <div className="container-x relative pt-24 md:pt-32">
        <p className="eyebrow" data-reveal>How it works</p>
        <h2
          id="how-title"
          data-reveal
          className="mt-5 max-w-3xl text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[1] tracking-[-0.045em] text-ink"
        >
          From sign-up to a saved life, in three steps.
        </h2>
      </div>

      {/* Pinned, scroll-driven (all screen sizes) */}
      <div data-how-stage className="how-pinned relative h-[100svh]">
        <div className="container-x flex h-full flex-col justify-center gap-4 pt-20 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:pt-0">
          <div className="flex items-center gap-12 lg:h-full">
            {/* vertical rail (desktop) */}
            <div className="relative hidden h-80 flex-col justify-between lg:flex">
              <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 rounded-full bg-slate-200" />
              <div
                data-how-progress
                className="absolute left-1/2 top-0 h-full w-[2px] origin-top -translate-x-1/2 scale-y-0 rounded-full bg-blood"
              />
              {steps.map((s, i) => (
                <span
                  key={s.n}
                  data-step-dot
                  className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 font-display text-xs font-bold ${
                    i === 0 ? "border-blood bg-blood text-white" : "border-slate-200 bg-white text-slate-400"
                  }`}
                >
                  {s.n}
                </span>
              ))}
            </div>

            <div className="w-full max-w-xl">
              {/* horizontal progress (mobile) */}
              <div className="relative mb-4 h-[3px] w-full overflow-hidden rounded-full bg-slate-200 lg:hidden">
                <div data-how-progress-x className="absolute inset-0 origin-left scale-x-0 rounded-full bg-blood" />
              </div>
              <div className="relative h-[15rem] w-full sm:h-[17rem] lg:h-80">
                {steps.map((s) => (
                  <div key={s.n} data-step-text className="absolute inset-0 flex flex-col justify-start lg:justify-center">
                    <p className="font-display text-sm font-semibold text-slate-400">
                      Step <span className="text-blood-ink">{s.n}</span> of 03
                    </p>
                    <h3 className="mt-2 text-[1.75rem] font-bold leading-[1.05] tracking-[-0.04em] text-ink sm:text-4xl lg:mt-4 lg:text-[clamp(2rem,3.4vw,3.25rem)]">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-slate-600 lg:mt-5 lg:text-lg">{s.body}</p>
                    <span className="mt-7 hidden w-fit items-center gap-2 rounded-full border border-silver bg-white px-3.5 py-1.5 text-sm font-medium text-slate-600 shadow-sm sm:inline-flex">
                      <span className="h-1.5 w-1.5 rounded-full bg-blood" /> {s.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative flex justify-center [perspective:1400px] lg:items-center lg:pr-6">
            <div className="absolute hidden h-[30rem] w-[30rem] rounded-full border border-slate-200 lg:block" aria-hidden />
            <div className="absolute hidden h-[40rem] w-[40rem] rounded-full border border-slate-200/70 lg:block" aria-hidden />
            {/* the phone is scaled down on small screens; the box keeps its scaled height */}
            <div className="h-[23rem] sm:h-[28rem] lg:h-auto">
              <div className="origin-top scale-[0.62] sm:scale-75 lg:scale-100">
                <div data-phone className="relative [transform-style:preserve-3d]">
                  <PhoneFrame>
                    {steps.map(({ n, Screen }) => (
                      <div key={n} data-step-screen className="absolute inset-0 bg-white pt-8">
                        <Screen />
                      </div>
                    ))}
                  </PhoneFrame>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / reduced motion: stacked */}
      <div className="how-list container-x relative hidden pb-24 pt-14">
        <ol className="space-y-20">
          {steps.map(({ n, title, body, tag, Screen }) => (
            <li key={n} className="grid gap-10 md:grid-cols-2 md:items-center">
              <div data-reveal>
                <p className="font-display text-sm font-semibold text-slate-400">
                  Step <span className="text-blood-ink">{n}</span> of 03
                </p>
                <h3 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.035em] text-ink">{title}</h3>
                <p className="mt-4 leading-relaxed text-slate-600">{body}</p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-silver bg-white px-3 py-1.5 text-sm font-medium text-slate-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-blood" /> {tag}
                </span>
              </div>
              <div data-reveal="scale" className="relative flex justify-center">
                <div className="blush-glow pointer-events-none absolute h-96 w-96" aria-hidden />
                <PhoneFrame className="relative">
                  <div className="absolute inset-0 bg-white pt-8">
                    <Screen />
                  </div>
                </PhoneFrame>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
