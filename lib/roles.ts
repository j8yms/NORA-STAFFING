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

export const NORA_ROLES: NoraRole[] = [
  {
    id: "nanny",
    label: "Nannies",
    secondaryLabel: "Childcare Professionals",
    shortDescription:
      "Warm, dependable childcare for newborns, toddlers, and school-age children — routines, early learning, safety, and travel-ready support.",
    criteria: [
      "Child-safety & first-aid screening",
      "Verified references & identity checks",
      "Practical childcare assessment",
    ],
    availability: "Curated shortlist in 48–72 hrs",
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
    availability: "Curated shortlist in 48–72 hrs",
    ctaRole: "Housegirl",
  },
  {
    id: "caregiver",
    label: "Caregivers",
    secondaryLabel: "Elder & Home Care",
    shortDescription:
      "Compassionate support for elderly family members and post-hospital recovery — mobility, medication reminders, companionship, and daily living assistance.",
    criteria: [
      "Caregiving experience & reference checks",
      "Background and identity screening",
      "Compassion & reliability assessment",
    ],
    availability: "Curated shortlist in 48–72 hrs",
    ctaRole: "Caregiver",
  },
];
