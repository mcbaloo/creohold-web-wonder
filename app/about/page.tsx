import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind CreoHold.",
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen pt-16">
      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <section className="max-w-3xl mx-auto px-5 lg:px-8 py-16 md:py-24">
        <p className="text-xs font-semibold text-green-brand uppercase tracking-widest mb-4">About</p>
        <h1 className="text-4xl sm:text-5xl font-bold text-navy leading-tight tracking-tight mb-8">
          Our story
        </h1>

        <div className="space-y-8 text-grey-text leading-relaxed">
          <div className="flex items-center gap-4 mb-8">
            <Image src="/brand/creohold-emblem.svg" alt="CreoHold emblem" width={64} height={64} />
            <div>
              <p className="text-2xl font-bold text-navy tracking-widest uppercase">Creohold</p>
              <p className="text-sm text-grey-text mt-1">Hold value, move freely.</p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-navy mb-3">The name</h2>
            <p>
              CreoHold draws from the Spanish <em className="text-navy not-italic font-medium">creer</em>, meaning to believe. We believe
              in a financial system that moves with people, not against them. The second half,{" "}
              <em className="text-navy not-italic font-medium">Hold</em>, speaks to stability: a place to hold value
              safely while remaining free to move it.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-navy mb-3">The emblem</h2>
            <p>
              The emblem carries several meanings at once. The arc of the C traces the shape of
              a shield, protecting your funds. It also represents the intersection of two worlds:
              crypto meeting fiat, businesses meeting individuals. The navy rectangle grounds the mark
              in stability; the green arc signals the digital economy it bridges into.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-navy mb-3">The mission</h2>
            <p>
              We are building financial infrastructure for Nigeria, starting with a wallet that
              holds naira and crypto in one place and lets you pay bills, convert currencies and
              send funds without switching apps. Hold value, move freely.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-grey-mid">
          <address className="not-italic text-sm text-grey-text leading-relaxed">
            7, Riliwan Lawal Street, Lagos, Nigeria<br />
            <a href="tel:+2347033761997" className="hover:text-navy transition-colors">07033761997</a>
            {" · "}
            <a href="mailto:info@creohold.com" className="hover:text-navy transition-colors">info@creohold.com</a>
          </address>
        </div>
      </section>
    </div>
  );
}
