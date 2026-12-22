import type { Metadata } from "next";

import { LegalShell } from "@/components/layout/legal-shell";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How NORA Domestic Staffing Agency collects, uses and protects your personal information.",
};

const sections = [
  {
    heading: "1. Our commitment to privacy",
    body: [
      "NORA Domestic Staffing Agency (“NORA”, “we”, “us” or “our”) respects your privacy. This notice explains what information we collect when you visit this website or send us an enquiry, why we collect it, how we look after it and the choices available to you.",
      "We are the controller of the personal information described here. If you have any questions, please write to us at noraagency54@gmail.com.",
    ],
  },
  {
    heading: "2. Information we collect",
    body: [
      "When you submit an enquiry, we collect the details you choose to share: your name, email address, telephone number, household or current location, the role you are interested in, preferred working arrangements and the content of your message.",
      "If you are a candidate and we progress your application, we may also collect your employment history, qualifications, references, right-to-work information and notes from our conversations with you.",
      "Like most websites, our hosting provider records limited technical information such as your IP address, browser type and the pages you request. This is used to keep the site secure and reliable.",
    ],
  },
  {
    heading: "3. How we use your information",
    body: [
      "We use your information to respond to your enquiry, understand your household or career requirements, arrange conversations and — where both sides agree — introduce candidates and families to one another.",
      "We also use it to keep appropriate records of our searches, to improve our services and to meet our legal and regulatory obligations. We do not sell your personal information, and we do not use it for automated decision-making or advertising.",
    ],
  },
  {
    heading: "4. Our lawful bases",
    body: [
      "Under UK data protection law, we rely on: your consent when you ask us to process an enquiry or share your profile; our legitimate interests in operating a private staffing agency and responding to prospective clients and candidates; the steps needed before entering into a contract with you; and compliance with our legal obligations.",
      "Where we rely on consent, you may withdraw it at any time. This will not affect processing carried out before you withdrew it.",
    ],
  },
  {
    heading: "5. Sharing and international transfers",
    body: [
      "We share personal information only with trusted service providers who help us operate our business — such as secure hosting, email and client-record systems — and who are bound to protect it.",
      "Candidate details are never shared with a household without the candidate's express consent. We may also disclose information where the law requires it or to establish or defend legal claims. Where information is transferred outside the UK, we use appropriate safeguards such as the UK's International Data Transfer Agreement.",
    ],
  },
  {
    heading: "6. How long we keep it",
    body: [
      "Enquiry records are kept for up to 24 months after our last contact, unless a working relationship begins or a longer period is needed for legal reasons. Candidate register entries are reviewed at least annually and removed if they are no longer active.",
      "You can ask us to delete your information sooner, and we will do so unless we are required to keep it by law.",
    ],
  },
  {
    heading: "7. Your rights",
    body: [
      "You have the right to access the personal information we hold about you, to ask us to correct or delete it, to restrict or object to certain processing, to request a portable copy and to withdraw consent.",
      "To exercise any of these rights, email noraagency54@gmail.com. We will respond within a reasonable time. If you are unhappy with how we have handled your information, you may also raise a complaint with the relevant data protection authority in your country.",
    ],
  },
  {
    heading: "8. Cookies",
    body: [
      "This website uses only the cookies and similar technologies needed to function securely. We do not use advertising cookies or third-party tracking pixels. If we introduce privacy-friendly analytics in future, we will update this notice and ask for consent where required.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalShell
      eyebrow="Legal · Privacy"
      title="Privacy Notice"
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
