/* ------------------------------------------------------------------
   NORA — Site content
   Copy is written for NORA Domestic Staffing Agency: a Nairobi, Kenya-based
   private domestic staffing agency serving Kenyan households.
------------------------------------------------------------------- */

import { siteConfig } from "./config";
import { NORA_ROLES, type NoraRoleId } from "./roles";

export const navLinks = [
  { label: "Services", href: "#services", id: "services" },
  { label: "The NORA Standard", href: "#standard", id: "standard" },
  { label: "For Families", href: "#families", id: "families" },
  { label: "For Professionals", href: "#professionals", id: "professionals" },
] as const;

export const topBarItems = [
  "Private domestic staffing",
  "Nannies",
  "Housegirls",
  "Caregivers",
  "90-day placement guarantee",
] as const;

/* ---------------------------------- Hero --------------------------------- */

export type HeroRoleId = NoraRoleId;

export type HeroRole = {
  id: HeroRoleId;
  pill: string;
  title: string;
  description: string;
  criteria: string[];
  availability: string;
  availabilityNote: string;
  arrangement: string;
  enquiryRole: "Nanny" | "Housegirl" | "Caregiver";
};

const heroMeta: Record<
  HeroRoleId,
  { title: string; arrangement: string; availabilityNote: string }
> = {
  nanny: {
    title: "Nannies & Childcare Professionals",
    arrangement: "Permanent • Live-in or live-out • Full-time or part-time",
    availabilityNote: "Typical time to a curated shortlist",
  },
  housegirl: {
    title: "Housegirls & Domestic Assistants",
    arrangement: "Live-in or live-out • Full-time or part-time",
    availabilityNote: "Typical time to a curated shortlist",
  },
  caregiver: {
    title: "Caregivers & Elder Support",
    arrangement: "Live-in, live-out or flexible • Respite support",
    availabilityNote: "Typical time to a curated shortlist",
  },
};

export const heroRoles: HeroRole[] = NORA_ROLES.map((role) => ({
  id: role.id,
  pill: role.label,
  title: heroMeta[role.id].title,
  description: role.shortDescription,
  criteria: [...role.criteria],
  availability: role.availability,
  availabilityNote: heroMeta[role.id].availabilityNote,
  arrangement: heroMeta[role.id].arrangement,
  enquiryRole: role.ctaRole as "Nanny" | "Housegirl" | "Caregiver",
}));

export const heroStats = [
  { value: "100", suffix: "%", label: "Vetted professionals" },
  { value: "48–72", suffix: "hrs", label: "To a curated shortlist" },
  { value: "90", suffix: "days", label: "Replacement guarantee" },
] as const;

/* --------------------------------- Trust --------------------------------- */

export type TrustIcon = "vetted" | "shortlist" | "discretion" | "guarantee";

export type TrustCard = {
  id: TrustIcon;
  eyebrow: string;
  metric: string;
  metricSuffix: string;
  metricSuffixItalic?: boolean;
  title: string;
  description: string;
  points: string[];
  tone: "emerald" | "ivory";
  span: "wide" | "narrow";
};

export const trustCards: TrustCard[] = [
  {
    id: "vetted",
    eyebrow: "Rigorous vetting",
    metric: "100",
    metricSuffix: "%",
    title: "Vetted, not simply screened.",
    description:
      "Every NORA professional is carefully assessed before being introduced to a Kenyan household. We check the details that matter — so you can welcome someone in with confidence.",
    points: [
      "Identity & right-to-work verification",
      "Background checks and honest reference calls",
      "References from former households",
      "Practical assessment & values interview",
    ],
    tone: "emerald",
    span: "wide",
  },
  {
    id: "shortlist",
    eyebrow: "Personal matching",
    metric: "48–72",
    metricSuffix: "hrs",
    metricSuffixItalic: true,
    title: "A curated shortlist, not a pile of CVs.",
    description:
      "A dedicated NORA advisor listens to your household's rhythm, then hand-selects a small shortlist of professionals who truly fit.",
    points: [
      "One dedicated advisor throughout",
      "Two to three matched candidates",
      "Introductions arranged around your schedule",
    ],
    tone: "ivory",
    span: "narrow",
  },
  {
    id: "discretion",
    eyebrow: "Confidentiality",
    metric: "NDA",
    metricSuffix: "backed",
    metricSuffixItalic: true,
    title: "Discretion, by design.",
    description:
      "Your home is personal. Every enquiry, profile and conversation is handled with care, respect and strict confidentiality.",
    points: [
      "Confidential handling of every search",
      "Candidate details shared only with consent",
      "Secure handling of household information",
    ],
    tone: "ivory",
    span: "narrow",
  },
  {
    id: "guarantee",
    eyebrow: "Our promise",
    metric: "90",
    metricSuffix: "days",
    metricSuffixItalic: true,
    title: "The NORA 90-Day Guarantee.",
    description:
      "If a placement is not the right fit within the first ninety days, we restart the search and present a replacement at no additional placement fee.",
    points: [
      "Complimentary replacement within 90 days",
      "Structured check-ins at day 7, 30 and 60",
      "We stay involved until the fit is right",
    ],
    tone: "emerald",
    span: "wide",
  },
];

/* -------------------------------- Services ------------------------------- */

export type ServiceIcon = "nanny" | "housegirl" | "caregiver";

