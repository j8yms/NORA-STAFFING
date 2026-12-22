import type { Metadata } from "next";

import { LegalShell } from "@/components/layout/legal-shell";

export const metadata: Metadata = {
  title: "Terms of Engagement",
  description:
    "The terms that govern use of the NORA Domestic Staffing Agency website and our private staffing services.",
};

const sections = [
  {
    heading: "1. About these terms",
    body: [
      "These terms govern your use of the NORA Domestic Staffing Agency (“NORA”, “we”, “us”) website and summarise how we provide our private staffing services. By using this website or sending an enquiry, you agree to these terms.",
      "The information on this website is general in nature. A search for staff is governed by a separate written search agreement signed by the household, which sets out the role, the fee and the specific terms that apply.",
    ],
  },
  {
    heading: "2. Our services",
    body: [
      "NORA is a private domestic staffing agency. We introduce candidates for household roles including estate managers, private chefs, housekeepers, nannies, chauffeurs, security professionals and family assistants.",
      "We do not employ candidates directly and we do not act as an employment agency for temporary day-work. Families engage the people we introduce under their own terms of employment. There is never a charge to candidates for registering with NORA or for a placement.",
    ],
  },
  {
    heading: "3. Enquiries and introductions",
    body: [
      "Submitting an enquiry through this website does not create a contract or guarantee that a suitable candidate can be found. Every enquiry is treated confidentially, and we will respond to let you know whether we are able to help.",
      "Candidate details are shared with a household only with the candidate's consent. Introductions are confidential: a household that engages an introduced candidate during or within twelve months of a search agrees to pay the agreed placement fee, even if the engagement begins through a different route.",
    ],
  },
  {
    heading: "4. Fees and our guarantee",
    body: [
      "Families pay a one-time placement fee calculated as a percentage of the candidate's agreed annual salary. The exact fee is confirmed in writing before the search begins, and no fee is payable until a placement is accepted.",
      "If a placement ends for any reason within the first ninety days, we will restart the search and present a replacement at no additional placement fee, provided the household has paid our invoice and the role remains materially the same. Further detail is set out in the search agreement.",
    ],
  },
  {
    heading: "5. Vetting and your responsibilities",
    body: [
      "We interview every candidate, take references from former households and carry out the checks described in our search agreement. We take great care in our selection, but we cannot guarantee the future conduct or performance of any candidate.",
      "The decision to hire, and the terms of employment, rest with the household. Families are responsible for their own right-to-work verification, payroll, insurance, tax and compliance with employment law in the country where the candidate works.",
    ],
  },
  {
    heading: "6. Website use and intellectual property",
    body: [
      "The NORA name, wordmark, editorial content, design and imagery on this website are owned by or licensed to NORA and are protected by intellectual property law. You may view and share the site for personal, non-commercial purposes, but you may not copy, scrape or reproduce its content for commercial use without our written permission.",
      "You agree not to misuse the website, attempt to interfere with its security, or submit false, misleading or unlawful information through our forms.",
    ],
  },
  {
    heading: "7. Liability",
    body: [
      "This website is provided on an “as is” basis. While we work hard to keep it accurate and available, we do not warrant that it will be uninterrupted or free from error, and we are not responsible for decisions made solely on the basis of general website content.",
      "Nothing in these terms limits or excludes our liability for fraud, for death or personal injury caused by our negligence, or for any liability that cannot lawfully be limited. Subject to that, our liability in connection with a search is governed by the search agreement.",
    ],
  },
  {
    heading: "8. Governing law and contact",
    body: [
      "These terms are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction over any dispute arising from them.",
      "If you would like to discuss anything in these terms, please contact us at noraagency54@gmail.com or +254 183 887 356 (WhatsApp).",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalShell
      eyebrow="Legal · Terms"
      title="Terms of Engagement"
      updated="December 2026"
    >
      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className="font-display text-[1.8rem] font-medium leading-[1.15] tracking-[-0.018em] text-obsidian sm:text-[2rem]">
            {section.heading}
          </h2>
          <div className="mt-4 space-y-4 font-sans text-[15px] font-light leading-[1.9] text-obsidian/75">
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}
    </LegalShell>
  );
}
