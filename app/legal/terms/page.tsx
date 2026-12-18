import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "CreoHold terms of service.",
};

const SECTIONS = [
  "Eligibility",
  "Account registration and verification",
  "Services",
  "Acceptable use",
  "Fees and charges",
  "Funds and balances",
  "Crypto assets",
  "Intellectual property",
  "Disclaimers and limitation of liability",
  "Termination",
  "Governing law",
  "Changes to these terms",
  "Contact",
];

export default function TermsPage() {
  return (
    <div className="bg-white min-h-screen pt-16">
      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Legal", href: "/legal/terms" }, { label: "Terms of service" }]} />
      <section className="max-w-3xl mx-auto px-5 lg:px-8 py-16 md:py-20">
        <p className="text-xs font-semibold text-green-deep uppercase tracking-widest mb-4">Legal</p>
        <h1 className="text-4xl font-bold text-navy mb-3">Terms of service</h1>
        <p className="text-sm text-grey-text mb-10">Last updated: 2026</p>

        <div className="space-y-8 text-sm text-grey-text leading-relaxed">
          {SECTIONS.map(s => (
            <div key={s}>
              <h2 className="text-base font-semibold text-navy mb-3">{s}</h2>
              <div className="bg-grey-light border border-grey-mid rounded-xl p-4">
                <p className="text-grey-text italic">[LEGAL COPY TO BE PROVIDED - {s}]</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-grey-mid text-sm text-grey-text">
          <p>CreoHold · 7, Riliwan Lawal Street, Lagos, Nigeria ·{" "}
            <a href="mailto:info@creohold.com" className="hover:text-navy transition-colors">info@creohold.com</a>
          </p>
        </div>
      </section>
    </div>
  );
}
