import {
  BadgeCheck,
  Clock,
  LockKeyhole,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { trustCards, type TrustIcon } from "@/lib/content";
import { EditorialImage } from "@/components/ui/editorial-image";
import { GoldText } from "@/components/ui/gold-text";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

const iconMap: Record<TrustIcon, LucideIcon> = {
  vetted: ShieldCheck,
  shortlist: Clock,
  discretion: LockKeyhole,
  guarantee: BadgeCheck,
};

export function Trust() {
  return (
    <section
      id="trust"
      aria-labelledby="trust-heading"
      className="grain grain-light relative isolate overflow-hidden bg-ivory py-24 text-obsidian sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_46%_42%_at_8%_6%,rgba(216,176,92,0.18)_0%,transparent_70%),radial-gradient(ellipse_40%_40%_at_96%_92%,rgba(14,58,42,0.07)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="01" tone="dark">
                Why NORA
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="trust-heading"
                className="mt-6 max-w-[15ch] font-display text-[clamp(2.7rem,5vw,4.9rem)] font-medium leading-[0.98] tracking-[-0.026em] text-obsidian"
              >
                The quiet rigour behind a beautifully run{" "}
                <em className="font-normal italic text-gold-deep">home.</em>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <Reveal delay={0.12}>
              <p className="max-w-[28rem] font-sans text-[15px] font-light leading-[1.85] text-obsidian/70 lg:ml-auto">
                Every placement rests on four commitments — how we vet, how
                quickly we curate, how fiercely we protect your privacy and how
                long we stand behind our work.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.14} className="mt-12 lg:mt-16">
          <EditorialImage
            src="/images/nora/team-group-executive.jpg"
            alt="NORA domestic staffing team in Kenya"
            sizes="(min-width: 1440px) 1344px, 100vw"
            overlay="emerald"
            imageClassName="object-[center_25%]"
            className="aspect-[16/7] w-full rounded-[20px] shadow-[0_50px_110px_-50px_rgba(4,26,18,0.45)]"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          {trustCards.map((card, index) => {
            const Icon = iconMap[card.id];
            const isEmerald = card.tone === "emerald";
            const isWide = card.span === "wide";

            return (
              <Reveal
                key={card.id}
                delay={index * 0.08}
                className={isWide ? "lg:col-span-7" : "lg:col-span-5"}
              >
                <article
                  className={`grain group relative flex h-full flex-col overflow-hidden rounded-[20px] border p-7 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 sm:p-9 lg:p-10 ${
                    isEmerald
                      ? "border-[rgba(216,176,92,0.28)] bg-primary text-ivory shadow-[0_35px_80px_-50px_rgba(4,26,18,0.9)] hover:border-gold/60 hover:shadow-[0_55px_105px_-45px_rgba(4,26,18,0.85)]"
                      : "border-gold-deep/25 bg-[#FBF8F1] text-obsidian shadow-[0_30px_70px_-52px_rgba(4,26,18,0.4)] hover:border-gold-deep/55 hover:shadow-[0_48px_95px_-46px_rgba(4,26,18,0.35)]"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-16 -top-20 size-64 rounded-full transition-opacity duration-700 group-hover:opacity-100 ${
                      isEmerald
                        ? "bg-[radial-gradient(circle,rgba(216,176,92,0.2)_0%,transparent_66%)] opacity-80"
                        : "bg-[radial-gradient(circle,rgba(216,176,92,0.22)_0%,transparent_66%)] opacity-60"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-grid-hairline opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_70%)] ${
                      isEmerald ? "" : "hidden"
                    }`}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <p
                      className={`flex items-center gap-3 font-sans text-[9px] font-medium uppercase tracking-[0.24em] ${
                        isEmerald ? "text-gold-light" : "text-gold-ink"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-px w-6 ${
                          isEmerald ? "bg-gold/60" : "bg-gold-deep/50"
                        }`}
                      />
                      {card.eyebrow}
                    </p>

                    <span
                      className={`flex size-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                        isEmerald
                          ? "border-gold/35 bg-obsidian/25 text-gold-light group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian"
                          : "border-gold-deep/30 bg-ivory text-gold-ink group-hover:border-primary group-hover:bg-primary group-hover:text-gold-light"
                      }`}
                    >
                      <Icon aria-hidden="true" size={20} strokeWidth={1.25} />
                    </span>
                  </div>

                  <p className="relative z-10 mt-8 font-display text-[clamp(4.2rem,8.4vw,7.2rem)] font-medium leading-[0.82] tracking-[-0.04em]">
                    {isEmerald ? (
                      <>
                        <GoldText>{card.metric}</GoldText>
                        <span className="ml-1.5 font-normal italic tracking-[-0.02em] text-gold-light">
                          {card.metricSuffix}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-obsidian">{card.metric}</span>
                        <span
                          className={`ml-2 tracking-[-0.02em] text-gold-deep ${
                            card.metricSuffixItalic ? "font-normal italic" : ""
                          }`}
                        >
                          {card.metricSuffix}
                        </span>
                      </>
                    )}
                  </p>

                  <h3
                    className={`relative z-10 mt-7 font-display text-[1.85rem] font-medium leading-[1.08] tracking-[-0.02em] sm:text-[2.15rem] ${
                      isEmerald ? "text-ivory" : "text-obsidian"
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`relative z-10 mt-3.5 max-w-[34rem] font-sans text-[14.5px] font-light leading-[1.82] ${
                      isEmerald ? "text-ivory-muted/80" : "text-obsidian/70"
                    }`}
                  >
                    {card.description}
                  </p>

                  <div className="relative z-10 mt-auto pt-8">
                    <ul
                      className={`grid gap-x-6 gap-y-2.5 border-t pt-6 ${
                        isWide ? "sm:grid-cols-2" : "grid-cols-1"
                      } ${
                        isEmerald
                          ? "border-[rgba(216,176,92,0.22)]"
                          : "border-obsidian/10"
                      }`}
                    >
                      {card.points.map((point) => (
                        <li
                          key={point}
                          className={`flex items-start gap-2.5 font-sans text-[12.5px] font-light leading-[1.65] ${
                            isEmerald ? "text-ivory/85" : "text-obsidian/75"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-[0.42rem] size-1.5 shrink-0 rounded-full ${
                              isEmerald ? "bg-gold" : "bg-gold-deep"
                            }`}
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