export type RoleNeeded = "Nanny" | "Housegirl" | "Caregiver";

export type Service = {
  id: NoraRoleId;
  index: string;
  title: string;
  secondaryLabel: string;
  icon: ServiceIcon;
  description: string;
  supporting: string;
  /** Local brand asset path when available; EditorialImage falls back gracefully. */
  image: string | null;
  imageAlt: string;
  imagePosition: string;
  enquiryRole: RoleNeeded;
  meta: string;
};

export const services: Service[] = NORA_ROLES.map((role, index) => {
  const details: Record<
    NoraRoleId,
    {
      meta: string;
      supporting: string;
      image: string;
      imageAlt: string;
      imagePosition: string;
    }
  > = {
    nanny: {
      meta: "Nannies • Childcare • Maternity support",
      supporting:
        "Permanent, temporary, live-in or live-out childcare, matched to your household.",
      image: "/images/nora/nanny-reading-book.jpg",
      imageAlt:
        "NORA nanny in uniform reading a picture book with a young girl in a Kenyan home",
      imagePosition: "object-[center_30%]",
    },
    housegirl: {
      meta: "Housegirls • Domestic Assistants • Housekeepers",
      supporting:
        "Also known as domestic assistants or housekeepers, depending on your household's preference and role scope.",
      image: "/images/nora/role-housegirl-towels.jpg",
      imageAlt:
        "NORA housegirl in uniform holding folded white towels in a Kenyan home",
      imagePosition: "object-[center_20%]",
    },
    caregiver: {
      meta: "Elder care • Companions • Home support",
      supporting:
        "Live-in, live-out and respite care, with thoughtful support for changing family needs.",
      image: "/images/nora/role-caregiver-elder.jpg",
      imageAlt:
        "NORA caregiver in green uniform sharing a warm moment with an elderly woman in Kenya",
      imagePosition: "object-[center_25%]",
    },
  };

  return {
    id: role.id,
    index: `0${index + 1}`,
    title: role.label,
    secondaryLabel: role.secondaryLabel ?? "",
    icon: role.id,
    description: role.shortDescription,
    supporting: details[role.id].supporting,
    image: details[role.id].image,
    imageAlt: details[role.id].imageAlt,
    imagePosition: details[role.id].imagePosition,
    enquiryRole: role.ctaRole as RoleNeeded,
    meta: details[role.id].meta,
  };
});

/* ------------------------------ NORA Standard ----------------------------- */

export const processSteps = [
  {
    number: "01",
    title: "Private Consultation",
    meta: "Confidential conversation",
    description:
      `We begin by listening — by phone or in person in ${siteConfig.location.city} — to understand your home, your routines and the qualities the right person must have. Nothing is rushed, and nothing is assumed.`,
  },
  {
    number: "02",
    title: "Rigorous Vetting",
    meta: "Careful verification",
    description:
      "Beyond a CV: we verify identity, check backgrounds, speak with former households and assess practical skill, judgment, warmth and discretion before anyone is introduced.",
  },
  {
    number: "03",
    title: "Curated Shortlist",
    meta: "Delivered in 48–72 hours",
    description:
      "You receive a considered shortlist of two to three professionals, each interviewed at length and matched to your family's needs — not simply to a job title.",
  },
  {
    number: "04",
    title: "Onboarding & Aftercare",
    meta: "First 90 days & beyond",
    description:
      "We guide the offer, support a thoughtful handover and check in at day 7, 30 and 60. Our 90-day guarantee and quiet support continue after placement.",
  },
] as const;

/* ------------------------------- Testimonials ----------------------------- */

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  placement: string;
  initials: string;
};

/**
 * SAMPLE testimonials for layout/demo purposes. Replace with verified client
 * testimonials (with permission) before launch.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "NORA found us a housegirl who treats our home with such care and pride. The process was respectful, thorough and surprisingly quick — we felt supported from the first call.",
    name: "Wanjiru M.",
    detail: `Family home • ${siteConfig.location.city}, ${siteConfig.location.country}`,
    placement: "Housegirl • Sample testimonial",
    initials: "WM",
  },
  {
    quote:
      "Our nanny has become a calm, trusted part of our children's routine. NORA listened to what our family needed and only introduced people who truly fit.",
    name: "Adaeze & Chinedu O.",
    detail: "Private household • Lagos, Nigeria",
    placement: "Nanny • Sample testimonial",
    initials: "AO",
  },
  {
    quote:
      "Finding a caregiver for my mother felt overwhelming. NORA handled everything with discretion and kindness, and the caregiver they placed brings real dignity to her days.",
    name: "Ama K.",
    detail: "Family residence • Accra, Ghana",
    placement: "Caregiver • Sample testimonial",
    initials: "AK",
  },
];

/* ---------------------------------- Form --------------------------------- */

export const audienceOptions = [
  { value: "family", label: "Family seeking staff" },
  { value: "professional", label: "Professional applying" },
] as const;

export const roleNeededOptions = [
  "Nanny",
  "Housegirl",
  "Caregiver",
  "Housekeeper",
  "Cook",
  "Cleaner",
] as const;

export type RoleNeededOption = (typeof roleNeededOptions)[number];

export const employmentTypeOptions = [
  "Live-in",
  "Live-out",
  "Flexible",
] as const;

export type EmploymentType = (typeof employmentTypeOptions)[number];
