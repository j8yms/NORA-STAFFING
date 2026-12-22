"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

import { processSteps } from "@/lib/content";
import { EditorialImage } from "@/components/ui/editorial-image";
import { GoldText } from "@/components/ui/gold-text";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

type StandardProps = {
  /** Resolved URL for /brand/nora-office.jpg, or null to show the fallback panel. */
  officeImageUrl?: string | null;
};

export function Standard({ officeImageUrl = null }: StandardProps) {
  const timelineRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 62%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  return (
    <section
      id="standard"
      aria-labelledby="standard-heading"
      className="grain relative isolate border-t border-[rgba(216,176,92,0.18)] bg-primary py-24 text-ivory sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_4%_18%,rgba(14,58,42,0.95)_0%,transparent_70%),radial-gradient(ellipse_46%_46%_at_94%_8%,rgba(216,176,92,0.13)_0%,transparent_68%)]" />
        <div className="absolute inset-0 bg-grid-hairline opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Sticky introduction + office visual (only when the viewport is tall enough) */}
          <div className="lg:col-span-5">
            <div className="standard-sticky">
              <Reveal>
                <SectionLabel index="03" tone="light">
                  The NORA Standard
                </SectionLabel>
              </Reveal>

              <Reveal delay={0.05}>
                <h2
                  id="standard-heading"
                  className="mt-6 max-w-[12ch] font-display text-[clamp(2.7rem,4.5vw,4.55rem)] font-medium leading-[0.98] tracking-[-0.026em] text-ivory"
                >
                  A search as considered as the home{" "}
                  <em className="font-normal italic text-gradient-gold">
                    itself.
                  </em>
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-6 max-w-[30rem] font-sans text-[15px] font-light leading-[1.85] text-ivory-muted/80">
                  Our process is deliberately unhurried and quietly exacting.
                  We would rather understand a household deeply than fill a
                  vacancy quickly — because the right placement is measured in
                  years, not weeks.
                </p>
              </Reveal>

              <Reveal delay={0.14} className="mt-9">
                <figure className="group">
                  <EditorialImage
                    src={officeImageUrl}
                    alt="The NORA office — a calm, elegant setting for private client consultations"
                    label="The NORA office · By appointment"
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    overlay="emerald"
                    className="aspect-[16/10] w-full shadow-[0_45px_95px_-45px_rgba(0,0,0,0.85)]"
                  />
                  <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-ivory-muted/75">
                    <span>Private consultations · By appointment</span>
                    <span className="text-gold-light/80">
                      Nairobi · Across Africa
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>

          {/* Scroll-linked timeline */}
          <div className="lg:col-span-7 lg:pl-2 xl:pl-6">
            <ol ref={timelineRef} className="relative space-y-5 sm:space-y-6">
              {/* Gold connector line */}
              <div
                aria-hidden="true"
                className="absolute bottom-8 left-7 top-8 w-px bg-[rgba(216,176,92,0.22)] sm:left-8"
              />
              <motion.div
                aria-hidden="true"
                style={{ scaleY: progress }}
                className="absolute bottom-8 left-7 top-8 w-px origin-top bg-gradient-to-b from-gold-light via-gold to-gold-deep shadow-[0_0_14px_rgba(216,176,92,0.55)] sm:left-8"
              />

              {processSteps.map((step, index) => (
                <li key={step.number}>
                  <Reveal
                    delay={index * 0.06}
                    className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-6"
                  >
                    <div className="relative flex justify-center">
                      <span className="relative z-10 flex size-14 items-center justify-center rounded-full border border-gold/50 bg-primary font-display text-[1.5rem] font-medium italic leading-none text-gold-light shadow-[0_0_0_7px_rgba(8,44,31,0.92),0_14px_30px_-16px_rgba(0,0,0,0.8)] sm:size-16 sm:text-[1.7rem]">
                        {step.number}
                      </span>
                    </div>

                    <div className="group rounded-[20px] border border-[rgba(216,176,92,0.22)] bg-obsidian/30 p-6 backdrop-blur-sm transition-all duration-500 hover:border-gold/50 hover:bg-obsidian/45 sm:p-7 lg:p-8">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 font-sans text-[8.5px] font-medium uppercase tracking-[0.2em] text-gold-light">
                          {step.meta}
                        </span>
                        <span className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-ivory-muted/70">
                          Step {index + 1} of 4
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-[1.9rem] font-medium leading-[1.08] tracking-[-0.018em] text-ivory sm:text-[2.2rem]">
                        {step.title}
                      </h3>

                      <p className="mt-3.5 max-w-[37rem] font-sans text-[14px] font-light leading-[1.85] text-ivory-muted/80 sm:text-[15px]">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal delay={0.08} className="mt-6">
              <div className="flex flex-col gap-4 rounded-[20px] border border-gold/25 bg-gold/[0.07] p-6 sm:ml-[88px] sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div>
                  <p className="font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-gold-light">
                    The NORA promise
                  </p>
                  <p className="mt-2 font-display text-[1.55rem] font-medium leading-[1.18] text-ivory">
                    <GoldText className="italic">90 days</GoldText> of
                    aftercare, structured check-ins and a replacement guarantee.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
