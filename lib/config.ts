const env = (key: string, fallback: string) => {
  const value = process.env[key];
  return value && value.trim() ? value.trim() : fallback;
};

const whatsappDigits = env("NEXT_PUBLIC_WHATSAPP_NUMBER", "254183887356").replace(/\D/g, "");
const email = env("NEXT_PUBLIC_EMAIL", "noraagency54@gmail.com");
const country = env("NEXT_PUBLIC_COUNTRY", "Kenya");
const region = env("NEXT_PUBLIC_REGION", "Kenya (nationwide; Nairobi base)");

function formatWhatsappDisplay(digits: string) {
  // Friendly display for the default Kenya number; generic fallback for overrides.
  if (digits === "254183887356") return "+254 183 887 356";
  if (digits.startsWith("254") && digits.length === 12) {
    return `+254 ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  if (digits.startsWith("234") && digits.length === 13) {
    return `+234 ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`;
  }
  return `+${digits}`;
}

export const siteConfig = {
  name: "NORA",
  legalName: "NORA Domestic Staffing Agency",
  tagline: "Exceptional people. Exceptional homes.",
  /** Primary contact details (configurable via env). */
  email,
  phone: formatWhatsappDisplay(whatsappDigits),
  phoneHref: `tel:+${whatsappDigits}`,
  hours: "Monday - Saturday • 8:00am - 6:00pm EAT",
  /** Primary location + service footprint (configurable). */
  location: {
    city: "Nairobi",
    region,
    country,
    countryCode: "KE",
    currency: "KES",
    currencyLabel: "KES / Kenya",
    defaultPlaceholder: "e.g., Westlands, Nairobi",
  },
  offices: ["Nairobi", "Across Kenya"],
  areaServed: ["Nairobi", country, "Across Kenya"],
  /**
   * WhatsApp number in E.164 digits (no "+" or spaces).
   * Default is the live NORA Kenya line; env override supported.
   */
  whatsappNumber: whatsappDigits,
  whatsappDisplay: formatWhatsappDisplay(whatsappDigits),
  /** Drop-in brand assets. Missing files fall back gracefully. */
  brand: {
    logo: "/brand/nora-logo.png",
    office: "/brand/nora-office.jpg",
  },
} as const;

export const conciergeWhatsAppMessage =
  "Hello NORA, I'd like to speak with a private concierge about domestic staffing for my home in Kenya.";

export const talentWhatsAppMessage =
  "Hello NORA, I'm a domestic professional in Kenya interested in joining the NORA Talent Roster. I'd love to share my experience.";

/** Builds a wa.me link with a pre-filled, URL-encoded message. */
export function buildWhatsAppUrl(
  message: string,
  phone: string = siteConfig.whatsappNumber,
) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
