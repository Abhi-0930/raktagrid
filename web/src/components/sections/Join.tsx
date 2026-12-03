"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { CheckIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { useReveal } from "@/lib/useReveal";
import { photos } from "@/lib/photos";
import {
  BLOOD_GROUP_OPTIONS,
  donorSchema,
  fieldErrors,
  hospitalSchema,
  type ApiResult,
} from "@/lib/waitlist";
import { Arrow } from "../hero/Hero";

type Tab = "donor" | "hospital";
type Status = "idle" | "submitting" | "created" | "exists" | "error";

const promises = [
  ["Free, forever", "Donors and patients never pay. Hospitals fund the network."],
  ["You decide, every time", "A ping is a request, never an obligation."],
  ["Your number stays private", "Masked calls and in-app chat until you choose otherwise."],
  ["Your data, your call", "Ask us to delete your details at any time."],
];

export default function Join() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const [tab, setTab] = useState<Tab>("donor");

  useEffect(() => {
    const onTab = (e: Event) => setTab((e as CustomEvent<Tab>).detail);
    window.addEventListener("rg:join-tab", onTab);
    return () => window.removeEventListener("rg:join-tab", onTab);
  }, []);

  return (
    <section id="join" ref={root} className="relative bg-white py-24 md:py-32" aria-labelledby="join-title">
      <div className="container-x">
        <div
          data-reveal="scale"
          className="grid overflow-hidden rounded-[2rem] border border-silver bg-white lg:grid-cols-[0.95fr_1.05fr]"
        >
          {/* brand panel */}
          <div className="relative isolate overflow-hidden bg-blood p-8 text-white md:p-12">
            <Image
              src={photos.hands.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="-z-20 object-cover opacity-25 mix-blend-luminosity grayscale"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#ef4a57]/95 via-blood/90 to-blood-deep/95" />
            <div className="absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full border border-white/20" />
            <div className="absolute -bottom-16 -right-16 -z-10 h-64 w-64 rounded-full border border-white/25" />

            <p className="eyebrow !text-white/90">Join the waitlist</p>
            <h2
              id="join-title"
              className="mt-5 text-[clamp(2.25rem,4.6vw,4rem)] font-bold leading-[0.98] tracking-[-0.045em]"
            >
              Be the reason someone gets to go home.
            </h2>
            <p className="mt-5 max-w-md text-white/85 md:text-lg md:leading-relaxed">
              We’re opening in Secunderabad first, then across Hyderabad. Join now and you’ll be
              among the first donors when the app launches.
            </p>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {promises.map(([t, b]) => (
                <li key={t} className="flex gap-3.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-blood">
                    <TickIcon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="font-semibold">{t}</p>
                    <p className="mt-0.5 text-[0.9375rem] text-white/75">{b}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* form */}
          <div className="p-6 md:p-12">
            <div role="tablist" aria-label="Who are you?" className="grid grid-cols-2 border-b border-silver">
              {(
                [
                  ["donor", "I want to donate"],
                  ["hospital", "I’m a hospital"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  id={`tab-${key}`}
                  aria-selected={tab === key}
                  aria-controls={`panel-${key}`}
                  onClick={() => setTab(key)}
                  className={`-mb-px h-12 border-b-2 text-[0.9375rem] font-semibold transition-colors ${
                    tab === key ? "border-blood text-ink" : "border-transparent text-slate-500 hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="mt-8">
              {tab === "donor" ? <DonorForm key="donor" /> : <HospitalForm key="hospital" />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── shared form plumbing ───────────────────────── */

function withoutKey(obj: Record<string, string>, key: string) {
  const next = { ...obj };
  delete next[key];
  return next;
}

function TickIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <CheckIcon weight="bold" className={className} aria-hidden />;
}

function useSubmit(endpoint: string) {
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);

  async function submit(payload: unknown, onFieldErrors: (e: Record<string, string>) => void) {
    setStatus("submitting");
    setFormError(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as ApiResult;
      if (data.ok) {
        setStatus(data.status);
        return;
      }
      if (data.fieldErrors) onFieldErrors(data.fieldErrors);
      setFormError(data.error);
      setStatus("error");
    } catch {
      setFormError("We couldn’t reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  return { status, formError, submit };
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] font-medium text-blood-ink" role="alert">
      <WarningCircleIcon weight="fill" className="h-4 w-4 shrink-0" aria-hidden />
      {children}
    </p>
  );
}

function Field({
  label,
  error,
  hint,
  children,
  htmlFor,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  htmlFor: string;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <ErrorText id={`${htmlFor}-err`}>{error}</ErrorText>
      ) : hint ? (
        <p className="mt-1.5 text-[0.8125rem] text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}

function Consent({
  id,
  checked,
  onChange,
  error,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer gap-3 text-[0.8125rem] leading-relaxed text-slate-600">
        <span className="relative mt-0.5 flex h-5 w-5 shrink-0">
          <input
            id={id}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-err` : undefined}
            className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-slate-400 bg-white checked:border-blood checked:bg-blood"
          />
          <TickIcon className="pointer-events-none absolute inset-0 m-auto h-3.5 w-3.5 text-white opacity-0 peer-checked:opacity-100" />
        </span>
        <span>{children}</span>
      </label>
      {error && (
        <div className="pl-8">
          <ErrorText id={`${id}-err`}>{error}</ErrorText>
        </div>
      )}
    </div>
  );
}

function SubmitButton({ busy, children }: { busy: boolean; children: ReactNode }) {
  return (
    <button type="submit" disabled={busy} className="btn-primary !h-12 w-full !rounded-lg disabled:cursor-wait disabled:opacity-70">
      {busy ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          Saving…
        </>
      ) : (
        <>
          {children} <Arrow />
        </>
      )}
    </button>
  );
}

function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

function FormError({ message }: { message: string }) {
  return (
    <p className="rounded-xl border border-blood/25 bg-blush px-4 py-3 text-sm font-medium text-blood-ink" role="alert">
      {message}
    </p>
  );
}

function Success({ title, body }: { title: string; body: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const data = {
      title: "RaktaGrid",
      text: "I just joined RaktaGrid, a network of student blood donors in Hyderabad. Join me:",
      url: window.location.origin,
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
      } catch {
        /* dismissed */
      }
    } else {
      await navigator.clipboard.writeText(`${data.text} ${data.url}`);
      setCopied(true);
    }
  };

  return (
    <div className="py-8 text-center" role="status" aria-live="polite">
      <span className="relative mx-auto flex h-20 w-20 items-center justify-center">
        <span className="animate-ping-soft absolute inset-0 rounded-full border-2 border-blood/50" />
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blood text-white shadow-[0_16px_40px_-12px_rgba(230,57,70,.8)]">
          <TickIcon className="h-7 w-7" />
        </span>
      </span>
      <h3 className="mt-7 text-3xl font-bold tracking-[-0.035em] text-ink">{title}</h3>
      <p className="mx-auto mt-3 max-w-sm text-slate-600">{body}</p>
      <button type="button" onClick={share} className="btn-secondary mt-8">
        {copied ? "Link copied ✓" : "Invite your friends"}
      </button>
    </div>
  );
}

/* ───────────────────────── donor ───────────────────────── */

const emptyDonor = { name: "", phone: "", college: "", bloodGroup: "", consent: false, website: "" };

function DonorForm() {
  const uid = useId();
  const [v, setV] = useState(emptyDonor);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { status, formError, submit } = useSubmit("/api/waitlist");

  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => {
    setV((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((e) => withoutKey(e, k));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = donorSchema.safeParse(v);
    if (!parsed.success) {
      const fe = fieldErrors(parsed.error);
      setErrors(fe);
      document.getElementById(`${uid}-${Object.keys(fe)[0]}`)?.focus();
      return;
    }
    submit(v, setErrors);
  };

  if (status === "created" || status === "exists") {
    return (
      <Success
        title={status === "created" ? "You’re on the list." : "You’re already in."}
        body={
          status === "created"
            ? "Thank you. We’ll text you as soon as the app opens in your area. Know someone who’d join? Bring them along."
            : "This number is already on our waitlist, so there’s nothing more to do. We’ll be in touch at launch."
        }
      />
    );
  }

  const err = (k: string) => errors[k];
  const aria = (k: string) => ({
    "aria-invalid": !!err(k),
    "aria-describedby": err(k) ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <Honeypot value={v.website} onChange={(x) => set("website", x)} />

      <Field label="Full name" htmlFor={`${uid}-name`} error={err("name")}>
        <input
          id={`${uid}-name`}
          className="field"
          autoComplete="name"
          placeholder="Your name"
          value={v.name}
          onChange={(e) => set("name", e.target.value)}
          {...aria("name")}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Mobile number" htmlFor={`${uid}-phone`} error={err("phone")} hint="For your OTP login at launch">
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-medium text-slate-400">+91</span>
            <input
              id={`${uid}-phone`}
              className="field pl-14"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="98765 43210"
              value={v.phone}
              onChange={(e) => set("phone", e.target.value)}
              {...aria("phone")}
            />
          </div>
        </Field>
        <Field label="College" htmlFor={`${uid}-college`} error={err("college")}>
          <input
            id={`${uid}-college`}
            className="field"
            autoComplete="organization"
            placeholder="e.g. Osmania University"
            value={v.college}
            onChange={(e) => set("college", e.target.value)}
            {...aria("college")}
          />
        </Field>
      </div>

      <fieldset aria-describedby={err("bloodGroup") ? `${uid}-bloodGroup-err` : undefined}>
        <legend className="mb-2 text-sm font-semibold text-ink">Blood group</legend>
        <div className="grid grid-cols-4 gap-2">
          {BLOOD_GROUP_OPTIONS.map((g, i) => {
            const label = g === "unknown" ? "I don’t know" : g.replace("-", "−");
            const selected = v.bloodGroup === g;
            return (
              <label
                key={g}
                className={`relative flex h-12 cursor-pointer items-center justify-center rounded-lg border text-[0.9375rem] font-semibold transition-colors has-[:focus-visible]:border-ink ${
                  g === "unknown" ? "col-span-4 font-medium" : ""
                } ${
                  selected
                    ? "border-blood text-blood-ink"
                    : "border-slate-300 text-slate-700 hover:border-slate-400"
                }`}
              >
                <input
                  type="radio"
                  name={`${uid}-bloodGroup`}
                  id={i === 0 ? `${uid}-bloodGroup` : undefined}
                  value={g}
                  checked={selected}
                  onChange={() => set("bloodGroup", g)}
                  className="sr-only"
                />
                {label}
              </label>
            );
          })}
        </div>
        {err("bloodGroup") ? (
          <ErrorText id={`${uid}-bloodGroup-err`}>{err("bloodGroup")}</ErrorText>
        ) : (
          <p className="mt-1.5 text-[0.8125rem] text-slate-500">
            Not sure? Pick “I don’t know”. A wrong guess is worse than none.
          </p>
        )}
      </fieldset>

      <Consent id={`${uid}-consent`} checked={v.consent} onChange={(x) => set("consent", x)} error={err("consent")}>
        I agree that RaktaGrid may store these details to contact me about blood donation and the app
        launch, as described in the{" "}
        <Link href="/privacy" className="font-semibold text-ink underline underline-offset-2">
          privacy notice
        </Link>
        . I can ask for them to be deleted at any time.
      </Consent>

      {formError && status === "error" && <FormError message={formError} />}

      <SubmitButton busy={status === "submitting"}>Join the waitlist</SubmitButton>
    </form>
  );
}

/* ───────────────────────── hospital ───────────────────────── */

const emptyHospital = { name: "", organisation: "", role: "", email: "", phone: "", consent: false, website: "" };

function HospitalForm() {
  const uid = useId();
  const [v, setV] = useState(emptyHospital);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { status, formError, submit } = useSubmit("/api/hospital-interest");

  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => {
    setV((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((e) => withoutKey(e, k));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = hospitalSchema.safeParse(v);
    if (!parsed.success) {
      const fe = fieldErrors(parsed.error);
      setErrors(fe);
      document.getElementById(`${uid}-${Object.keys(fe)[0]}`)?.focus();
      return;
    }
    submit(v, setErrors);
  };

  if (status === "created" || status === "exists") {
    return (
      <Success
        title="Thanks, we’ll be in touch."
        body="Our team will reach out shortly to talk through a pilot for your hospital."
      />
    );
  }

  const err = (k: string) => errors[k];
  const input = (
    k: "name" | "organisation" | "role" | "email" | "phone",
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <Field label={label} htmlFor={`${uid}-${k}`} error={err(k)}>
      <input
        id={`${uid}-${k}`}
        className="field"
        value={v[k]}
        onChange={(e) => set(k, e.target.value)}
        aria-invalid={!!err(k)}
        aria-describedby={err(k) ? `${uid}-${k}-err` : undefined}
        {...props}
      />
    </Field>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <Honeypot value={v.website} onChange={(x) => set("website", x)} />
      <p className="text-[0.9375rem] leading-relaxed text-slate-600">
        Tell us where you are. We’ll set up a walkthrough of the broadcast dashboard and talk about a
        free 90-day pilot.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        {input("name", "Your name", { autoComplete: "name", placeholder: "Dr. A. Sharma" })}
        {input("role", "Role", { autoComplete: "organization-title", placeholder: "Blood Bank Officer" })}
      </div>
      {input("organisation", "Hospital or blood bank", { autoComplete: "organization", placeholder: "Hospital name, area" })}
      <div className="grid gap-5 sm:grid-cols-2">
        {input("email", "Work email", { type: "email", autoComplete: "email", placeholder: "name@hospital.in" })}
        {input("phone", "Phone", { type: "tel", inputMode: "numeric", autoComplete: "tel-national", placeholder: "98765 43210" })}
      </div>

      <Consent id={`${uid}-consent`} checked={v.consent} onChange={(x) => set("consent", x)} error={err("consent")}>
        I agree that RaktaGrid may contact me about a pilot, as described in the{" "}
        <Link href="/privacy" className="font-semibold text-ink underline underline-offset-2">
          privacy notice
        </Link>
        .
      </Consent>

      {formError && status === "error" && <FormError message={formError} />}

      <SubmitButton busy={status === "submitting"}>Request a pilot</SubmitButton>
    </form>
  );
}
