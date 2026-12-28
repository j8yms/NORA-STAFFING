import Image from "next/image";

import { GoldText } from "@/components/ui/gold-text";

type BrandMarkProps = {
  /**
   * Resolved URL for /brand/nora-logo.png. When present, the authentic
   * illustrated NORA emblem accompanies the prominent wordmark.
   */
  logoUrl?: string | null;
  className?: string;
  size?: "sm" | "md" | "lg";
};

const frameSize: Record<NonNullable<BrandMarkProps["size"]>, string> = {
  sm: "h-11 w-[88px]",
  md: "h-11 w-[88px] sm:h-14 sm:w-28",
  lg: "h-16 w-32 sm:h-20 sm:w-40",
};

const wordSize: Record<NonNullable<BrandMarkProps["size"]>, string> = {
  sm: "text-[1.65rem]",
  md: "text-[2rem] sm:text-[2.6rem]",
  lg: "text-[2.6rem] sm:text-[3.1rem]",
};

const labelSize: Record<NonNullable<BrandMarkProps["size"]>, string> = {
  sm: "text-[6px] tracking-[0.22em]",
  md: "text-[6.5px] tracking-[0.22em] sm:text-[8px] sm:tracking-[0.26em]",
  lg: "text-[8px] tracking-[0.24em] sm:text-[9.5px] sm:tracking-[0.28em]",
};

/**
 * NORA's primary brand lockup: the authentic illustrated nanny-and-child
 * shelter emblem paired with a dominant gold NORA wordmark.
 */
export function BrandMark({
  logoUrl = null,
  className = "",
  size = "md",
}: BrandMarkProps) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 sm:gap-3 ${className}`}>
      {logoUrl ? (
        <span
          className={`relative inline-flex shrink-0 items-center overflow-hidden rounded-[10px] border border-[rgba(216,176,92,0.5)] bg-[#012200] shadow-[0_12px_30px_-16px_rgba(216,176,92,0.5),inset_0_1px_0_rgba(244,217,148,0.16)] ${frameSize[size]}`}
        >
          <Image
            src="/brand/nora-emblem.png"
            alt="NORA illustrated emblem: a nanny holding a child under a gold shelter roof"
            fill
            sizes={size === "lg" ? "160px" : "112px"}
            priority
            className="object-contain object-center p-1"
          />
        </span>
      ) : null}
      <span className="inline-flex flex-col items-start">
        <GoldText
          className={`font-display font-semibold leading-none tracking-[0.16em] drop-shadow-[0_0_22px_rgba(216,176,92,0.24)] ${wordSize[size]}`}
        >
          NORA
        </GoldText>
        <span
          className={`mt-1.5 whitespace-nowrap font-sans font-medium uppercase leading-none text-ivory-muted/85 ${labelSize[size]}`}
        >
          Domestic Staffing Agency
        </span>
      </span>
    </span>
  );
}
