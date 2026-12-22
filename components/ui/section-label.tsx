type SectionLabelProps = {
  index: string;
  children: string;
  /** "dark" = placed on an ivory surface; "light" = placed on emerald. */
  tone?: "light" | "dark";
  className?: string;
};

export function SectionLabel({
  index,
  children,
  tone = "light",
  className = "",
}: SectionLabelProps) {
  const isLight = tone === "light";

  return (
    <p
      className={`flex items-center gap-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.28em] ${
        isLight ? "text-gold-light" : "text-gold-ink"
      } ${className}`}
    >
      <span className="font-display text-[15px] italic leading-none tracking-normal">
        {index}
      </span>
      <span
        aria-hidden="true"
        className={`h-px w-9 ${isLight ? "bg-gold/50" : "bg-gold-ink/45"}`}
      />
      <span>{children}</span>
    </p>
  );
}
