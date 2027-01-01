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
  const reduceRef = useRef(reduceMotion);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    reduceRef.current = reduceMotion;
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion || paused) return;
    const id = window.setInterval(() => {
      if (pausedRef.current || reduceRef.current) return;
      setIndex((i) => (i + 1) % length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [length, paused, reduceMotion]);

  return [index, setIndex] as const;
}

function PanelBadge({
  pro,
  active,
  onRequest,
}: {
  pro: LineupProfessional;
  active: boolean;
  onRequest: () => void;
}) {
  return (
    <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 sm:inset-x-4 sm:bottom-4">
      <div
        className={`overflow-hidden rounded-[14px] border backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-500 ${
          active
            ? "border-[rgba(216,176,92,0.55)] bg-[rgba(4,26,18,0.8)] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.95)]"
            : "border-[rgba(216,176,92,0.24)] bg-[rgba(4,26,18,0.48)]"
        }`}
      >
        <div className="px-3.5 py-3 sm:px-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-sans text-[8px] font-semibold uppercase tracking-[0.22em] text-gold-light/90 sm:text-[9px]">
                {pro.label}
              </p>
              {active ? (
                <p className="mt-1 font-display text-[1.05rem] font-medium leading-[1.15] tracking-[-0.01em] text-ivory sm:text-[1.2rem]">
                  {pro.tagline}
                </p>
              ) : null}
            </div>
            <span
              aria-hidden="true"
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/35 text-gold-light transition-[background-color,color,transform] duration-500 ${active ? "scale-100 bg-gold text-obsidian" : "bg-obsidian/20"}`}
            >
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </span>
          </div>

          <div
            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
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
                  tabIndex={active ? 0 : -1}
                  onClick={(e) => {
                    e.stopPropagation();
                    onRequest();
                  }}
                  className="pointer-events-auto group/btn inline-flex min-h-[40px] items-center gap-2 rounded-full bg-gold px-4 py-2 font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors duration-300 hover:bg-gold-light"
                >
                  Request {pro.requestRole}
                  <ArrowUpRight aria-hidden="true" size={13} strokeWidth={1.6} className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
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
    <div
      onFocus={onActivate}
      onClick={onActivate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate();
        }
      }}
      tabIndex={0}
      role="button"
      aria-pressed={active}
      aria-label={`Show ${pro.label}: ${pro.tagline}`}
      className={`group relative min-w-0 overflow-hidden rounded-[20px] border outline-none transition-[flex-grow,border-color,box-shadow,filter] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
        active
          ? "z-10 border-[rgba(216,176,92,0.72)] shadow-[0_35px_90px_-35px_rgba(0,0,0,0.95),0_0_0_1px_rgba(216,176,92,0.18)]"
          : "border-[rgba(216,176,92,0.2)] shadow-[0_20px_50px_-35px_rgba(0,0,0,0.8)]"
      } ${desktop ? "cursor-default" : "cursor-pointer"}`}
      style={
        desktop
          ? {
              flexGrow: active ? 2.35 : 1,
              flexBasis: "0%",
              filter: active ? "saturate(1) brightness(1)" : "saturate(0.68) brightness(0.72)",
              willChange: "flex-grow",
            }
          : undefined
      }
    >
      <div className={`relative ${desktop ? "h-[430px] xl:h-[470px] 2xl:h-[520px]" : "h-[390px] sm:h-[440px]"}`}>
        {/* Middle wrapper: lift/scale only (no layout animation) */}
        <div
          className="absolute inset-0 transition-transform duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: active ? "scale(1.04) translateY(-4px)" : "scale(0.985) translateY(0px)",
            transformOrigin: "center 35%",
            willChange: "transform",
          }}
        >
          {/* Inner float wrapper: subtle breathing only when active */}
          <div
            className={active && !reduceMotion ? "absolute inset-0 animate-[hero-breathe_4s_ease-in-out_infinite]" : "absolute inset-0"}
          >
            {/* Fixed-width image layer centered in panel so flex resize clips, not re-crops */}
            <div className="absolute inset-y-0 left-1/2 w-[max(100%,34rem)] -translate-x-1/2 xl:w-[max(100%,38rem)]">
              <Image
                src={pro.image}
                alt={`NORA ${pro.label.toLowerCase()} professional in uniform - ${pro.tagline}`}
                fill
                priority={pro.id === "nanny" || pro.id === "housekeeper"}
                sizes={desktop ? "(min-width: 1280px) 620px, (min-width: 1024px) 560px, 100vw" : "(min-width: 640px) 80vw, 92vw"}
                className={`object-cover ${pro.objectPosition}`}
              />
            </div>
          </div>
        </div>

        {/* top/bottom atmosphere */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(4,26,18,0.14)_0%,rgba(4,26,18,0.02)_28%,rgba(4,26,18,0.28)_58%,rgba(4,26,18,0.92)_100%)]" />
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"} bg-[radial-gradient(ellipse_70%_45%_at_50%_18%,rgba(216,176,92,0.2)_0%,transparent_72%)]`} />
        {/* gold sheen */}
        <div aria-hidden="true" className={`pointer-events-none absolute -inset-y-10 -left-1/2 w-1/3 rotate-[18deg] bg-[linear-gradient(90deg,transparent,rgba(244,217,148,0.14),transparent)] transition-opacity duration-500 ${active && !reduceMotion ? "opacity-100 animate-[hero-sheen_3.2s_ease-in-out_infinite]" : "opacity-0"}`} />
        {/* active rim */}
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset transition-all duration-500 ${active ? "ring-gold/45" : "ring-transparent"}`} />

        {/* compact side label for inactive desktop panels */}
        {desktop && !active && (
          <div className="pointer-events-none absolute inset-x-0 bottom-[5.75rem] z-10 flex justify-center px-2">
            <span className="rounded-full border border-[rgba(216,176,92,0.24)] bg-obsidian/30 px-3 py-1.5 font-sans text-[8px] font-semibold uppercase tracking-[0.2em] text-ivory/90 backdrop-blur-sm">
              {pro.label}
            </span>
          </div>
        )}

        <PanelBadge pro={pro} active={active} onRequest={onRequest} />
      </div>
    </div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion() ?? false;
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useAutoCycle(LINEUP_PROFESSIONALS.length, paused, reduceMotion);
  const stageRef = useRef<HTMLDivElement>(null);
  const lastZoneRef = useRef<number>(-1);
  const { startEnquiry } = useEnquiry();
  const active = LINEUP_PROFESSIONALS[activeIndex];

  const activate = (index: number) => {
    if (index === lastZoneRef.current) return;
    lastZoneRef.current = index;
    setActiveIndex(index);
  };

  const handleStagePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const x = Math.min(Math.max(event.clientX - rect.left, 0), rect.width - 0.01);
    const zone = Math.min(LINEUP_PROFESSIONALS.length - 1, Math.floor((x / rect.width) * LINEUP_PROFESSIONALS.length));
    if (zone !== lastZoneRef.current) {
      lastZoneRef.current = zone;
      setActiveIndex(zone);
    }
  };

  const requestRole = (role: LineupProfessional["requestRole"]) => {
    startEnquiry(role, "family");
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="grain relative isolate overflow-hidden bg-primary pt-[108px] text-ivory sm:pt-[114px] lg:pt-[118px]"
      onMouseLeave={() => {
        setPaused(false);
      }}
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_8%,rgba(216,176,92,0.16)_0%,rgba(216,176,92,0.03)_35%,transparent_68%),linear-gradient(180deg,#041a12_0%,#082c1f_38%,#0a2f22_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-hairline opacity-25 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-[4vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[24vw] font-medium leading-none tracking-[0.08em] text-ivory/[0.035]">NORA</span>

      <div className="relative z-10 mx-auto w-full max-w-[1560px] px-4 pb-0 pt-1 sm:px-6 lg:px-10 lg:pt-0">
        {/* Canopy / headline */}
        <motion.div variants={container} initial="hidden" animate="show" className="relative mx-auto max-w-[900px] text-center">
          <motion.div variants={fadeUp} className="mx-auto mb-2.5 flex justify-center">
            <div className="relative h-[58px] w-[108px] overflow-hidden rounded-[14px] border border-[rgba(216,176,92,0.5)] bg-[radial-gradient(ellipse_75%_75%_at_50%_45%,rgba(8,44,31,0.72)_0%,rgba(4,26,18,0.92)_100%)] shadow-[0_20px_45px_-20px_rgba(0,0,0,0.9)] sm:h-[66px] sm:w-[122px]">
              <Image src="/brand/nora-emblem.png" alt="NORA illustrated emblem: a nanny holding a child beneath a gold shelter roof" fill priority sizes="122px" className="object-contain object-center px-2 pb-4 pt-1.5" />
              <span className="absolute inset-x-0 bottom-1 z-10 text-center font-sans text-[5.5px] font-medium uppercase tracking-[0.22em] text-gold-light/85 sm:text-[6px]">NAIROBI &bull; KENYA</span>
            </div>
          </motion.div>

          <motion.p variants={fadeUp} className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(216,176,92,0.35)] bg-obsidian/25 px-3.5 py-1.5 font-sans text-[8.5px] font-medium uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm sm:text-[9px]">
            <span aria-hidden="true" className="size-1.5 animate-pulse-soft rounded-full bg-gold" />
            Our Professionals, Your Peace of Mind
          </motion.p>

          <h1 id="hero-heading" className="mt-3 font-display text-[clamp(1.9rem,6.5vw,4rem)] font-medium leading-[0.92] tracking-[-0.03em] text-ivory lg:text-[clamp(2.35rem,3.5vw,3.7rem)] xl:text-[clamp(2.6rem,3.5vw,4rem)]">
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

          <motion.p variants={fadeUp} className="mx-auto mt-3 max-w-[40rem] font-sans text-[13px] font-light leading-[1.7] text-ivory-muted/90 sm:text-[14px]">
            NORA is a Nairobi, Kenya-based private domestic staffing agency connecting Kenyan households with rigorously vetted nannies, housegirls, and caregivers &mdash; placed with discretion, warmth, and the dignity every professional deserves.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-4 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
            <Magnetic strength={0.14} className="inline-flex w-full sm:w-auto">
              <a href="#request" onClick={(e) => { e.preventDefault(); startEnquiry(active.requestRole, "family"); }} className="group inline-flex min-h-[46px] w-full items-center justify-center gap-3 rounded-full bg-gold px-7 py-3 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian shadow-[0_24px_55px_-24px_rgba(216,176,92,0.85)] transition-colors duration-500 hover:bg-gold-light sm:w-auto">
                Request a Curated Shortlist
                <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <p className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-ivory-muted/70">
              Hover or tap a professional
            </p>
          </motion.div>
        </motion.div>

        {/* Desktop lineup */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          ref={stageRef}
          data-cursor-suppress
          className="mx-auto mt-4 hidden max-w-[1480px] gap-2.5 lg:flex xl:gap-3"
          onPointerMove={handleStagePointerMove}
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => {
            setPaused(false);
            lastZoneRef.current = activeIndex;
          }}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setPaused(false);
              lastZoneRef.current = activeIndex;
            }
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
        <div className="mt-4 lg:hidden" onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)}>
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

          <div className="mx-auto mt-2.5 max-w-[760px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -18 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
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
