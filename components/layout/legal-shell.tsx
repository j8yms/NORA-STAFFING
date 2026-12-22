import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

import { getBrandAssets } from "@/lib/brand-assets";
import { siteConfig } from "@/lib/config";
import { BrandMark } from "@/components/ui/brand-mark";

type LegalShellProps = {
  eyebrow: string;
  title: string;
  updated: string;
  children: ReactNode;
};

export function LegalShell({
  eyebrow,
  title,
  updated,
  children,
}: LegalShellProps) {
  const { logoUrl } = getBrandAssets();

  return (
    <div className="grain grain-light relative flex min-h-svh flex-col bg-ivory text-obsidian">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_90%_0%,rgba(216,176,92,0.16)_0%,transparent_70%)]"
      />

      <header className="grain relative z-10 border-b border-[rgba(216,176,92,0.32)] bg-primary text-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_120%_at_88%_0%,rgba(216,176,92,0.16)_0%,transparent_68%)]"
        />
        <div className="relative z-10 mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label="NORA Domestic Staffing Agency — home"
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-[12px]"
          >
            <BrandMark logoUrl={logoUrl} />
          </Link>

          <Link
            href="/"
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[rgba(216,176,92,0.42)] bg-ivory/[0.05] px-4 py-2.5 font-sans text-[9.5px] font-medium uppercase tracking-[0.18em] text-ivory transition-all duration-500 hover:border-gold hover:bg-gold/10 hover:text-gold-light sm:px-5 sm:tracking-[0.2em]"
          >
            <ArrowLeft
              aria-hidden="true"
              size={13}
              strokeWidth={1.3}
              className="text-gold transition-transform duration-500 group-hover:-translate-x-0.5"
            />
            Back to home
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-[1200px] flex-1 px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
      >
        <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-gold-ink">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-[18ch] font-display text-[clamp(2.8rem,5.4vw,5rem)] font-medium leading-[0.98] tracking-[-0.026em] text-obsidian">
          {title}
        </h1>
        <p className="mt-5 font-sans text-[9.5px] font-medium uppercase tracking-[0.22em] text-obsidian/65">
          Last updated · {updated}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-obsidian/10 pt-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-3">
            <div className="rounded-[20px] border border-gold-deep/30 bg-ivory p-6 shadow-[0_24px_55px_-40px_rgba(4,26,18,0.35)] lg:sticky lg:top-10">
              <p className="font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-gold-ink">
                Questions?
              </p>
              <p className="mt-3 font-display text-[1.45rem] font-medium leading-[1.2] text-obsidian">
                We are happy to explain anything in plain language.
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="link-underline mt-4 inline-flex min-h-[44px] items-center font-sans text-[13px] font-normal text-obsidian transition-colors hover:text-gold-ink"
              >
                {siteConfig.email}
              </a>
              <p className="mt-3 font-sans text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-obsidian/65">
                NORA Domestic Staffing Agency
                <br />
                {siteConfig.offices.join(" · ")}
              </p>
            </div>
          </aside>

          <div className="space-y-10 lg:col-span-8 lg:col-start-5">
            {children}
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-obsidian/10">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 px-5 py-5 font-sans text-[10.5px] font-light text-obsidian/65 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>
            © {new Date().getFullYear()} NORA Domestic Staffing Agency. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-gold-ink"
            >
              Privacy Notice
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-gold-ink"
            >
              Terms of Engagement
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
