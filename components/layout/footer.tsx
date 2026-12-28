import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { navLinks, services } from "@/lib/content";
import {
  buildWhatsAppUrl,
  conciergeWhatsAppMessage,
  siteConfig,
} from "@/lib/config";
import { BrandMark } from "@/components/ui/brand-mark";

type FooterProps = {
  logoUrl?: string | null;
};

const exploreLinks = [
  ...navLinks,
  { label: "Private Concierge", href: "#concierge" },
  { label: "Client Stories", href: "#testimonials" },
];

export function Footer({ logoUrl = null }: FooterProps) {
  return (
    <footer className="grain relative isolate overflow-hidden border-t border-[rgba(216,176,92,0.28)] bg-obsidian text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] top-0 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(14,58,42,0.85)_0%,transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[8%] top-[18%] size-[460px] rounded-full bg-[radial-gradient(circle,rgba(216,176,92,0.08)_0%,transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-hairline opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-24 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label="NORA Domestic Staffing Agency — home"
              className="inline-flex rounded-[12px]"
            >
              <BrandMark logoUrl={logoUrl} size="lg" />
            </Link>

            <p className="mt-7 max-w-[22rem] font-display text-[1.7rem] font-medium italic leading-[1.25] text-gold-light/90">
              The art of being at home.
            </p>
            <p className="mt-4 max-w-[25rem] font-sans text-[13.5px] font-light leading-[1.85] text-ivory-muted/70">
              Private domestic staffing for Kenyan households. Based in Nairobi,
              we place
              rigorously vetted nannies, housegirls and caregivers — with
              discretion, warmth and a 90-day placement guarantee.
            </p>

            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[rgba(216,176,92,0.3)] px-4 py-2 font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-gold-light">
              <span
                aria-hidden="true"
                className="size-1.5 animate-pulse-soft rounded-full bg-gold"
              />
              Accepting a limited number of searches
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer — explore" className="lg:col-span-2">
            <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.24em] text-gold-light">
              Explore
            </p>
            <ul className="mt-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center font-sans text-[13px] font-light text-ivory-muted/75 transition-colors duration-300 hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer — services" className="lg:col-span-3">
            <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.24em] text-gold-light">
              Staffing services
            </p>
            <ul className="mt-3">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="inline-flex min-h-[44px] items-center font-sans text-[13px] font-light text-ivory-muted/75 transition-colors duration-300 hover:text-gold-light"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-sans text-[11.5px] font-light leading-[1.75] text-ivory-muted/70">
              We place trusted nannies, housegirls (domestic assistants) and
              caregivers for homes across Kenya.
            </p>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.24em] text-gold-light">
              Private enquiries
            </p>

            <div className="mt-4 space-y-1.5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="group inline-flex min-h-[44px] items-center gap-2.5 font-display text-[1.45rem] font-medium leading-none text-ivory transition-colors duration-300 hover:text-gold-light xl:text-[1.55rem]"
              >
                <Mail
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.3}
                  className="shrink-0 text-gold/75"
                />
                {siteConfig.email}
              </a>

              <p>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2.5 font-sans text-[13.5px] font-light text-ivory-muted/80 transition-colors duration-300 hover:text-gold-light"
                >
                  <Phone
                    aria-hidden="true"
                    size={15}
                    strokeWidth={1.3}
                    className="shrink-0 text-gold/75"
                  />
                  {siteConfig.phone}
                </a>
              </p>

              <p>
                <a
                  href={buildWhatsAppUrl(conciergeWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 font-sans text-[13.5px] font-light text-ivory-muted/80 transition-colors duration-300 hover:text-gold-light"
                >
                  <MessageCircle
                    aria-hidden="true"
                    size={15}
                    strokeWidth={1.3}
                    className="shrink-0 text-gold/75"
                  />
                  WhatsApp our concierge
                  <ArrowUpRight
                    aria-hidden="true"
                    size={13}
                    strokeWidth={1.4}
                    className="text-gold/70"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </div>

            <div className="mt-4 border-t border-[rgba(216,176,92,0.22)] pt-4">
              <p className="font-sans text-[10px] font-medium uppercase leading-[1.7] tracking-[0.18em] text-ivory-muted/70">
                {siteConfig.hours}
              </p>
              <p className="mt-2 font-sans text-[10px] font-medium uppercase leading-[1.7] tracking-[0.18em] text-ivory-muted/70">
                {siteConfig.offices.join(" · ")}
              </p>
            </div>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="relative mt-12 overflow-hidden border-t border-[rgba(216,176,92,0.24)] pt-7 sm:mt-16 sm:pt-9">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap text-center font-display text-[clamp(5.6rem,24vw,23rem)] font-semibold leading-[0.74] tracking-[0.1em] text-ivory/[0.055]"
          >
            NORA
          </p>
        </div>

        {/* Legal bar */}
        <div className="mt-4 flex flex-col gap-2 border-t border-[rgba(216,176,92,0.2)] pt-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="font-sans text-[10.5px] font-light tracking-[0.04em] text-ivory-muted/70">
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-0">
            <Link
              href="/privacy"
              className="inline-flex min-h-[44px] items-center font-sans text-[10.5px] font-light tracking-[0.04em] text-ivory-muted/75 transition-colors duration-300 hover:text-gold-light"
            >
              Privacy Notice
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-[44px] items-center font-sans text-[10.5px] font-light tracking-[0.04em] text-ivory-muted/75 transition-colors duration-300 hover:text-gold-light"
            >
              Terms of Engagement
            </Link>
            <a
              href="#home"
              className="group inline-flex min-h-[44px] items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold-light transition-colors duration-300 hover:text-gold"
            >
              Back to top
              <ArrowUp
                aria-hidden="true"
                size={13}
                strokeWidth={1.4}
                className="transition-transform duration-500 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
