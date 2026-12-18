"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  {
    heading: "Product",
    items: [
      { label: "Personal", href: "/" },
      { label: "Business", href: "/business" },
      { label: "Pricing",  href: "/pricing"  },
      { label: "Rates",    href: "/rates"    },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "About",    href: "/about"    },
      { label: "Security", href: "/security" },
      { label: "Help",     href: "/help"     },
    ],
  },
  {
    heading: "Legal",
    items: [
      { label: "Privacy policy",   href: "/legal/privacy" },
      { label: "Terms of service", href: "/legal/terms"   },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();
  const isBusiness = pathname.startsWith("/business");

  return (
    <footer
      className="border-t border-white/8"
      style={{ background: isBusiness ? "#0a0a0a" : "#052338" }}
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-14 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <Image src="/brand/creohold-emblem.svg" alt="" width={28} height={28} aria-hidden="true" />
              <span className="font-bold text-sm tracking-widest uppercase text-white">Creohold</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-5 max-w-xs">
              Hold value, move freely.
            </p>
            <address className="not-italic text-sm text-white/50 leading-relaxed">
              7, Riliwan Lawal Street<br />
              Lagos, Nigeria<br />
              <a href="tel:+2347033761997" className="hover:text-white transition-colors">07033761997</a><br />
              <a href="mailto:info@creohold.com" className="hover:text-white transition-colors">info@creohold.com</a>
            </address>
          </div>

          {LINKS.map(col => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="text-[10px] font-semibold text-white/40 uppercase tracking-widest mb-4">
                {col.heading}
              </p>
              <ul className="flex flex-col gap-3">
                {col.items.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/70 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-t border-white/8 pt-6 flex flex-wrap gap-4 justify-between items-center">
          <p className="text-xs text-white/25">
            &copy; 2026 CreoHold. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Operated under [REGULATOR NAME] licence no. [LICENCE NUMBER]
          </p>
        </div>
      </div>
    </footer>
  );
}
