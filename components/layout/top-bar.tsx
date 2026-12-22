import { topBarItems } from "@/lib/content";

/**
 * Emerald-obsidian announcement strip that sits above the glass navbar.
 * Wraps naturally on small screens so every promise stays readable.
 */
export function TopBar() {
  return (
    <div className="relative z-10 border-b border-[rgba(216,176,92,0.24)] bg-[linear-gradient(90deg,#03140e_0%,#082c1f_52%,#03140e_100%)]">
      <p className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 px-4 py-1.5 text-center font-sans text-[8px] font-medium uppercase leading-[1.65] tracking-[0.14em] text-gold-light/90 sm:gap-x-3.5 sm:px-6 sm:py-2.5 sm:text-[9px] sm:tracking-[0.2em] lg:text-[9.5px] lg:tracking-[0.24em]">
        <span className="sr-only">
          Private domestic staffing • Nannies • Housegirls • Caregivers • 90-day placement guarantee
        </span>
        <span aria-hidden="true" className="contents">
          {topBarItems.map((item, index) => (
            <span
              key={item}
              className="inline-flex items-center gap-2.5 sm:gap-3.5"
            >
              {index > 0 ? (
                <span className="size-1 rounded-full bg-gold/80" />
              ) : null}
              <span>{item}</span>
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}
