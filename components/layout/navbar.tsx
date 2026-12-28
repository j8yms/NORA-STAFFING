"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  type Variants,
} from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { navLinks } from "@/lib/content";
import { siteConfig } from "@/lib/config";
import { useEnquiry } from "@/components/providers/enquiry-provider";
import { BrandMark } from "@/components/ui/brand-mark";
import { Magnetic } from "@/components/ui/magnetic";
import { TopBar } from "@/components/layout/top-bar";

type NavbarProps = {
  logoUrl?: string | null;
};

const drawerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.25, ease: [0.65, 0, 0.35, 1] },
  },
};

const drawerItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Navbar({ logoUrl = null }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const { setTab } = useEnquiry();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  /* Subtle elevation once the page moves */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active section indicator — the split audience section lights both paths */
  useEffect(() => {
    const sections = ["services", "standard", "audiences"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        const activeIds = Array.from(visible);
        setActive(
          activeIds.includes("services")
            ? "services"
            : activeIds.includes("standard")
              ? "standard"
              : activeIds.includes("audiences")
                ? "audiences"
                : "",
        );
      },
      { rootMargin: "-36% 0px -54% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Mobile drawer: scroll lock, Escape, focus trap and focus restore */
  useEffect(() => {
    if (!menuOpen) return;

    lenis?.stop();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        document.body.style.overflow = previousOverflow;
        lenis?.start();
        setMenuOpen(false);
        window.setTimeout(
          () => menuButtonRef.current?.focus({ preventScroll: true }),
          70,
        );
        return;
      }

      if (event.key !== "Tab") return;

      const drawer = drawerRef.current;
      if (!drawer) return;

      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.getClientRects().length > 0);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [menuOpen, lenis]);

  const closeMenu = (restoreFocus = true) => {
    // Release the scroll lock immediately so an anchor click that closes the
    // drawer can start its smooth scroll in the same event.
    document.body.style.overflow = "";
    lenis?.start();
    setMenuOpen(false);
    if (restoreFocus) {
      window.setTimeout(
        () => menuButtonRef.current?.focus({ preventScroll: true }),
        70,
      );
    }
  };

  const requestStaff = () => {
    setTab("family");
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <TopBar />

        {/* Glassmorphic navbar: emerald at 75% opacity with a gold hairline */}
        <div
          className={`relative border-b border-[rgba(216,176,92,0.28)] bg-primary/75 backdrop-blur-xl transition-shadow duration-500 ${
            scrolled
              ? "shadow-[0_22px_55px_-30px_rgba(4,26,18,0.95)]"
              : "shadow-none"
          }`}
        >
          <div className="mx-auto flex h-[84px] w-full max-w-[1440px] items-center justify-between gap-2 px-4 sm:h-[92px] sm:gap-3 sm:px-8 lg:h-[98px] lg:px-12">
            <a
              href="#home"
              aria-label="NORA Domestic Staffing Agency — home"
              onClick={() => closeMenu(false)}
              className="inline-flex min-h-[44px] shrink-0 items-center rounded-[12px]"
            >
              <BrandMark logoUrl={logoUrl} />
            </a>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-6 lg:flex xl:gap-8"
            >
              {navLinks.map((link) => {
                const isActive =
                  active === link.id ||
                  (active === "audiences" &&
                    (link.id === "families" || link.id === "professionals"));

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative inline-flex min-h-[44px] items-center font-sans text-[10px] font-medium uppercase tracking-[0.17em] transition-colors duration-300 xl:text-[10.5px] xl:tracking-[0.19em] ${
                      isActive
                        ? "text-gold-light"
                        : "text-ivory-muted/85 hover:text-gold-light"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-1.5 mx-auto h-px bg-gold transition-all duration-500 ${
                        isActive
                          ? "w-full opacity-100"
                          : "w-0 opacity-0 group-hover:w-full group-hover:opacity-70"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-3">
              <Magnetic strength={0.14} className="hidden min-[440px]:inline-flex">
                <a
                  href="#concierge"
                  onClick={requestStaff}
                  className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gold px-3 py-2.5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.1em] text-obsidian shadow-[0_18px_40px_-20px_rgba(216,176,92,0.85)] transition-colors duration-500 hover:bg-gold-light sm:px-5 sm:text-[10px] sm:tracking-[0.18em]"
                >
                  Request Staff
                  <ArrowUpRight
                    aria-hidden="true"
                    size={14}
                    strokeWidth={1.5}
                    className="hidden transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block"
                  />
                </a>
              </Magnetic>

              <button
                ref={menuButtonRef}
                type="button"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label="Open navigation menu"
                onClick={() => setMenuOpen(true)}
                className="inline-flex size-11 items-center justify-center rounded-full border border-gold/35 text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold/10 hover:text-gold-light lg:hidden"
              >
                <Menu aria-hidden="true" size={18} strokeWidth={1.3} />
              </button>
            </div>
          </div>

          <motion.span
            aria-hidden="true"
            style={{ scaleX: progress }}
            className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-light transition-opacity duration-500 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </header>

      {/* Mobile drawer — frosted glass over deep emerald */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            ref={drawerRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            variants={drawerVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            data-lenis-prevent
            className="grain fixed inset-0 z-[80] flex min-h-svh flex-col overflow-y-auto bg-obsidian/85 backdrop-blur-2xl lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-radial-emerald"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-1/4 size-[420px] rounded-full bg-gold/[0.07] blur-3xl"
            />

            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8">
              <a
                href="#home"
                aria-label="NORA Domestic Staffing Agency — home"
                onClick={() => closeMenu(false)}
                className="inline-flex min-h-[44px] items-center rounded-[12px]"
              >
                <BrandMark logoUrl={logoUrl} />
              </a>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => closeMenu()}
                aria-label="Close navigation menu"
                className="inline-flex size-11 items-center justify-center rounded-full border border-gold/40 text-ivory transition-colors duration-300 hover:border-gold hover:bg-gold/10 hover:text-gold-light"
              >
                <X aria-hidden="true" size={18} strokeWidth={1.3} />
              </button>
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pb-10 pt-4 sm:px-8">
              <nav aria-label="Mobile" className="flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.div key={link.href} variants={drawerItemVariants}>
                    <a
                      href={link.href}
                      onClick={() => closeMenu()}
                      className="group flex min-h-[64px] items-center justify-between gap-4 border-b border-[rgba(216,176,92,0.22)] py-3"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-sans text-[10px] font-medium tracking-[0.2em] text-gold/80">
                          0{index + 1}
                        </span>
                        <span className="font-display text-[clamp(2rem,8vw,2.9rem)] font-medium leading-none text-ivory transition-colors duration-300 group-hover:text-gold-light">
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={20}
                        strokeWidth={1.1}
                        className="shrink-0 text-gold/70 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-light"
                      />
                    </a>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                variants={drawerItemVariants}
                className="mt-9 flex flex-col gap-6 border-t border-[rgba(216,176,92,0.28)] pt-7"
              >
                <div className="space-y-1.5">
                  <p className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-gold-light">
                    Private enquiries
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="link-underline block font-display text-2xl text-ivory hover:text-gold-light"
                  >
                    {siteConfig.email}
                  </a>
                  <a
                    href={siteConfig.phoneHref}
                    className="link-underline block font-sans text-sm text-ivory-muted hover:text-gold-light"
                  >
                    {siteConfig.phone}
                  </a>
                </div>

                <a
                  href="#concierge"
                  onClick={() => {
                    requestStaff();
                    closeMenu();
                  }}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-gold px-6 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:bg-gold-light"
                >
                  Request Staff
                  <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.5} />
                </a>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
