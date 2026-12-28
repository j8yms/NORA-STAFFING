"use client";

import Image from "next/image";
import { useState } from "react";

import { GoldText } from "@/components/ui/gold-text";

type EditorialImageProps = {
  /** Primary image URL. When null, the styled fallback (or fallbackSrc) is shown. */
  src?: string | null;
  alt: string;
  /** Optional second image tried if the primary fails to load. */
  fallbackSrc?: string;
  /** Sizing + aspect classes, e.g. "aspect-[4/3] w-full". */
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Tint treatment layered over the photograph. */
  overlay?: "emerald" | "warm" | "none";
  /** Caption used inside the designed fallback panel. */
  label?: string;
  /** Optional object-position utility class to keep faces/subjects above scrims. */
  imageClassName?: string;
};

type ImageStage = "primary" | "fallback" | "failed";

const overlayClass: Record<NonNullable<EditorialImageProps["overlay"]>, string> = {
  emerald:
    "bg-[linear-gradient(to_top,rgba(4,26,18,0.78)_0%,rgba(8,44,31,0.22)_46%,rgba(8,44,31,0.04)_100%)]",
  warm: "bg-[linear-gradient(135deg,rgba(164,123,50,0.26)_0%,rgba(8,44,31,0.28)_52%,rgba(4,26,18,0.62)_100%)] mix-blend-multiply",
  none: "",
};

/**
 * Editorial photograph with a subtle inner gold border, warm emerald tint and
 * a grayscale-to-colour reveal on hover. If the image is missing or broken,
 * an on-brand emerald/gold panel takes its place so the layout never breaks.
 */
export function EditorialImage({
  src = null,
  alt,
  fallbackSrc,
  className = "",
  sizes = "(min-width: 1440px) 1344px, (min-width: 1024px) 90vw, 100vw",
  priority = false,
  overlay = "emerald",
  label,
  imageClassName = "",
}: EditorialImageProps) {
  const [stage, setStage] = useState<ImageStage>(
    src ? "primary" : fallbackSrc ? "fallback" : "failed",
  );
  const [loaded, setLoaded] = useState(false);

  const activeSrc =
    stage === "primary" ? src : stage === "fallback" ? fallbackSrc : null;

  const handleError = () => {
    setLoaded(false);
    if (stage === "primary" && fallbackSrc) {
      setStage("fallback");
      return;
    }
    setStage("failed");
  };

  const failed = stage === "failed" || !activeSrc;

  return (
    <div
      className={`editorial-image group/editorial relative isolate overflow-hidden rounded-[20px] bg-primary ${className}`}
    >
      {/* Base emerald atmosphere — visible while loading and behind fallbacks */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_75%_at_82%_8%,rgba(216,176,92,0.26)_0%,transparent_58%),radial-gradient(ellipse_70%_70%_at_8%_92%,rgba(14,58,42,0.95)_0%,transparent_68%),linear-gradient(140deg,#0e3a2a_0%,#082c1f_48%,#041a12_100%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
      >
        <circle
          cx="330"
          cy="60"
          r="150"
          stroke="#D8B05C"
          strokeOpacity="0.35"
          strokeWidth="0.8"
          strokeDasharray="260 300"
          transform="rotate(-24 330 60)"
        />
        <circle
          cx="330"
          cy="60"
          r="118"
          stroke="#F4D994"
          strokeOpacity="0.22"
          strokeWidth="0.6"
          strokeDasharray="80 260"
          transform="rotate(42 330 60)"
        />
        <path
          d="M-30 250 C 80 120, 220 30, 430 76"
          stroke="#D8B05C"
          strokeOpacity="0.32"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>

      {activeSrc ? (
        <Image
          src={activeSrc}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`editorial-image__img object-cover ${imageClassName} transition-[opacity,filter,transform] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : null}

      {/* Warm emerald tint overlay */}
      {activeSrc && overlay !== "none" ? (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-700 ${overlayClass[overlay]}`}
        />
      ) : null}

      {/* Subtle inner gold border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[10px] z-20 rounded-[12px] border border-gold-light/30 shadow-[inset_0_0_0_1px_rgba(4,26,18,0.18)]"
      />

      {/* Designed fallback panel */}
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="grain absolute inset-0 z-0 flex flex-col items-center justify-center gap-3 px-8 text-center"
        >
          <GoldText className="font-display text-[clamp(3rem,7vw,4.6rem)] font-semibold leading-none tracking-[0.2em] drop-shadow-[0_0_28px_rgba(216,176,92,0.25)]">
            NORA
          </GoldText>
          <span className="font-sans text-[8px] font-medium uppercase tracking-[0.28em] text-gold-light/85 sm:text-[9px]">
            Domestic Staffing Agency
          </span>
          {label ? (
            <>
              <span
                aria-hidden="true"
                className="mt-2 h-px w-10 bg-gold/45"
              />
              <span className="max-w-[18rem] font-display text-[1.2rem] font-medium italic leading-[1.3] text-ivory/75 sm:text-[1.4rem]">
                {label}
              </span>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
