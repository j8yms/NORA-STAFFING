import type { ReactNode } from "react";

type GoldTextProps = {
  children: ReactNode;
  className?: string;
  as?: "span" | "em" | "strong" | "b" | "i";
};

/**
 * Metallic gold lettering: #F4D994 → #D8B05C → #A47B32 clipped to the glyphs.
 * Pairs with `.text-gradient-gold` in globals.css.
 */
export function GoldText({
  children,
  className = "",
  as: Component = "span",
}: GoldTextProps) {
  return (
    <Component className={`text-gradient-gold ${className}`}>
      {children}
    </Component>
  );
}
