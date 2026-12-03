import Link from "next/link";
import { FirstAidKitIcon } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "./Logo";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-silver bg-mist pt-20">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-slate-600">
              A precise, private network of verified student blood donors for the hospitals of
              Secunderabad and Hyderabad.
            </p>
            <Link href="/#join" className="btn-primary mt-7 !h-12 !text-[1.0625rem]">
              Join the waitlist
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-12 text-[0.9375rem] sm:gap-20">
            <div>
              <p className="text-sm font-semibold text-ink">Platform</p>
              <ul className="mt-4 space-y-3 text-slate-600">
                <li><Link href="/#how" className="transition-colors hover:text-blood-ink">How it works</Link></li>
                <li><Link href="/#donors" className="transition-colors hover:text-blood-ink">For donors</Link></li>
                <li><Link href="/#hospitals" className="transition-colors hover:text-blood-ink">For hospitals</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Company</p>
              <ul className="mt-4 space-y-3 text-slate-600">
                <li><Link href="/#join" className="transition-colors hover:text-blood-ink">Waitlist</Link></li>
                <li><Link href="/privacy" className="transition-colors hover:text-blood-ink">Privacy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex items-start gap-3 rounded-2xl border border-blood/20 bg-white px-5 py-4 text-sm text-slate-600">
          <FirstAidKitIcon weight="duotone" className="mt-0.5 h-5 w-5 shrink-0 text-blood-ink" aria-hidden />
          <p>
            <strong className="font-semibold text-ink">In a medical emergency,</strong> contact your nearest
            hospital or call{" "}
            <a href="tel:108" className="font-semibold text-blood-ink underline underline-offset-2">108</a>.
            RaktaGrid is not a blood bank and is not yet live.
          </p>
        </div>

        <p
          aria-hidden
          className="pointer-events-none mt-14 select-none whitespace-nowrap text-center font-display text-[clamp(4rem,18.5vw,16.5rem)] font-bold leading-[0.82] tracking-[-0.065em]"
        >
          <span className="text-ink">Rakta</span>
          <span className="text-gradient-red">Grid</span>
        </p>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-silver py-7 text-[0.8125rem] text-slate-500 sm:flex-row">
          <p>© 2026 RaktaGrid. Made in Secunderabad.</p>
        </div>
      </div>
    </footer>
  );
}
