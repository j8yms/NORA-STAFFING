export type NoraRoleId = "nanny" | "housegirl" | "caregiver";

export interface NoraRole {
  id: NoraRoleId;
  label: string;
  secondaryLabel?: string;
  shortDescription: string;
  criteria: string[];
  availability: string;
  ctaRole: string;
}

/**
 * Core NORA service categories used across the site/services/form.
 * If the agency wants only 3 core categories (Nannies, Housegirls, Caregivers),
 * keep this array as-is. The hero lineup can show 5 specialist roles that map
 * into these categories (Housekeepers/Cooks/Cleaners -> Housegirls).
 */
export const NORA_ROLES: NoraRole[] = [
  {
    id: "nanny",
    label: "Nannies",
    secondaryLabel: "Childcare Professionals",
    shortDescription:
      "Warm, dependable childcare for newborns, toddlers, and school-age children - routines, early learning, safety, and travel-ready support.",
    criteria: [
      "Child-safety & first-aid screening",
      "Verified references & identity checks",
      "Practical childcare assessment",
    ],
    availability: "Curated shortlist in 48-72 hrs",
    ctaRole: "Nanny",
  },
  {
    id: "housegirl",
    label: "Housegirls",
    secondaryLabel: "Domestic Assistants / Housekeepers",
    shortDescription:
      "Trusted household support for daily upkeep, laundry and ironing, cooking support, and keeping the home organized and welcoming.",
    criteria: [
      "Practical household skills assessment",
      "ID, background & reference verification",
      "Hygiene, trust & reliability screening",
    ],
    availability: "Curated shortlist in 48-72 hrs",
    ctaRole: "Housegirl",
  },
  {
    id: "caregiver",
    label: "Caregivers",
    secondaryLabel: "Elder & Home Care",
    shortDescription:
      "Compassionate support for elderly family members and post-hospital recovery - mobility, medication reminders, companionship, and daily living assistance.",
    criteria: [
      "Caregiving experience & reference checks",
      "Background and identity screening",
      "Compassion & reliability assessment",
    ],
    availability: "Curated shortlist in 48-72 hrs",
    ctaRole: "Caregiver",
  },
];

export type LineupRoleId = "housekeeper" | "nanny" | "cook" | "caregiver" | "cleaner";

export interface LineupProfessional {
  id: LineupRoleId;
  label: string;
  tagline: string;
  image: string;
  fallbackImage: string;
  objectPosition: string;
  criteria: string[];
  availability: string;
  /** Value preselected in the Private Enquiry form. */
  requestRole: "Nanny" | "Housegirl" | "Caregiver" | "Cook" | "Housekeeper" | "Cleaner";
  /** Core NORA category mapping (for services/filtering). */
  category: NoraRoleId;
}

/**
 * Hero lineup professionals (poster-inspired: 5 uniformed NORA professionals).
 * To use only the 3 core categories, trim this array or map Housekeepers/Cooks/Cleaners
 * under Housegirls in the UI.
 */
export const LINEUP_PROFESSIONALS: LineupProfessional[] = [
  {
    id: "housekeeper",
    label: "Housekeepers",
    tagline: "A Spotless Home, A Healthier Family",
    image: "/images/nora/pros/housekeeper.jpg",
    fallbackImage: "/images/nora/role-housegirl-towels.jpg",
    objectPosition: "object-[center_18%]",
    criteria: ["Home upkeep & laundry mastery", "Trusted, discreet household support"],
    availability: "48-72 hrs to shortlist",
    requestRole: "Housekeeper",
    category: "housegirl",
  },
  {
    id: "nanny",
    label: "Nannies",
    tagline: "Caring Support for Your Little Ones",
    image: "/images/nora/pros/nanny.jpg",
    fallbackImage: "/images/nora/role-nanny-toddler.jpg",
    objectPosition: "object-[center_18%]",
    criteria: ["Child-safety & routine care", "Warm, verified childcare support"],
    availability: "48-72 hrs to shortlist",
    requestRole: "Nanny",
    category: "nanny",
  },
  {
    id: "cook",
    label: "Cooks",
    tagline: "Delicious Meals, With Love",
    image: "/images/nora/pros/cook.jpg",
    fallbackImage: "/images/nora/culinary-support.jpg",
    objectPosition: "object-[center_18%]",
    criteria: ["Hygienic meal preparation", "Family menus prepared with care"],
    availability: "48-72 hrs to shortlist",
    requestRole: "Cook",
    category: "housegirl",
  },
  {
    id: "caregiver",
    label: "Caregivers",
    tagline: "Compassionate Care, Dignified Living",
    image: "/images/nora/pros/caregiver.jpg",
    fallbackImage: "/images/nora/role-caregiver-elder.jpg",
    objectPosition: "object-[center_20%]",
    criteria: ["Elder support & companionship", "Dignified, reliable daily care"],
    availability: "48-72 hrs to shortlist",
    requestRole: "Caregiver",
    category: "caregiver",
  },
  {
    id: "cleaner",
    label: "Cleaners",
    tagline: "A Fresh & Tidy Environment",
    image: "/images/nora/pros/cleaner.jpg",
    fallbackImage: "/images/nora/kitchen-prep.jpg",
    objectPosition: "object-[center_18%]",
    criteria: ["Deep-cleaning & hygiene standards", "Reliable, detail-focused support"],
    availability: "48-72 hrs to shortlist",
    requestRole: "Cleaner",
    category: "housegirl",
  },
];
