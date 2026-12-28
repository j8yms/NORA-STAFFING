"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "motion/react";
import {
  ArrowUpRight,
  Baby,
  Check,
  Clock,
  HeartHandshake,
  LockKeyhole,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { heroRoles, heroStats, type HeroRoleId } from "@/lib/content";
import { useEnquiry } from "@/components/providers/enquiry-provider";
import { GoldText } from "@/components/ui/gold-text";
import { Magnetic } from "@/components/ui/magnetic";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.14 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const lineReveal: Variants = {
  hidden: { y: "116%" },
  show: {
    y: "0%",
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

const visualReveal: Variants = {
  hidden: { opacity: 0, y: 34, scale: 1.01 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.24 },
  },
};

const roleIcons: Record<HeroRoleId, LucideIcon> = {
  nanny: Baby,
  housegirl: Sparkles,
  caregiver: HeartHandshake,
};

const rolePortraits: Record<
  HeroRoleId,
  { src: string; alt: string; position: string }
> = {
  caregiver: {
    src: "/images/nora/role-caregiver-elder.jpg",
    alt: "NORA caregiver in green uniform with a smiling elderly woman in Kenya",
    position: "object-[center_25%]",
  },
  nanny: {
    src: "/images/nora/role-nanny-toddler.jpg",
    alt: "NORA nanny in green uniform holding a happy toddler in Kenya",
    position: "object-[center_22%]",
  },
  housegirl: {
    src: "/images/nora/role-housegirl-towels.jpg",
    alt: "NORA housegirl in uniform holding neatly folded white towels in Kenya",
    position: "object-[center_20%]",
  },
};

/** Signature illustrated NORA portrait inside a gold-hairline shelter roofline. */
function ShelterEmblem({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[20px] border border-[rgba(216,176,92,0.5)] bg-[#012200] shadow-[0_38px_80px_-36px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(244,217,148,0.16)] ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 120"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[52px] w-full sm:h-[66px]"
      >
        <path
          d="M0 120 L200 8 L400 120"
          stroke="#D8B05C"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <path
          d="M22 120 L200 26 L378 120"
          stroke="#F4D994"
          strokeOpacity="0.25"
          strokeWidth="0.7"
        />
      </svg>
      <Image
        src="/brand/nora-emblem.png"
        alt="NORA illustrated emblem: a nanny holding a child beneath a gold shelter house roof"
        fill
        priority
        sizes="(min-width: 1024px) 440px, (min-width: 640px) 640px, 100vw"
        className="object-contain object-center p-3 sm:p-4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-[linear-gradient(to_top,rgba(1,34,0,0.9)_0%,transparent_100%)]"
      />
      <p className="absolute inset-x-0 bottom-2.5 z-20 text-center font-sans text-[8px] font-medium uppercase tracking-[0.24em] text-gold-light/90">
        Nairobi · Kenya
      </p>
    </div>
  );
}

export function Hero() {
  const [activeId, setActiveId] = useState<HeroRoleId>("caregiver");
  const activeRole = heroRoles.find((role) => role.id === activeId) ?? heroRoles[0];
  const ActiveIcon = roleIcons[activeRole.id];
  const { startEnquiry, setTab } = useEnquiry();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="grain relative isolate min-h-[92vh] overflow-hidden bg-primary pt-[136px] text-ivory sm:pt-[146px] lg:pt-[156px]"
    >
      {/* Atmosphere: deep emerald with a warm gold spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_62%_at_80%_36%,rgba(216,176,92,0.18)_0%,rgba(216,176,92,0.04)_38%,transparent_68%),radial-gradient(ellipse_65%_75%_at_8%_18%,rgba(14,58,42,0.95)_0%,transparent_70%),linear-gradient(135deg,#041a12_0%,#082c1f_48%,#0e3a2a_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-hairline opacity-35 [mask-image:linear-gradient(to_bottom,transparent_0%,black_24%,black_72%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[30%] left-[18%] size-[560px] rounded-full bg-[radial-gradient(circle,rgba(216,176,92,0.09)_0%,transparent_68%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[5vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[27vw] font-medium leading-none tracking-[0.08em] text-ivory/[0.04]"
      >
        NORA
      </span>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-14 px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:pb-24 lg:pt-12">
        {/* Editorial copy */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col justify-center lg:col-span-7"
        >
          <motion.div variants={fadeUp} className="w-fit">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(216,176,92,0.35)] bg-obsidian/35 px-4 py-2 font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-gold-light backdrop-blur-sm sm:text-[10px]">
              <span
                aria-hidden="true"
                className="size-1.5 animate-pulse-soft rounded-full bg-gold"
              />
              Exceptional Domestic Staffing
            </p>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-5 font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-gold-light/85 sm:text-[11px]"
          >
            Trusted Hands. Peace of Mind.
          </motion.p>

          <h1
            id="hero-heading"
            className="mt-6 font-display text-[clamp(2.15rem,9vw,2.85rem)] font-medium leading-[0.94] tracking-[-0.028em] text-ivory sm:text-[clamp(3.3rem,6.2vw,5rem)] lg:text-[clamp(3.6rem,4.8vw,5rem)]"
          >
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span variants={lineReveal} className="block will-change-transform">
                <GoldText
                  as="em"
                  className="pr-[0.05em] font-normal italic tracking-[-0.02em]"
                >
                  Exceptional
                </GoldText>{" "}
                People.
              </motion.span>
            </span>{" "}
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <motion.span variants={lineReveal} className="block will-change-transform">
                <GoldText
                  as="em"
                  className="pr-[0.05em] font-normal italic tracking-[-0.02em]"
                >
                  Exceptional
                </GoldText>{" "}
                Homes.
              </motion.span>
            </span>
          </h1>

          {/* Signature illustrated NORA portrait — immediately below the headline on mobile */}
          <motion.div variants={fadeUp} className="mt-6 lg:hidden">
            <ShelterEmblem className="aspect-[16/8] w-full" />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-[36rem] font-sans text-[14.5px] font-light leading-[1.8] text-ivory-muted/90 sm:mt-7 sm:text-[16px]"
          >
            NORA is a Nairobi, Kenya-based private domestic staffing agency
            connecting Kenyan households with rigorously vetted nannies,
            housegirls, and caregivers — placed with discretion, warmth, and the
            dignity every professional deserves.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4 md:mt-10"
          >
            <Magnetic strength={0.16} className="inline-flex w-full sm:w-auto">
              <a
                href="#concierge"
                onClick={() => setTab("family")}
                className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-gold px-6 py-4 font-sans text-[10.5px] font-semibold uppercase tracking-[0.18em] text-obsidian shadow-[0_24px_55px_-24px_rgba(216,176,92,0.85)] transition-colors duration-500 hover:bg-gold-light sm:w-auto sm:px-7"
              >
                Request a Curated Shortlist
                <ArrowUpRight
                  aria-hidden="true"
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </Magnetic>

            <Magnetic strength={0.12} className="inline-flex w-full sm:w-auto">
              <a
                href="#concierge"
                onClick={() => setTab("professional")}
                className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full border border-[rgba(216,176,92,0.42)] bg-ivory/[0.06] px-6 py-4 font-sans text-[10.5px] font-medium uppercase tracking-[0.18em] text-ivory backdrop-blur-md transition-all duration-500 hover:border-gold hover:bg-gold/10 hover:text-gold-light sm:w-auto sm:px-7"
              >
                <Sparkles
                  aria-hidden="true"
                  size={14}
                  strokeWidth={1.25}
                  className="text-gold transition-transform duration-700 group-hover:rotate-90"
                />
                Apply as a Professional
              </a>
            </Magnetic>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-10 grid max-w-[36rem] grid-cols-3 gap-4 border-t border-[rgba(216,176,92,0.22)] pt-6 sm:gap-6"
          >
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-[1.9rem] font-medium leading-none text-ivory sm:text-[2.25rem]">
                  {stat.value}
                  <span className="ml-1 font-display text-[1.05rem] font-normal italic text-gold sm:text-[1.25rem]">
                    {stat.suffix}
                  </span>
                </dd>
                <p className="mt-2 font-sans text-[8.5px] font-medium uppercase leading-[1.55] tracking-[0.16em] text-ivory-muted/75 sm:text-[9.5px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Concierge Match Card */}
        <motion.div
          variants={visualReveal}
          initial="hidden"
          animate="show"
          className="relative lg:col-span-5"
        >
          {/* Signature illustrated NORA portrait leads the desktop hero */}
          <div className="relative z-10 mb-5 hidden lg:block">
            <ShelterEmblem className="aspect-[16/8] w-full" />
          </div>

          {/* Floating gold arc inspired by the NORA swoosh */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-12 -inset-y-16 animate-float sm:-inset-x-20 sm:-inset-y-20"
          >
            <svg
              viewBox="0 0 640 640"
              fill="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient
                  id="hero-arc-a"
                  x1="60"
                  y1="560"
                  x2="590"
                  y2="70"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#D8B05C" stopOpacity="0" />
                  <stop offset="0.42" stopColor="#F4D994" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#A47B32" stopOpacity="0.15" />
                </linearGradient>
                <linearGradient
                  id="hero-arc-b"
                  x1="110"
                  y1="80"
                  x2="560"
                  y2="570"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#F4D994" stopOpacity="0.1" />
                  <stop offset="0.55" stopColor="#D8B05C" stopOpacity="0.7" />
                  <stop offset="1" stopColor="#A47B32" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle
                cx="320"
                cy="320"
                r="274"
                stroke="url(#hero-arc-a)"
                strokeWidth="1.2"
                strokeDasharray="430 270"
                transform="rotate(-32 320 320)"
              />
              <circle
                cx="320"
                cy="320"
                r="236"
                stroke="url(#hero-arc-b)"
                strokeWidth="0.8"
                strokeDasharray="150 340"
                transform="rotate(68 320 320)"
              />
              <path
                d="M28 430 C 150 160, 430 26, 610 150"
                stroke="url(#hero-arc-a)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M66 486 C 200 258, 442 140, 588 228"
                stroke="url(#hero-arc-b)"
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeDasharray="3 9"
              />
              <circle cx="610" cy="150" r="4" fill="#F4D994" fillOpacity="0.9" />
              <circle cx="66" cy="486" r="2.5" fill="#D8B05C" fillOpacity="0.75" />
            </svg>
          </div>

          <div className="grain relative z-10 overflow-hidden rounded-[20px] border border-[rgba(216,176,92,0.45)] bg-surface/60 text-ivory shadow-[0_50px_110px_-40px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(244,217,148,0.14)] backdrop-blur-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 z-20 size-64 rounded-full bg-[radial-gradient(circle,rgba(216,176,92,0.24),transparent_66%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-30 h-px bg-gradient-to-r from-transparent via-gold-light/70 to-transparent"
            />

            {/* Uniformed NORA portrait framed by a subtle roofline */}
            <div className="relative h-[210px] overflow-hidden bg-primary sm:h-[250px] xl:h-[280px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={rolePortraits[activeRole.id].src}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={rolePortraits[activeRole.id].src}
                    alt={rolePortraits[activeRole.id].alt}
                    fill
                    priority
                    sizes="(min-width: 1440px) 480px, (min-width: 1024px) 38vw, 100vw"
                    className={`object-cover ${rolePortraits[activeRole.id].position}`}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Roofline / gold hairline frame */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 120"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[68px] w-full sm:h-[82px]"
              >
                <path
                  d="M0 120 L200 8 L400 120"
                  stroke="#D8B05C"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
                <path
                  d="M22 120 L200 26 L378 120"
                  stroke="#F4D994"
                  strokeOpacity="0.22"
                  strokeWidth="0.7"
                />
              </svg>

              {/* Bottom emerald scrim — faces stay above via object-position */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-[linear-gradient(to_top,rgba(4,26,18,0.92)_0%,rgba(8,44,31,0.5)_55%,transparent_100%)]"
              />

              <div className="absolute inset-x-4 bottom-3 z-20 flex items-center justify-between gap-3 sm:inset-x-6">
                <p className="flex items-center gap-2.5 font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-gold-light">
                  <span aria-hidden="true" className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold/45" />
                    <span className="relative inline-flex size-2 rounded-full bg-gold" />
                  </span>
                  Concierge Match
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-obsidian/40 px-2.5 py-1 font-sans text-[8px] font-medium uppercase tracking-[0.18em] text-ivory-muted/85 backdrop-blur-sm">
                  <LockKeyhole aria-hidden="true" size={10} strokeWidth={1.5} />
                  Confidential
                </span>
              </div>
            </div>

            {/* Overlapping frosted glass panel */}
            <div className="relative z-10 -mt-5 rounded-t-[20px] border-t border-gold/25 bg-surface/75 p-4 backdrop-blur-2xl sm:p-7 xl:p-8">
              <div className="relative z-10">

              {/* Role pills */}
              <div
                role="group"
                aria-label="Preview a role"
                className="mt-5 grid grid-cols-3 gap-1.5 rounded-full border border-gold/20 bg-obsidian/35 p-1.5"
              >
                {heroRoles.map((role) => {
                  const selected = role.id === activeRole.id;

                  return (
                    <button
                      key={role.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveId(role.id)}
                      className={`relative inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full px-1 font-sans text-[7.5px] font-semibold uppercase tracking-[0.02em] transition-colors duration-300 sm:px-2 sm:text-[10px] sm:tracking-[0.08em] xl:text-[10.5px] ${
                        selected
                          ? "text-obsidian"
                          : "text-ivory-muted/75 hover:text-gold-light"
                      }`}
                    >
                      {selected ? (
                        <motion.span
                          layoutId="hero-role-pill"
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-light via-gold to-gold shadow-[0_10px_25px_-12px_rgba(216,176,92,0.9)]"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      ) : null}
                      <span className="relative z-10">{role.pill}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated role detail */}
              <div
                aria-live="polite"
                className="relative mt-6 min-h-[330px] sm:min-h-[318px]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeRole.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{
                      duration: 0.34,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-sans text-[8px] font-medium uppercase leading-[1.6] tracking-[0.19em] text-gold-light/75 sm:text-[8.5px]">
                          {activeRole.arrangement}
                        </p>
                        <h2 className="mt-2 font-display text-[1.9rem] font-medium leading-[1.04] tracking-[-0.02em] text-ivory sm:text-[2.15rem] xl:text-[2.3rem]">
                          {activeRole.title}
                        </h2>
                      </div>
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-obsidian/30 text-gold-light">
                        <ActiveIcon
                          aria-hidden="true"
                          size={19}
                          strokeWidth={1.25}
                        />
                      </span>
                    </div>

                    <p className="mt-3.5 font-sans text-[13.5px] font-light leading-[1.8] text-ivory-muted/80">
                      {activeRole.description}
                    </p>

                    <ul
                      aria-label={`${activeRole.pill} vetting highlights`}
                      className="mt-5 space-y-2.5"
                    >
                      {activeRole.criteria.map((criterion) => (
                        <li
                          key={criterion}
                          className="flex items-start gap-3 font-sans text-[12.5px] font-light leading-[1.65] text-ivory/90"
                        >
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/10 text-gold-light">
                            <Check
                              aria-hidden="true"
                              size={11}
                              strokeWidth={2}
                            />
                          </span>
                          {criterion}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Availability metric + shortlist action */}
              <div className="mt-5 flex flex-col gap-4 border-t border-[rgba(216,176,92,0.22)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-obsidian/30 text-gold-light">
                    <Clock aria-hidden="true" size={17} strokeWidth={1.25} />
                  </span>
                  <div>
                    <p className="font-display text-[1.55rem] font-medium italic leading-none">
                      <GoldText>{activeRole.availability}</GoldText>
                    </p>
                    <p className="mt-1.5 font-sans text-[8.5px] font-medium uppercase tracking-[0.16em] text-ivory-muted/75">
                      {activeRole.availabilityNote}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => startEnquiry(activeRole.enquiryRole, "family")}
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 font-sans text-[9.5px] font-semibold uppercase tracking-[0.17em] text-gold-light transition-all duration-500 hover:border-gold hover:bg-gold hover:text-obsidian"
                >
                  Request shortlist
                  <ArrowUpRight
                    aria-hidden="true"
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
              </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
