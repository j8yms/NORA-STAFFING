"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import {
  ArrowUpRight,
  BadgeCheck,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Star,
  type LucideIcon,
} from "lucide-react";

import { LINEUP_PROFESSIONALS, type LineupProfessional } from "@/lib/roles";
import { useEnquiry } from "@/components/providers/enquiry-provider";
import { GoldText } from "@/components/ui/gold-text";
import { Magnetic } from "@/components/ui/magnetic";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const lineReveal: Variants = {
  hidden: { y: "112%" },
  show: {
    y: "0%",
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
  },
};

const trustBadges: { label: string; icon: LucideIcon }[] = [
  { label: "Trusted & Reliable", icon: ShieldCheck },
  { label: "Well-Trained Professionals", icon: BadgeCheck },
  { label: "Carefully Matched", icon: HeartHandshake },
  { label: "Premium Service", icon: Star },
];

function useAutoCycle(length: number, paused: boolean, reduceMotion: boolean) {
  const [index, setIndex] = useState(1); // default Nanny (index 1)
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (reduceMotion || paused) return;
    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      setIndex((i) => (i + 1) % length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [length, paused, reduceMotion]);

  return [index, setIndex] as const;
}

function PanelBadge({
  pro,
  active,
  reduceMotion,
  onRequest,
}: {
  pro: LineupProfessional;
  active: boolean;
  reduceMotion: boolean;
  onRequest: () => void;
}) {
  return (
    <div
      className={`absolute inset-x-3 bottom-3 z-20 transition-all duration-500 sm:inset-x-4 sm:bottom-4 ${active ? "translate-y-0" : "translate-y-0"}`}
    >
      <div
        className={`overflow-hidden rounded-[14px] border backdrop-blur-md transition-all duration-500 ${
          active
            ? "border-[rgba(216,176,92,0.55)] bg-[rgba(4,26,18,0.78)] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.95)]"
            : "border-[rgba(216,176,92,0.28)] bg-[rgba(4,26,18,0.58)]"
        }`}
      >
        <div className="px-3.5 py-3 sm:px-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-sans text-[8px] font-semibold uppercase tracking-[0.22em] text-gold-light/90 sm:text-[9px]">
                {pro.label}
              </p>
              <p className={`mt-1 font-display text-[1rem] font-medium leading-[1.15] tracking-[-0.01em] text-ivory sm:text-[1.15rem] ${active ? "" : "line-clamp-2"}`}>
                {pro.tagline}
              </p>
            </div>
            <span
              aria-hidden="true"
              className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/35 text-gold-light transition-all duration-500 sm:flex ${active ? "bg-gold text-obsidian" : "bg-obsidian/20"}`}
            >
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </span>
          </div>

          <AnimatePresence initial={false}>
            {active && (
              <motion.div
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <ul className="mt-3 space-y-1.5 border-t border-[rgba(216,176,92,0.2)] pt-3">
                  {pro.criteria.map((c) => (
                    <li key={c} className="flex items-start gap-2 font-sans text-[10.5px] font-light leading-[1.55] text-ivory-muted/88 sm:text-[11px]">
                      <span aria-hidden="true" className="mt-[0.38rem] size-1.5 shrink-0 rounded-full bg-gold" />
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-1.5 font-sans text-[8px] font-medium uppercase tracking-[0.16em] text-gold-light/85">
                    <Clock aria-hidden="true" size={11} strokeWidth={1.4} />
                    {pro.availability}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRequest();
                    }}
                    className="group/btn inline-flex min-h-[40px] items-center gap-2 rounded-full bg-gold px-4 py-2 font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors duration-300 hover:bg-gold-light"
                  >
                    Request {pro.requestRole}
                    <ArrowUpRight aria-hidden="true" size={13} strokeWidth={1.6} className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ProPanel({
  pro,
  active,
  reduceMotion,
  onActivate,
  onRequest,
  desktop,
}: {
  pro: LineupProfessional;
  active: boolean;
  reduceMotion: boolean;
  onActivate: () => void;
  onRequest: () => void;
  desktop: boolean;
}) {
  return (
    <motion.div
      layout={desktop && !reduceMotion}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      tabIndex={0}
      role="button"
      aria-pressed={active}
      aria-label={`Show ${pro.label}: ${pro.tagline}`}
      className={`group relative min-w-0 cursor-pointer overflow-hidden rounded-[20px] border outline-none transition-[border-color,box-shadow,filter] duration-500 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
        active
          ? "border-[rgba(216,176,92,0.7)] shadow-[0_35px_90px_-35px_rgba(0,0,0,0.95),0_0_0_1px_rgba(216,176,92,0.18)]"
          : "border-[rgba(216,176,92,0.2)] shadow-[0_20px_50px_-35px_rgba(0,0,0,0.8)]"
      }`}
      animate={
        desktop
          ? {
              flexGrow: active ? 2.35 : 1,
              flexBasis: 0,
              filter: active ? "saturate(1) brightness(1)" : "saturate(0.72) brightness(0.72)",
            }
          : { opacity: 1 }
      }
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      style={desktop ? { flexGrow: active ? 2.35 : 1, flexBasis: 0 } : undefined}
    >
      <div className={`relative ${desktop ? "h-[520px] xl:h-[560px]" : "h-[430px] sm:h-[480px]"}`}>
        <motion.div
          className="absolute inset-0"
          animate={
            reduceMotion
              ? { scale: active ? 1 : 0.98 }
              : active
                ? { scale: 1.06, y: [0, -5, 0] }
                : { scale: 0.96, y: 0 }
          }
          transition={
            reduceMotion
              ? { duration: 0.35 }
              : active
                ? {
                    scale: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                    y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
                  }
                : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <Image
            src={pro.image}
            alt={`NORA ${pro.label.toLowerCase()} professional in uniform - ${pro.tagline}`}
            fill
            priority={pro.id === "nanny" || pro.id === "housekeeper"}
            sizes={desktop ? "(min-width: 1280px) 28vw, (min-width: 1024px) 24vw, 100vw" : "(min-width: 640px) 70vw, 88vw"}
            className={`object-cover ${pro.objectPosition}`}
          />
        </motion.div>

        {/* top/bottom atmosphere */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(4,26,18,0.18)_0%,rgba(4,26,18,0.02)_28%,rgba(4,26,18,0.28)_58%,rgba(4,26,18,0.9)_100%)]" />
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"} bg-[radial-gradient(ellipse_70%_45%_at_50%_18%,rgba(216,176,92,0.22)_0%,transparent_72%)]`} />
        {/* gold sheen */}
        {active && !reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-y-10 -left-1/2 w-1/3 rotate-[18deg] bg-[linear-gradient(90deg,transparent,rgba(244,217,148,0.16),transparent)]"
            animate={{ x: ["0%", "420%"] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
          />
        )}
        {/* active rim */}
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset transition-all duration-500 ${active ? "ring-gold/45" : "ring-transparent"}`} />

        {/* compact side label for inactive desktop panels */}
        {desktop && !active && (
          <div className="pointer-events-none absolute inset-x-0 bottom-24 z-10 flex justify-center px-2">
            <span className="rounded-full border border-[rgba(216,176,92,0.28)] bg-obsidian/35 px-3 py-1.5 font-sans text-[8px] font-semibold uppercase tracking-[0.2em] text-ivory/90 backdrop-blur-sm">
              {pro.label}
            </span>
          </div>
        )}

        <PanelBadge pro={pro} active={active} reduceMotion={reduceMotion} onRequest={onRequest} />
      </div>
    </motion.div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion() ?? false;
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useAutoCycle(LINEUP_PROFESSIONALS.length, paused, reduceMotion);
  const { startEnquiry } = useEnquiry();
  const active = LINEUP_PROFESSIONALS[activeIndex];

  const activate = (index: number) => {
    setActiveIndex(index);
  };

  const requestRole = (role: LineupProfessional["requestRole"]) => {
    startEnquiry(role, "family");
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="grain relative isolate overflow-hidden bg-primary pt-[128px] text-ivory sm:pt-[136px] lg:pt-[142px]"
      onMouseLeave={() => setPaused(false)}
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_8%,rgba(216,176,92,0.16)_0%,rgba(216,176,92,0.03)_35%,transparent_68%),linear-gradient(180deg,#041a12_0%,#082c1f_38%,#0a2f22_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-hairline opacity-25 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-[4vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[24vw] font-medium leading-none tracking-[0.08em] text-ivory/[0.035]">NORA</span>

      <div className="relative z-10 mx-auto w-full max-w-[1560px] px-4 pb-0 pt-4 sm:px-6 lg:px-10">
        {/* Canopy / headline */}
        <motion.div variants={container} initial="hidden" animate="show" className="relative mx-auto max-w-[980px] text-center">
          <motion.div variants={fadeUp} className="mx-auto mb-4 flex justify-center">
            <div className="relative h-[74px] w-[132px] overflow-hidden rounded-[16px] border border-[rgba(216,176,92,0.5)] bg-[radial-gradient(ellipse_75%_75%_at_50%_45%,rgba(8,44,31,0.72)_0%,rgba(4,26,18,0.92)_100%)] shadow-[0_20px_45px_-20px_rgba(0,0,0,0.9)] sm:h-[84px] sm:w-[150px]">
              <Image src="/brand/nora-emblem.png" alt="NORA illustrated emblem: a nanny holding a child beneath a gold shelter roof" fill priority sizes="150px" className="object-contain object-center px-2 pb-5 pt-1.5" />
              <span className="absolute inset-x-0 bottom-1.5 z-10 text-center font-sans text-[6px] font-medium uppercase tracking-[0.24em] text-gold-light/85 sm:text-[6.5px]">Nairobi ? Kenya</span>
            </div>
          </motion.div>

          <motion.p variants={fadeUp} className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(216,176,92,0.35)] bg-obsidian/25 px-4 py-2 font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-gold-light backdrop-blur-sm sm:text-[10px]">
            <span aria-hidden="true" className="size-1.5 animate-pulse-soft rounded-full bg-gold" />
            Our Professionals, Your Peace of Mind
          </motion.p>

          <h1 id="hero-heading" className="mt-5 font-display text-[clamp(2.2rem,7.2vw,4.8rem)] font-medium leading-[0.94] tracking-[-0.03em] text-ivory">
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span variants={lineReveal} className="block will-change-transform">
                <GoldText as="em" className="pr-[0.04em] font-normal italic tracking-[-0.02em]">Exceptional</GoldText> People.
              </motion.span>
            </span>{" "}
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <motion.span variants={lineReveal} className="block will-change-transform">
                <GoldText as="em" className="pr-[0.04em] font-normal italic tracking-[-0.02em]">Exceptional</GoldText> Homes.
              </motion.span>
            </span>
          </h1>

          <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-[44rem] font-sans text-[14px] font-light leading-[1.85] text-ivory-muted/90 sm:text-[16px]">
            NORA is a Nairobi, Kenya-based private domestic staffing agency connecting Kenyan households with rigorously vetted nannies, housegirls, and caregivers ? placed with discretion, warmth, and the dignity every professional deserves.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic strength={0.14} className="inline-flex w-full sm:w-auto">
              <a href="#request" onClick={(e) => { e.preventDefault(); startEnquiry(active.requestRole, "family"); }} className="group inline-flex min-h-[50px] w-full items-center justify-center gap-3 rounded-full bg-gold px-7 py-3.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian shadow-[0_24px_55px_-24px_rgba(216,176,92,0.85)] transition-colors duration-500 hover:bg-gold-light sm:w-auto">
                Request a Curated Shortlist
                <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <p className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-ivory-muted/70">
              Staff Match ? Hover or tap a professional
            </p>
          </motion.div>
        </motion.div>

        {/* Desktop lineup */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mx-auto mt-10 hidden max-w-[1480px] gap-3 lg:flex xl:gap-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
          }}
        >
          {LINEUP_PROFESSIONALS.map((pro, index) => (
            <ProPanel
              key={pro.id}
              pro={pro}
              active={index === activeIndex}
              reduceMotion={reduceMotion}
              onActivate={() => activate(index)}
              onRequest={() => requestRole(pro.requestRole)}
              desktop
            />
          ))}
        </motion.div>

        {/* Mobile/tablet lineup */}
        <div className="mt-8 lg:hidden" onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)}>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
            {LINEUP_PROFESSIONALS.map((pro, index) => (
              <button
                key={pro.id}
                type="button"
                onClick={() => activate(index)}
                aria-pressed={index === activeIndex}
                className={`min-h-[44px] shrink-0 rounded-full border px-4 py-2 font-sans text-[9px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                  index === activeIndex
                    ? "border-gold bg-gold text-obsidian"
                    : "border-[rgba(216,176,92,0.28)] bg-obsidian/20 text-ivory-muted/85"
                }`}
              >
                {pro.label}
              </button>
            ))}
          </div>

          <div className="mx-auto mt-4 max-w-[760px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProPanel
                  pro={active}
                  active
                  reduceMotion={reduceMotion}
                  onActivate={() => {}}
                  onRequest={() => requestRole(active.requestRole)}
                  desktop={false}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Trust ribbon */}
        <div className="mt-6 border-y border-[rgba(216,176,92,0.28)] bg-[linear-gradient(90deg,rgba(4,26,18,0.88)_0%,rgba(8,44,31,0.78)_50%,rgba(4,26,18,0.88)_100%)] px-4 py-4 backdrop-blur-sm sm:px-6">
          <div className="mx-auto grid max-w-[1480px] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {trustBadges.map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3 px-1 py-1">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-obsidian/25 text-gold-light">
                  <Icon aria-hidden="true" size={16} strokeWidth={1.3} />
                </span>
                <span className="font-sans text-[9px] font-medium uppercase leading-[1.55] tracking-[0.16em] text-ivory/88 sm:text-[10px]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
