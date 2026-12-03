import type { ReactNode } from "react";

export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative aspect-[9/19] w-[17.5rem] rounded-[2.75rem] bg-gradient-to-b from-[#1c1f26] to-[#0b0d12] p-[0.5rem] shadow-[0_50px_100px_-40px_rgba(15,23,42,.55),0_30px_60px_-30px_rgba(230,57,70,.35),inset_0_1px_0_rgba(255,255,255,.18)] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2.3rem] bg-white">
        <div className="absolute left-1/2 top-2.5 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-[#0b0d12]" />
        <div className="relative z-10 flex items-center justify-between px-6 pt-3 text-[0.625rem] font-semibold">
          <span>9:41</span>
          <span className="h-2 w-3.5 rounded-[3px] border border-current opacity-70" />
        </div>
        {children}
      </div>
    </div>
  );
}

export function BlueTick({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden>
      <path
        fill="#2563EB"
        d="M10 1.5 12.2 3l2.7-.1.9 2.5 2.2 1.6-.8 2.6.8 2.6-2.2 1.6-.9 2.5-2.7-.1L10 18.5 7.8 17l-2.7.1-.9-2.5L2 13l.8-2.6L2 7.8l2.2-1.6.9-2.5 2.7.1Z"
      />
      <path d="m6.6 10.2 2.2 2.1 4.6-4.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ScreenJoin() {
  const groups = ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"];
  return (
    <div className="flex h-full flex-col px-5 pb-6 pt-7 text-ink">
      <div className="flex gap-1">
        <span className="h-1 flex-1 rounded-full bg-blood" />
        <span className="h-1 flex-1 rounded-full bg-slate-200" />
      </div>
      <p className="mt-5 font-display text-[1.375rem] font-bold leading-tight tracking-tight">What’s your blood group?</p>
      <p className="mt-1.5 text-[0.75rem] leading-snug text-slate-500">
        Not sure? That’s fine. Your first donation will confirm it.
      </p>
      <div className="mt-5 grid grid-cols-4 gap-2">
        {groups.map((g) => (
          <span
            key={g}
            className={`flex h-11 items-center justify-center rounded-xl text-sm font-bold ${
              g === "B+" ? "bg-blood text-white shadow-[0_8px_20px_-8px_rgba(230,57,70,.9)]" : "border border-silver bg-white text-slate-700"
            }`}
          >
            {g}
          </span>
        ))}
      </div>
      <span className="mt-2 flex h-11 items-center justify-center rounded-xl border border-dashed border-slate-300 text-[0.8125rem] text-slate-500">
        I don’t know
      </span>
      <div className="mt-auto space-y-2">
        <div className="flex h-11 items-center gap-2 rounded-xl border border-silver px-3 text-[0.8125rem] text-slate-700">
          <span className="text-slate-400">+91</span> 98••• ••210
          <span className="ml-auto rounded-md bg-emerald-50 px-1.5 py-0.5 text-[0.625rem] font-semibold text-emerald-600">OTP ✓</span>
        </div>
        <div className="flex h-11 items-center justify-center rounded-xl bg-ink text-sm font-semibold text-white">Continue</div>
      </div>
    </div>
  );
}

export function ScreenAlert() {
  return (
    <div className="absolute inset-0 flex flex-col bg-gradient-to-b from-[#ef4a57] via-blood to-blood-deep px-5 pb-6 pt-12 text-white">
      <div className="mx-auto flex w-full items-center gap-2.5 rounded-2xl bg-white/95 p-2.5 text-ink shadow-lg">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blood text-[0.625rem] font-bold text-white">RG</span>
        <div className="min-w-0 text-[0.6875rem] leading-tight">
          <p className="font-semibold">Red Alert · O− needed nearby</p>
          <p className="truncate text-slate-500">You’re a match. 2.4 km away</p>
        </div>
      </div>

      <div className="mt-9 flex flex-col items-center text-center">
        <span className="relative flex h-24 w-24 items-center justify-center">
          <span className="animate-ping-soft absolute inset-0 rounded-full border-2 border-white/70" />
          <span className="animate-ping-soft absolute inset-0 rounded-full border-2 border-white/70 [animation-delay:1.2s]" />
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white font-display text-2xl font-bold text-blood">
            O−
          </span>
        </span>
        <p className="mt-6 text-[0.625rem] font-bold uppercase tracking-[0.24em] text-white/80">Red alert</p>
        <p className="mt-1.5 font-display text-xl font-bold leading-tight">2 units needed within the hour</p>
        <p className="mt-2 text-[0.75rem] text-white/80">Partner hospital · Secunderabad</p>
      </div>

      <div className="mt-auto space-y-2">
        <div className="flex h-12 items-center justify-center rounded-xl bg-white text-sm font-bold text-blood">I can donate</div>
        <div className="flex h-11 items-center justify-center rounded-xl text-[0.8125rem] text-white/85">Not this time</div>
        <p className="text-center text-[0.625rem] text-white/70">Your number stays hidden from the requester</p>
      </div>
    </div>
  );
}

export function ScreenVerified() {
  return (
    <div className="flex h-full flex-col px-5 pb-6 pt-7 text-ink">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#f06470] to-blood font-display font-bold text-white">
          AR
        </span>
        <div>
          <p className="flex items-center gap-1.5 font-display font-bold">
            Aarav R. <BlueTick />
          </p>
          <p className="text-[0.6875rem] text-slate-500">Medically verified · O−</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 text-center">
        {[
          ["3", "Donations"],
          ["12h", "NSS hours"],
          ["On", "Priority"],
        ].map(([k, v]) => (
          <div key={v} className="rounded-xl border border-silver bg-mist px-1 py-3">
            <p className="font-display text-lg font-bold">{k}</p>
            <p className="text-[0.5625rem] font-medium uppercase tracking-wider text-slate-500">{v}</p>
          </div>
        ))}
      </div>

      <div className="relative mt-4 flex-1 overflow-hidden rounded-2xl bg-gradient-to-br from-[#f06470] via-blood to-blood-deep p-4 text-white">
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full border border-white/25" />
        <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full border border-white/30" />
        <p className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-white/80">Impact · Today</p>
        <p className="mt-2 font-display text-[1.375rem] font-bold leading-[1.1]">Your blood reached a patient in need.</p>
        <p className="absolute bottom-4 left-4 text-[0.6875rem] font-medium">Share to story →</p>
      </div>
    </div>
  );
}
