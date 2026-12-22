import Image from "next/image";

import { GoldText } from "@/components/ui/gold-text";

type BrandMarkProps = {
  /**
   * Resolved URL for the optional /brand/nora-logo.png drop-in.
   * When absent, the typographic lockup is shown instead.
   */
  logoUrl?: string | null;
  className?: string;
  size?: "sm" | "md" | "lg";
};

const frameSize: Record<NonNullable<BrandMarkProps["size"]>, string> = {
  sm: "h-9 w-[126px]",
  md: "h-10 w-[124px] sm:h-11 sm:w-[164px]",
  lg: "h-16 w-[232px]",
};

const wordSize: Record<NonNullable<BrandMarkProps["size"]>, string> = {
  sm: "text-[1.35rem]",
  md: "text-[1.35rem] sm:text-[1.65rem]",
  lg: "text-[2.35rem]",
};

const labelSize: Record<NonNullable<BrandMarkProps["size"]>, string> = {
  sm: "text-[5.5px] tracking-[0.22em]",
  md: "text-[5.5px] tracking-[0.2em] sm:text-[7.5px] sm:tracking-[0.28em]",
  lg: "text-[8.5px] tracking-[0.26em] sm:text-[9.5px] sm:tracking-[0.28em]",
};

/**
 * NORA's brand lockup. Shows the supplied logo inside a gold-hairline frame
 * when present; otherwise falls back to the crisp typographic wordmark.
 */
export function BrandMark({
  logoUrl = null,
  className = "",
  size = "md",
}: BrandMarkProps) {
  if (logoUrl) {
    return (
      <span
        className={`relative inline-flex shrink-0 items-center overflow-hidden rounded-[12px] border border-[rgba(216,176,92,0.45)] bg-obsidian/40 shadow-[inset_0_1px_0_rgba(244,217,148,0.1)] ${frameSize[size]} ${className}`}
      >
        <Image
          src={logoUrl}
          alt="NORA Domestic Staffing Agency"
          fill
          unoptimized
          sizes="232px"
          priority
          className="object-contain object-left p-1.5"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex shrink-0 flex-col items-start ${className}`}>
      <GoldText
        className={`font-display font-semibold leading-none tracking-[0.22em] drop-shadow-[0_0_20px_rgba(216,176,92,0.2)] ${wordSize[size]}`}
      >
        NORA
      </GoldText>
      <span
        className={`mt-1.5 whitespace-nowrap font-sans font-medium uppercase leading-none text-ivory-muted/85 ${labelSize[size]}`}
      >
        Domestic Staffing Agency
      </span>
    </span>
  );
}
