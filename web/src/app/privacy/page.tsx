import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How RaktaGrid collects, uses and protects waitlist data.",
};

const sections: [string, string[]][] = [
  [
    "What we collect",
    [
      "Donors: your name, mobile number, college and blood group (or that you don’t know it).",
      "Hospitals: your name, role, organisation, work email and phone number.",
      "We don’t collect medical history on this website. Any further health questions will be asked in the app, with separate consent.",
    ],
  ],
  [
    "Why we collect it",
    [
      "To tell you when RaktaGrid launches in your area and to set up your account at launch.",
      "To contact hospitals about pilot partnerships.",
      "We never sell your data and never show your phone number to people requesting blood.",
    ],
  ],
  [
    "Blood group information",
    [
      "A blood group you enter here is marked “self-reported” and is not treated as verified. It becomes verified only after a hospital confirms it during a donation.",
    ],
  ],
  [
    "Your rights",
    [
      "Under India’s Digital Personal Data Protection Act, 2023, you can ask to see, correct or delete your data, or withdraw your consent, at any time.",
      "To do so, reply to any message we send you, or contact us through the channels listed at launch.",
    ],
  ],
  [
    "Retention",
    [
      "We keep waitlist data only as long as it’s needed to launch the service. If you don’t go on to join the app, we delete it.",
    ],
  ],
];

export default function PrivacyPage() {
  return (
    <>
      <header className="container-x flex h-24 items-center">
        <Link href="/" aria-label="RaktaGrid home">
          <Logo />
        </Link>
      </header>
      <main id="main" className="container-x max-w-3xl pb-28 pt-10">
        <p className="eyebrow">Privacy notice</p>
        <h1 className="mt-5 text-5xl font-semibold leading-none tracking-[-0.04em] md:text-6xl">
          Your data, handled with care.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-600">
          Blood group and contact details are sensitive. This notice explains, in plain words, what we
          do with what you share on this website.
        </p>
        <div className="mt-14 space-y-12">
          {sections.map(([title, items]) => (
            <section key={title}>
              <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
              <ul className="mt-4 space-y-3 leading-relaxed text-slate-600">
                {items.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-[0.7rem] h-1 w-1 shrink-0 rounded-full bg-blood" />
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-16 text-sm text-slate-500">
          This is a pre-launch notice and will be updated before the app goes live.
        </p>
      </main>
      <Footer />
    </>
  );
}
