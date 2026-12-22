"use client";

import { useCallback, useEffect, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

type LenisInstance = NonNullable<ReturnType<typeof useLenis>>;

/**
 * If something other than Lenis moved the page (a scrollbar drag, browser
 * find or focus jump), bring Lenis back in step first so destinations are
 * measured from where the visitor actually is.
 */
function syncLenisScroll(lenis: LenisInstance) {
  const actualScroll = window.scrollY;
  if (Math.abs(lenis.animatedScroll - actualScroll) > 2) {
    lenis.scrollTo(actualScroll, {
      immediate: true,
      force: true,
      programmatic: false,
    });
  }
}

type ScrollToOptions = {
  offset?: number;
  duration?: number;
  immediate?: boolean;
  onComplete?: () => void;
};

/**
 * Imperative scroll helper that speaks to Lenis when smooth scrolling is
 * active and falls back to native scrolling for reduced-motion visitors.
 */
export function useScrollTo() {
  const lenis = useLenis();
  const shouldReduceMotion = useReducedMotion();

  return useCallback(
    (target: string | HTMLElement, options: ScrollToOptions = {}) => {
      const element =
        typeof target === "string"
          ? document.querySelector<HTMLElement>(target)
          : target;

      if (!element) return;

      // `scroll-padding-top` on <html> (6rem) is honoured by Lenis and by
      // native scrolling, so anchors clear the fixed header automatically.
      const { offset = 0, duration = 1.45, immediate = false, onComplete } = options;

      if (lenis) {
        syncLenisScroll(lenis);
        lenis.scrollTo(element, {
          offset,
          duration,
          immediate,
          force: true,
          easing: easeOutExpo,
          onComplete: () => onComplete?.(),
        });
        return;
      }

      element.scrollIntoView({
        behavior: shouldReduceMotion || immediate ? "auto" : "smooth",
        block: "start",
      });
      onComplete?.();
    },
    [lenis, shouldReduceMotion],
  );
}

/** Intercepts same-page anchor clicks so Lenis owns the scroll. */
function AnchorInterception() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;

      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const isTop = hash === "#top" || hash === "#home";
      let destination: HTMLElement | null = null;

      if (!isTop) {
        destination = document.querySelector<HTMLElement>(hash);
        if (!destination) return;
      }

      event.preventDefault();
      syncLenisScroll(lenis);

      // Measure layout position rather than getBoundingClientRect: reveal
      // animations translate elements while they enter the viewport, and a
      // transformed target would otherwise land slightly under the header.
      let target: number | string | Element = 0;
      if (destination) {
        let layoutTop = 0;
        let node: HTMLElement | null = destination;
        while (node) {
          layoutTop += node.offsetTop;
          node = node.offsetParent as HTMLElement | null;
        }
        const scrollPadding =
          parseFloat(
            getComputedStyle(document.documentElement).scrollPaddingTop,
          ) || 0;
        target = Math.max(0, layoutTop - scrollPadding);
      }

      lenis.scrollTo(target, {
        offset: 0,
        duration: 1.5,
        force: true,
        easing: easeOutExpo,
      });
      window.history.replaceState(null, "", hash);
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [lenis]);

  return null;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.085,
        duration: 1.25,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.4,
        syncTouch: false,
        anchors: false,
      }}
    >
      <AnchorInterception />
      {children}
    </ReactLenis>
  );
}
