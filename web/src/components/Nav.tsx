"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { scrollToId } from "./SmoothScroll";

const links = [
  { id: "how", label: "How it works" },
  { id: "donors", label: "For donors" },
  { id: "hospitals", label: "For hospitals" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (y > 480 && y > last + 4) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo ${
        hidden && !open ? "-translate-y-[120%]" : "translate-y-0"
      }`}
    >
      <div className="container-x pt-3 md:pt-4">
        <nav
          aria-label="Primary"
          className={`flex h-16 items-center justify-between rounded-full border bg-white/90 pl-5 pr-2 backdrop-blur-xl transition-shadow duration-500 ${
            scrolled || open
              ? "border-silver shadow-[0_12px_32px_-14px_rgba(15,23,42,0.22)]"
              : "border-silver/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
          }`}
        >
          <a href="#top" onClick={go("top")} aria-label="RaktaGrid home" className="shrink-0">
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className="rounded-full px-4 py-2 text-[0.9375rem] font-medium text-slate-600 transition-colors hover:bg-mist hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#join"
              onClick={go("join")}
              className="hidden h-12 items-center rounded-full bg-blood px-6 font-display text-[1.0625rem] font-bold text-white transition-colors hover:bg-[#d92f3d] sm:inline-flex"
            >
              Join the waitlist
            </a>

            {/* solid, high-contrast menu button */}
            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white shadow-[0_6px_16px_-6px_rgba(11,13,18,.5)] transition active:scale-95 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3.5 w-5" aria-hidden>
                <span
                  className={`absolute left-0 h-[2px] w-5 rounded-full bg-current transition-all duration-300 ease-out-expo ${
                    open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1/2 h-[2px] w-3.5 -translate-y-1/2 rounded-full bg-current transition-all duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[2px] w-5 rounded-full bg-current transition-all duration-300 ease-out-expo ${
                    open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        {/* mobile menu */}
        <div
          id="mobile-menu"
          className={`mt-2 overflow-hidden rounded-[1.75rem] border border-silver bg-white shadow-[0_24px_48px_-20px_rgba(15,23,42,0.3)] transition-all duration-500 ease-out-expo md:hidden ${
            open ? "max-h-[28rem] translate-y-0 opacity-100" : "pointer-events-none max-h-0 -translate-y-2 opacity-0"
          }`}
        >
          <ul className="p-2">
            {links.map((l, i) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className="flex items-center justify-between rounded-2xl px-4 py-4 font-display text-xl font-semibold text-ink active:bg-mist"
                >
                  {l.label}
                  <span className="font-sans text-sm font-medium text-slate-400">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="border-t border-silver p-3">
            <a href="#join" onClick={go("join")} className="btn-primary w-full">
              Join the waitlist
            </a>
          </div>
        </div>
      </div>

      {/* tap-outside scrim */}
      <button
        type="button"
        aria-hidden
        tabIndex={-1}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 -z-10 bg-ink/20 backdrop-blur-[2px] transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </header>
  );
}
