import { Quote } from "lucide-react";

import { testimonials } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="grain grain-light relative isolate overflow-hidden bg-ivory py-24 text-obsidian sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_46%_42%_at_8%_6%,rgba(216,176,92,0.16)_0%,transparent_70%),radial-gradient(ellipse_40%_40%_at_96%_94%,rgba(14,58,42,0.06)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="06" tone="dark">
                In their words
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="testimonials-heading"
                className="mt-6 max-w-[15ch] font-display text-[clamp(2.7rem,5vw,4.9rem)] font-medium leading-[0.98] tracking-[-0.026em] text-obsidian"
              >
                The highest compliment is a household{" "}
                <em className="font-normal italic text-gold-deep">at ease.</em>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <Reveal delay={0.12}>
              <p className="max-w-[28rem] font-sans text-[15px] font-light leading-[1.85] text-obsidian/70 lg:ml-auto">
                Most of our work arrives through the recommendations of the
                families we already serve. These are a few of their words,
                shared with their kind permission.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-16 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              delay={index * 0.09}
              className="h-full"
            >
              <figure className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-gold-deep/25 bg-[#FBF8F1] p-7 text-obsidian shadow-[0_30px_70px_-52px_rgba(4,26,18,0.4)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-gold-deep/55 hover:shadow-[0_48px_95px_-46px_rgba(4,26,18,0.35)] sm:p-8 lg:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-[radial-gradient(circle,rgba(216,176,92,0.2)_0%,transparent_66%)] opacity-70 transition-opacity duration-700 group-hover:opacity-100"
                />

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="font-display text-[5.4rem] font-semibold leading-[0.6] text-gold-deep"
                  >
                    &ldquo;
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold-deep/30 bg-ivory text-gold-ink transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-gold-light">
                    <Quote aria-hidden="true" size={16} strokeWidth={1.25} />
                  </span>
                </div>

                <blockquote className="relative z-10 mt-5 flex-1">
                  <p className="font-display text-[1.5rem] font-normal italic leading-[1.36] tracking-[-0.012em] text-obsidian sm:text-[1.6rem] lg:text-[1.55rem] xl:text-[1.68rem]">
                    {testimonial.quote}
                    <span
                      aria-hidden="true"
                      className="ml-0.5 font-display text-[2.2rem] not-italic leading-none text-gold-deep"
                    >
                      &rdquo;
                    </span>
                  </p>
                </blockquote>

                <figcaption className="relative z-10 mt-8 flex items-center gap-3.5 border-t border-obsidian/10 pt-6">
                  <span
                    aria-hidden="true"
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold-deep/35 bg-ivory font-display text-[1.15rem] font-medium italic leading-none text-gold-ink"
                  >
                    {testimonial.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[1.25rem] font-medium leading-tight text-obsidian">
                      {testimonial.name}
                    </p>
                    <p className="mt-1 font-sans text-[9px] font-medium uppercase leading-[1.6] tracking-[0.16em] text-obsidian/65">
                      {testimonial.detail}
                    </p>
                  </div>
                </figcaption>

                <p className="relative z-10 mt-5 inline-flex w-fit items-center rounded-full border border-gold-deep/30 bg-ivory px-3.5 py-1.5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.18em] text-gold-ink">
                  {testimonial.placement}
                </p>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
