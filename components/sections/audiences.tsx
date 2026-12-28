"use client";

import {
  ArrowUpRight,
  Briefcase,
  FileCheck2,
  Gem,
  LockKeyhole,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  UserRoundCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

import { buildWhatsAppUrl, talentWhatsAppMessage } from "@/lib/config";
import { EditorialImage } from "@/components/ui/editorial-image";
import { useEnquiry } from "@/components/providers/enquiry-provider";
import { GoldText } from "@/components/ui/gold-text";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

type AudiencePoint = {
  icon: LucideIcon;
  title: string;
  copy: string;
};

const familyPoints: AudiencePoint[] = [
  {
    icon: ShieldCheck,
    title: "Peace of mind",
    copy: "Every professional is vetted, referenced and assessed before you ever meet them.",
  },
  {
    icon: FileCheck2,
    title: "Transparent pricing",
    copy: "One agreed placement fee, confirmed in writing before the search begins. No hidden extras.",
  },
  {
    icon: RotateCcw,
    title: "90-day replacement guarantee",
    copy: "If the fit isn't right within ninety days, we restart the search and present a replacement at no extra fee.",
  },
];

const professionalPoints: AudiencePoint[] = [
  {
    icon: Gem,
    title: "Dignified career placements",
    copy: "Permanent, live-in, live-out and travel-ready roles, matched to your experience and ambitions.",
  },
  {
    icon: UserRoundCheck,
    title: "Verified employers",
    copy: "We meet every household before we introduce you, so you know exactly who you are joining.",
  },
  {
    icon: LockKeyhole,
    title: "Always confidential",
    copy: "Your details are never shared without your consent, and there is never a charge to candidates.",
  },
];

export function Audiences() {
  const { startEnquiry } = useEnquiry();

  return (
    <section
      id="audiences"
      aria-labelledby="audiences-heading"
      className="grain grain-light relative isolate overflow-hidden bg-ivory py-24 text-obsidian sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_46%_42%_at_6%_4%,rgba(216,176,92,0.16)_0%,transparent_70%),radial-gradient(ellipse_42%_42%_at_96%_96%,rgba(14,58,42,0.07)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="04" tone="dark">
                For families &amp; professionals
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="audiences-heading"
                className="mt-6 max-w-[14ch] font-display text-[clamp(2.7rem,5vw,4.9rem)] font-medium leading-[0.98] tracking-[-0.026em] text-obsidian"
              >
                Two paths. One exacting{" "}
                <em className="font-normal italic text-gold-deep">standard.</em>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <Reveal delay={0.12}>
              <p className="max-w-[28rem] font-sans text-[15px] font-light leading-[1.85] text-obsidian/70 lg:ml-auto">
                Whether you are welcoming someone into your home or stepping
                into your next professional chapter, the care, candour and
                confidentiality are the same.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-2 lg:gap-6">
          {/* Families */}
          <Reveal className="h-full">
            <article
              id="families"
              aria-labelledby="families-heading"
              className="grain group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-[rgba(216,176,92,0.34)] bg-primary p-7 text-ivory shadow-[0_45px_95px_-55px_rgba(4,26,18,0.85)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-gold/65 hover:shadow-[0_60px_110px_-50px_rgba(4,26,18,0.85)] sm:p-9 lg:p-11"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_92%_4%,rgba(216,176,92,0.18)_0%,transparent_66%),radial-gradient(ellipse_60%_60%_at_4%_98%,rgba(14,58,42,0.95)_0%,transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-grid-hairline opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-4 select-none font-display text-[11rem] font-semibold leading-none text-ivory/[0.035] sm:text-[14rem]"
              >
                F
              </span>

              <div className="relative z-10 -mx-7 -mt-7 mb-8 overflow-hidden rounded-t-[20px] sm:-mx-9 sm:-mt-9 lg:-mx-11 lg:-mt-11">
                <EditorialImage
                  src="/images/nora/consultation-handshake.jpg"
                  alt="NORA consultant greeting a client beneath the authentic NORA wall sign in Nairobi, Kenya"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  overlay="emerald"
                  imageClassName="object-[center_30%]"
                  className="aspect-[16/9] w-full rounded-[0px]"
                />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-4">
                <p className="flex items-center gap-3 font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-gold-light">
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-gold/60"
                  />
                  For Families &amp; Households
                </p>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-obsidian/25 text-gold-light transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
                  <Users aria-hidden="true" size={20} strokeWidth={1.25} />
                </span>
              </div>

              <h3
                id="families-heading"
                className="relative z-10 mt-8 max-w-[14ch] font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-medium leading-[0.98] tracking-[-0.024em] text-ivory"
              >
                A beautifully run home begins with the right{" "}
                <GoldText as="em" className="font-normal italic">
                  people.
                </GoldText>
              </h3>

              <p className="relative z-10 mt-5 max-w-[31rem] font-sans text-[14.5px] font-light leading-[1.85] text-ivory-muted/80 sm:text-[15px]">
                From a first nanny to a full estate team, we take the weight of
                hiring off your shoulders — finding professionals you can trust
                completely, and standing behind every placement.
              </p>

              <ul className="relative z-10 mt-8 space-y-4 border-t border-[rgba(216,176,92,0.22)] pt-7">
                {familyPoints.map((point) => {
                  const Icon = point.icon;
                  return (
                    <li key={point.title} className="flex items-start gap-4">
                      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-obsidian/25 text-gold-light">
                        <Icon aria-hidden="true" size={16} strokeWidth={1.25} />
                      </span>
                      <div>
                        <p className="font-display text-[1.25rem] font-medium leading-tight text-ivory">
                          {point.title}
                        </p>
                        <p className="mt-1 font-sans text-[13px] font-light leading-[1.75] text-ivory-muted/75">
                          {point.copy}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="relative z-10 mt-auto pt-9">
                <button
                  type="button"
                  onClick={() => startEnquiry(undefined, "family")}
                  className="group/btn inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-gold px-7 py-4 font-sans text-[10.5px] font-semibold uppercase tracking-[0.19em] text-obsidian shadow-[0_22px_50px_-24px_rgba(216,176,92,0.85)] transition-colors duration-500 hover:bg-gold-light sm:w-auto"
                >
                  Find Household Staff
                  <ArrowUpRight
                    aria-hidden="true"
                    size={15}
                    strokeWidth={1.5}
                    className="transition-transform duration-500 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                  />
                </button>
                <p className="mt-4 flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.17em] text-ivory-muted/75">
                  <LockKeyhole aria-hidden="true" size={12} strokeWidth={1.4} />
                  Private &amp; confidential · No obligation
                </p>
              </div>
            </article>
          </Reveal>

          {/* Professionals */}
          <Reveal delay={0.1} className="h-full">
            <article
              id="professionals"
              aria-labelledby="professionals-heading"
              className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-gold-deep/30 bg-[#FCF9F2] p-7 text-obsidian shadow-[0_40px_90px_-58px_rgba(4,26,18,0.45)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-gold-deep/60 hover:shadow-[0_58px_105px_-52px_rgba(4,26,18,0.4)] sm:p-9 lg:p-11"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_66%_56%_at_94%_4%,rgba(216,176,92,0.22)_0%,transparent_68%),radial-gradient(ellipse_55%_55%_at_0%_100%,rgba(14,58,42,0.07)_0%,transparent_70%)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-4 select-none font-display text-[11rem] font-semibold leading-none text-obsidian/[0.035] sm:text-[14rem]"
              >
                P
              </span>

              <div className="relative z-10 -mx-7 -mt-7 mb-8 overflow-hidden rounded-t-[20px] sm:-mx-9 sm:-mt-9 lg:-mx-11 lg:-mt-11">
                <EditorialImage
                  src="/images/nora/staff-trio.jpg"
                  alt="Three smiling NORA domestic staffing professionals in green and cream uniforms in Kenya"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  overlay="emerald"
                  imageClassName="object-[center_25%]"
                  className="aspect-[16/9] w-full rounded-[0px]"
                />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-4">
                <p className="flex items-center gap-3 font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-gold-ink">
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-gold-ink/50"
                  />
                  For Domestic Professionals
                </p>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold-deep/30 bg-ivory text-gold-ink transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-gold-light">
                  <Briefcase aria-hidden="true" size={20} strokeWidth={1.25} />
                </span>
              </div>

              <h3
                id="professionals-heading"
                className="relative z-10 mt-8 max-w-[14ch] font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-medium leading-[0.98] tracking-[-0.024em] text-obsidian"
              >
                A career placement that honours your{" "}
                <em className="font-normal italic text-gold-deep">craft.</em>
              </h3>

              <p className="relative z-10 mt-5 max-w-[31rem] font-sans text-[14.5px] font-light leading-[1.85] text-obsidian/70 sm:text-[15px]">
                We represent nannies, housekeepers, caregivers and estate
                professionals with the same care we ask of them — thoughtful
                placements, verified employers and a team that answers when you
                call.
              </p>

              <ul className="relative z-10 mt-8 space-y-4 border-t border-obsidian/10 pt-7">
                {professionalPoints.map((point) => {
                  const Icon = point.icon;
                  return (
                    <li key={point.title} className="flex items-start gap-4">
                      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-gold-deep/30 bg-ivory text-gold-ink">
                        <Icon aria-hidden="true" size={16} strokeWidth={1.25} />
                      </span>
                      <div>
                        <p className="font-display text-[1.25rem] font-medium leading-tight text-obsidian">
                          {point.title}
                        </p>
                        <p className="mt-1 font-sans text-[13px] font-light leading-[1.75] text-obsidian/65">
                          {point.copy}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="relative z-10 mt-auto pt-9">
                <button
                  type="button"
                  onClick={() => startEnquiry(undefined, "professional")}
                  className="group/btn inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 font-sans text-[10.5px] font-semibold uppercase tracking-[0.19em] text-ivory shadow-[0_22px_50px_-26px_rgba(4,26,18,0.85)] transition-colors duration-500 hover:bg-surface sm:w-auto"
                >
                  Join NORA Talent Roster
                  <ArrowUpRight
                    aria-hidden="true"
                    size={15}
                    strokeWidth={1.5}
                    className="text-gold-light transition-transform duration-500 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                  />
                </button>
                <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[11.5px] font-light text-obsidian/65">
                  <span>Prefer WhatsApp?</span>
                  <a
                    href={buildWhatsAppUrl(talentWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex min-h-[44px] items-center gap-1.5 font-medium text-gold-ink transition-colors duration-300 hover:text-obsidian"
                  >
                    <MessageCircle
                      aria-hidden="true"
                      size={14}
                      strokeWidth={1.4}
                    />
                    Message our talent team
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
