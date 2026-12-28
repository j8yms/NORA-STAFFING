"use client";

import {
  ArrowRight,
  Baby,
  HeartHandshake,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { services, type ServiceIcon } from "@/lib/content";
import { useEnquiry } from "@/components/providers/enquiry-provider";
import { EditorialImage } from "@/components/ui/editorial-image";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

const iconMap: Record<ServiceIcon, LucideIcon> = {
  nanny: Baby,
  housegirl: Sparkles,
  caregiver: HeartHandshake,
};

export function Services() {
  const { startEnquiry } = useEnquiry();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="grain relative isolate overflow-hidden bg-obsidian py-24 text-ivory sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-emerald opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[12%] top-[18%] size-[560px] rounded-full bg-[radial-gradient(circle,rgba(216,176,92,0.09)_0%,transparent_68%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="02" tone="light">
                Our services
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="services-heading"
                className="mt-6 max-w-[14ch] font-display text-[clamp(2.7rem,5.1vw,5.1rem)] font-medium leading-[0.98] tracking-[-0.026em] text-ivory"
              >
                The people who make a house feel like{" "}
                <em className="font-normal italic text-gradient-gold">
                  home.
                </em>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <Reveal delay={0.12}>
              <p className="max-w-[28rem] font-sans text-[15px] font-light leading-[1.85] text-ivory-muted/80 lg:ml-auto">
                Three essential roles, placed with care. From childcare to home
                support and elder care, we connect African households with
                trusted professionals — with dignity for everyone involved.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];

            return (
              <Reveal key={service.id} delay={index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-[rgba(216,176,92,0.28)] bg-surface/65 shadow-[0_35px_80px_-52px_rgba(0,0,0,0.95)] backdrop-blur-sm transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-[0_50px_105px_-45px_rgba(0,0,0,0.95)] focus-within:border-gold/60">
                  <div className="relative">
                    <EditorialImage
                      src={service.image}
                      alt={service.imageAlt}
                      sizes="(min-width: 1440px) 416px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      overlay="emerald"
                      imageClassName={service.imagePosition}
                      className="aspect-[4/5] w-full"
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between p-5 sm:p-6">
                      <span className="font-display text-[2.4rem] font-medium italic leading-none text-gold-light drop-shadow-[0_2px_14px_rgba(4,26,18,0.85)] sm:text-[2.7rem]">
                        {service.index}
                      </span>
                      <span className="flex size-11 items-center justify-center rounded-full border border-gold/40 bg-obsidian/55 text-gold-light backdrop-blur-md transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
                        <Icon
                          aria-hidden="true"
                          size={19}
                          strokeWidth={1.25}
                        />
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
                    <p className="font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-gold-light/80">
                      {service.meta}
                    </p>

                    <h3 className="mt-3.5 max-w-[14ch] font-display text-[2rem] font-medium uppercase leading-[1.02] tracking-[0.01em] text-ivory transition-colors duration-500 group-hover:text-gold-light sm:text-[2.2rem]">
                      {service.title}
                    </h3>

                    <p className="mt-4 font-sans text-[14px] font-light leading-[1.82] text-ivory-muted/80 sm:text-[15px]">
                      {service.description}
                    </p>

                    <p className="mt-4 flex items-start gap-2.5 font-sans text-[12.5px] font-light leading-[1.75] text-gold-light/85">
                      <span
                        aria-hidden="true"
                        className="mt-[0.62rem] h-px w-5 shrink-0 bg-gold/60"
                      />
                      {service.supporting}
                    </p>

                    <div className="mt-auto pt-7">
                      <div className="flex items-center justify-between gap-4 border-t border-[rgba(216,176,92,0.2)] pt-5">
                        <button
                          type="button"
                          onClick={() =>
                            startEnquiry(service.enquiryRole, "family")
                          }
                          aria-label={`Inquire for ${service.title} — pre-selects ${service.enquiryRole} in the concierge form`}
                          className="group/link inline-flex min-h-[44px] items-center gap-2.5 rounded-full font-sans text-[10.5px] font-semibold uppercase tracking-[0.18em] text-gold-light transition-colors duration-300 hover:text-gold focus-visible:text-gold"
                        >
                          Inquire for this role
                          <ArrowRight
                            aria-hidden="true"
                            size={15}
                            strokeWidth={1.5}
                            className="transition-transform duration-500 group-hover/link:translate-x-1"
                          />
                        </button>
                        <span className="hidden shrink-0 font-sans text-[9px] font-medium uppercase tracking-[0.18em] text-ivory-muted/70 sm:inline">
                          48–72 hrs
                        </span>
                      </div>
                    </div>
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
