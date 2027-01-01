"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleCheck,
  Clock,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import {
  audienceOptions,
  employmentTypeOptions,
  roleNeededOptions,
} from "@/lib/content";
import {
  buildWhatsAppUrl,
  requestWhatsAppMessage,
  siteConfig,
  talentWhatsAppMessage,
} from "@/lib/config";
import {
  useEnquiry,
  type EnquiryTab,
} from "@/components/providers/enquiry-provider";
import { GoldText } from "@/components/ui/gold-text";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

type FieldName =
  | "role"
  | "employmentType"
  | "location"
  | "startDate"
  | "name"
  | "phone";

type FieldErrors = Partial<Record<FieldName, string>>;

type FormFields = {
  employmentType: string;
  location: string;
  startDate: string;
  name: string;
  phone: string;
};

type SubmittedBrief = {
  audience: EnquiryTab;
  role: string;
  employmentType: string;
  location: string;
  startDate: string;
  name: string;
  phone: string;
  reference: string;
};

const initialForm: FormFields = {
  employmentType: "",
  location: "",
  startDate: "",
  name: "",
  phone: "",
};

const errorOrder: Array<[FieldName, string]> = [
  ["role", "request-role"],
  ["employmentType", "request-employment-live-in"],
  ["location", "request-location"],
  ["startDate", "request-start-date"],
  ["name", "request-name"],
  ["phone", "request-phone"],
];

const leftPanelPoints = [
  "One dedicated advisor from first call to placement",
  "NDA-backed confidentiality as standard",
  "90-day replacement guarantee on every placement",
];

function fieldId(option: string) {
  return `request-employment-${option.toLowerCase().replace(/[^a-z]+/g, "-")}`;
}

function audienceLabel(value: EnquiryTab) {
  return value === "family"
    ? "Family seeking staff"
    : "Professional applying";
}

function formatStartDate(value: string) {
  if (!value) return "Flexible / to be discussed";
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** The pre-filled WhatsApp message generated from the submitted brief. */
function buildBriefMessage(brief: SubmittedBrief) {
  return [
    "Hello NORA, I'd like to send a private staffing request.",
    "",
    `I am a: ${audienceLabel(brief.audience)}`,
    `Role needed: ${brief.role}`,
    `Employment type: ${brief.employmentType}`,
    `Location: ${brief.location}`,
    `Preferred start date: ${formatStartDate(brief.startDate)}`,
    `Name: ${brief.name}`,
    `Phone / WhatsApp: ${brief.phone}`,
    "",
    `Reference: ${brief.reference}`,
  ].join("\n");
}

export function RequestStaff() {
  const { tab, setTab, selectedRole, setSelectedRole } = useEnquiry();

  const [form, setForm] = useState<FormFields>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submission, setSubmission] = useState<SubmittedBrief | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  const isFamily = tab === "family";
  /* A role chosen anywhere on the page clears any stale role error */
  const roleError = selectedRole ? undefined : errors.role;

  /* Move focus to the confirmation once the request succeeds */
  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  const updateField = (field: keyof FormFields, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!(field in previous)) return previous;
      const next = { ...previous };
      delete next[field as keyof FieldErrors];
      return next;
    });
    if (status === "error") setStatus("idle");
  };

  const handleRoleChange = (value: string) => {
    setSelectedRole(value);
    setErrors((previous) => {
      if (!previous.role) return previous;
      const next = { ...previous };
      delete next.role;
      return next;
    });
    if (status === "error") setStatus("idle");
  };

  const handleAudienceChange = (nextTab: EnquiryTab) => {
    if (nextTab === tab) return;
    setTab(nextTab);
    setErrors({});
    if (status === "error") setStatus("idle");
  };

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (!selectedRole || !roleNeededOptions.includes(selectedRole as never)) {
      nextErrors.role = "Please choose the role you need.";
    }

    if (!form.employmentType) {
      nextErrors.employmentType = "Please choose an employment type.";
    }

    if (form.location.trim().length < 2) {
      nextErrors.location = isFamily
        ? "Please tell us where your household is located."
        : "Please tell us where you are based.";
    }

    if (form.startDate) {
      const parsed = new Date(`${form.startDate}T00:00:00Z`);
      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(form.startDate) ||
        Number.isNaN(parsed.getTime())
      ) {
        nextErrors.startDate = "Please choose a valid date.";
      }
    }

    if (form.name.trim().length < 2) {
      nextErrors.name = "Please tell us your full name.";
    }

    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = errorOrder.find(([key]) => nextErrors[key])?.[1];
      if (firstInvalid) {
        window.setTimeout(() => {
          document.getElementById(firstInvalid)?.focus();
        }, 40);
      }
      return;
    }

    setStatus("submitting");
    setErrors({});

    const brief = {
      audience: tab,
      role: selectedRole,
      employmentType: form.employmentType,
      location: form.location.trim(),
      startDate: form.startDate,
      name: form.name.trim(),
      phone: form.phone.trim(),
    };

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...brief, website: honeypot }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; reference?: string; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        throw new Error(data?.error ?? "Request failed");
      }

      setSubmission({
        ...brief,
        reference: data.reference ?? "NORA",
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setSelectedRole("");
    setErrors({});
    setSubmission(null);
    setHoneypot("");
    setStatus("idle");
    window.setTimeout(() => {
      document.getElementById("request-role")?.focus();
    }, 40);
  };

  const whatsappUrl = submission
    ? buildWhatsAppUrl(buildBriefMessage(submission))
    : null;

  const submittedSummary: Array<[string, string]> = submission
    ? [
        ["I am a", audienceLabel(submission.audience)],
        ["Role needed", submission.role],
        ["Employment type", submission.employmentType],
        ["Location", submission.location],
        ["Start date", formatStartDate(submission.startDate)],
        ["Name", submission.name],
        ["Phone / WhatsApp", submission.phone],
      ]
    : [];

  return (
    <section
      id="request"
      aria-labelledby="request-heading"
      className="grain relative isolate scroll-mt-28 overflow-hidden bg-obsidian py-24 text-ivory sm:scroll-mt-32 sm:py-28 lg:py-36"
    >
      <span id="concierge" aria-hidden="true" className="pointer-events-none absolute top-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-emerald"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-hairline opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[8%] top-[10%] size-[620px] rounded-full bg-[radial-gradient(circle,rgba(216,176,92,0.11)_0%,rgba(216,176,92,0)_66%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="05" tone="light">
                Private Enquiry
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="request-heading"
                className="mt-6 max-w-[13ch] font-display text-[clamp(2.7rem,5.1vw,5.1rem)] font-medium leading-[0.98] tracking-[-0.026em] text-ivory"
              >
                Begin with a{" "}
                <em className="font-normal italic text-gradient-gold">
                  private
                </em>{" "}
                conversation.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <Reveal delay={0.12}>
              <p className="max-w-[28rem] font-sans text-[15px] font-light leading-[1.85] text-ivory-muted/80 lg:ml-auto">
                Share a few details below. A senior member of our team reads
                every request personally and will reply within one business
                day — always in strict confidence.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="mt-12 lg:mt-16">
          <div className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-[rgba(216,176,92,0.38)] bg-ivory shadow-[0_65px_140px_-55px_rgba(0,0,0,0.95)] lg:grid-cols-12">
            {/* Emerald invitation panel */}
            <div className="grain relative isolate order-2 flex flex-col justify-between overflow-hidden bg-primary p-7 text-ivory sm:p-9 lg:order-1 lg:col-span-5 lg:p-10 xl:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_92%_4%,rgba(216,176,92,0.18)_0%,transparent_66%),radial-gradient(ellipse_65%_65%_at_0%_100%,rgba(14,58,42,0.95)_0%,transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-grid-hairline opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
              />

              <div className="relative z-10">
                <p className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(216,176,92,0.35)] bg-obsidian/30 px-4 py-2 font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-gold-light">
                  <span
                    aria-hidden="true"
                    className="size-1.5 animate-pulse-soft rounded-full bg-gold"
                  />
                  Private Enquiry
                </p>

                <h3 className="mt-6 max-w-[13ch] font-display text-[clamp(2.3rem,3.4vw,3.3rem)] font-medium leading-[0.98] tracking-[-0.024em] text-ivory">
                  Tell us who you need.{" "}
                  <GoldText as="em" className="font-normal italic">
                    We&apos;ll take it from here.
                  </GoldText>
                </h3>

                <p className="mt-5 max-w-[27rem] font-sans text-[14.5px] font-light leading-[1.85] text-ivory-muted/80">
                  Share a few details and a dedicated NORA advisor will reply
                  within one business day with next steps — and, where
                  possible, a shortlist plan within 48–72 hours.
                </p>

                <ul className="mt-8 space-y-3.5">
                  {leftPanelPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 font-sans text-[13px] font-light leading-[1.7] text-ivory/85"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/10 text-gold-light">
                        <Check aria-hidden="true" size={11} strokeWidth={2} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-10 border-t border-[rgba(216,176,92,0.22)] pt-7">
                <p className="font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-gold-light">
                  Speak with us directly
                </p>

                <div className="mt-4 space-y-2.5">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex min-h-[44px] items-center gap-3.5 font-sans text-[13.5px] font-light text-ivory/90 transition-colors duration-300 hover:text-gold-light"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-obsidian/25 text-gold-light transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
                      <Mail aria-hidden="true" size={15} strokeWidth={1.3} />
                    </span>
                    {siteConfig.email}
                  </a>

                  <a
                    href={siteConfig.phoneHref}
                    className="group flex min-h-[44px] items-center gap-3.5 font-sans text-[13.5px] font-light text-ivory/90 transition-colors duration-300 hover:text-gold-light"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-obsidian/25 text-gold-light transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
                      <Phone aria-hidden="true" size={15} strokeWidth={1.3} />
                    </span>
                    {siteConfig.phone}
                  </a>

                  <a
                    href={buildWhatsAppUrl(requestWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[44px] items-center gap-3.5 font-sans text-[13.5px] font-light text-ivory/90 transition-colors duration-300 hover:text-gold-light"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-obsidian/25 text-gold-light transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
                      <MessageCircle
                        aria-hidden="true"
                        size={15}
                        strokeWidth={1.3}
                      />
                    </span>
                    WhatsApp Us
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>

                <p className="mt-5 flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.16em] text-ivory-muted/70">
                  <Clock aria-hidden="true" size={12} strokeWidth={1.4} />
                  {siteConfig.hours}
                </p>
              </div>
            </div>

            {/* Ivory form panel */}
            <div className="relative order-1 bg-ivory p-6 text-obsidian sm:p-9 lg:order-2 lg:col-span-7 lg:p-10 xl:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_100%_0%,rgba(216,176,92,0.2)_0%,transparent_70%)]"
              />

              <div className="relative z-10">
                {status === "success" && submission && whatsappUrl ? (
                  <div
                    ref={successRef}
                    tabIndex={-1}
                    aria-live="polite"
                    className="outline-none"
                  >
                    <span className="flex size-16 items-center justify-center rounded-full border border-gold-deep/40 bg-primary text-gold-light shadow-[0_20px_45px_-24px_rgba(4,26,18,0.85)]">
                      <CircleCheck
                        aria-hidden="true"
                        size={28}
                        strokeWidth={1.3}
                      />
                    </span>

                    <p className="mt-6 font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-gold-ink">
                      Request received · {submission.reference}
                    </p>

                    <h3 className="mt-3 max-w-[17ch] font-display text-[clamp(2.1rem,3.6vw,2.9rem)] font-medium leading-[1.02] tracking-[-0.022em] text-obsidian">
                      Thank you, {submission.name.split(/\s+/)[0]}. Your request
                      is in{" "}
                      <em className="font-normal italic text-gold-deep">
                        trusted hands.
                      </em>
                    </h3>

                    <p className="mt-4 max-w-[34rem] font-sans text-[14px] font-light leading-[1.82] text-obsidian/70">
                      A NORA advisor will be in touch within one business day
                      to arrange your private consultation. Your reference is{" "}
                      <span className="font-medium text-obsidian">
                        {submission.reference}
                      </span>
                      .
                    </p>

                    <dl className="mt-7 grid grid-cols-1 gap-x-6 gap-y-3 rounded-[14px] border border-obsidian/10 bg-white/50 p-5 sm:grid-cols-2">
                      {submittedSummary.map(([label, value]) => (
                        <div key={label}>
                          <dt className="font-sans text-[8.5px] font-semibold uppercase tracking-[0.2em] text-obsidian/65">
                            {label}
                          </dt>
                          <dd className="mt-1 font-sans text-[13.5px] font-normal leading-[1.5] text-obsidian">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-6 rounded-[16px] border border-gold/30 bg-primary p-5 text-ivory sm:p-6">
                      <p className="flex items-center gap-2.5 font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-gold-light">
                        <MessageCircle
                          aria-hidden="true"
                          size={14}
                          strokeWidth={1.4}
                        />
                        Send your brief instantly
                      </p>
                      <p className="mt-3 max-w-[30rem] font-sans text-[13.5px] font-light leading-[1.8] text-ivory-muted/80">
                        We&apos;ve pre-written your request for WhatsApp. Tap
                        below to open the chat and send it straight to our
                        team — no typing needed.
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-gold px-6 py-4 font-sans text-[10.5px] font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors duration-500 hover:bg-gold-light sm:w-auto"
                      >
                        Send brief on WhatsApp
                        <ArrowUpRight
                          aria-hidden="true"
                          size={15}
                          strokeWidth={1.5}
                          className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                      <p className="mt-3 font-sans text-[10.5px] font-light text-ivory-muted/70">
                        Opens WhatsApp · {siteConfig.whatsappDisplay}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full px-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian/65 transition-colors duration-300 hover:text-gold-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-deep"
                      >
                        <RotateCcw
                          aria-hidden="true"
                          size={14}
                          strokeWidth={1.5}
                        />
                        Start a new request
                      </button>
                      <p className="flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.16em] text-obsidian/65">
                        <LockKeyhole
                          aria-hidden="true"
                          size={12}
                          strokeWidth={1.4}
                          className="text-gold-ink"
                        />
                        Held in strict confidence
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <p className="font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-gold-ink">
                          Private request
                        </p>
                        <h3 className="mt-2.5 font-display text-[2.05rem] font-medium leading-[1.05] tracking-[-0.02em] text-obsidian sm:text-[2.4rem]">
                          {isFamily
                            ? "Tell us who your home needs."
                            : "Tell us where you'd like to grow."}
                        </h3>
                      </div>
                      <p className="inline-flex items-center gap-2 font-sans text-[9px] font-medium uppercase tracking-[0.18em] text-obsidian/65">
                        <LockKeyhole
                          aria-hidden="true"
                          size={12}
                          strokeWidth={1.4}
                          className="text-gold-ink"
                        />
                        Confidential
                      </p>
                    </div>

                    {!isFamily ? (
                      <div className="mt-5 flex items-start gap-3 rounded-[14px] border border-gold-deep/25 bg-primary/[0.05] p-4">
                        <MessageCircle
                          aria-hidden="true"
                          size={16}
                          strokeWidth={1.4}
                          className="mt-0.5 shrink-0 text-gold-ink"
                        />
                        <p className="font-sans text-[12.5px] font-light leading-[1.7] text-obsidian/70">
                          <span className="font-medium text-obsidian">
                            Applying as a professional?
                          </span>{" "}
                          Share your details and our talent team will reply
                          with a private application link. Prefer WhatsApp?{" "}
                          <a
                            href={buildWhatsAppUrl(talentWhatsAppMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline font-medium text-gold-ink hover:text-obsidian"
                          >
                            Message us directly
                            <span className="sr-only">
                              {" "}
                              (opens in a new tab)
                            </span>
                          </a>
                          .
                        </p>
                      </div>
                    ) : null}

                    <form
                      onSubmit={handleSubmit}
                      noValidate
                      className="mt-7 space-y-6"
                    >
                      {/* I am a */}
                      <fieldset>
                        <legend className="lux-form-label">I am a</legend>
                        <div
                          role="group"
                          aria-label="I am a"
                          className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2"
                        >
                          {audienceOptions.map((option) => {
                            const selected = tab === option.value;
                            return (
                              <button
                                key={option.value}
                                type="button"
                                aria-pressed={selected}
                                onClick={() =>
                                  handleAudienceChange(option.value)
                                }
                                className={`inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border px-4 py-3 font-sans text-[10px] font-semibold uppercase tracking-[0.15em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep ${
                                  selected
                                    ? "border-primary bg-primary text-ivory shadow-[0_16px_32px_-20px_rgba(4,26,18,0.85)]"
                                    : "border-obsidian/15 bg-white/40 text-obsidian/65 hover:border-gold-deep/50 hover:text-obsidian"
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`size-1.5 rounded-full ${
                                    selected ? "bg-gold" : "bg-obsidian/25"
                                  }`}
                                />
                                {option.label}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div className="grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2">
                        {/* Role Needed */}
                        <div>
                          <label
                            htmlFor="request-role"
                            className="lux-form-label"
                          >
                            Role needed
                          </label>
                          <div className="relative mt-2.5">
                            <select
                              id="request-role"
                              name="role"
                              value={selectedRole}
                              onChange={(event) =>
                                handleRoleChange(event.target.value)
                              }
                              aria-required="true"
                              aria-invalid={roleError ? "true" : undefined}
                              aria-describedby={
                                roleError ? "request-role-error" : undefined
                              }
                              className="lux-field appearance-none pr-10"
                            >
                              <option value="">Select a role</option>
                              {roleNeededOptions.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              size={16}
                              strokeWidth={1.4}
                              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-obsidian/65"
                            />
                          </div>
                          {roleError ? (
                            <p
                              id="request-role-error"
                              className="mt-1.5 font-sans text-[11.5px] text-[#9a3b2c]"
                            >
                              {roleError}
                            </p>
                          ) : null}
                        </div>

                        {/* Employment Type */}
                        <fieldset
                          aria-describedby={
                            errors.employmentType
                              ? "request-employment-error"
                              : undefined
                          }
                        >
                          <legend className="lux-form-label">
                            Employment type
                          </legend>
                          <div
                            role="group"
                            aria-label="Employment type"
                            className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-full border border-obsidian/10 bg-white/40 p-1.5"
                          >
                            {employmentTypeOptions.map((option) => {
                              const selected = form.employmentType === option;
                              return (
                                <button
                                  key={option}
                                  id={fieldId(option)}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() =>
                                    updateField("employmentType", option)
                                  }
                                  className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-2 font-sans text-[9.5px] font-semibold uppercase tracking-[0.1em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep sm:text-[10px] ${
                                    selected
                                      ? "bg-primary text-ivory shadow-[0_12px_22px_-16px_rgba(4,26,18,0.85)]"
                                      : "text-obsidian/70 hover:bg-obsidian/[0.05] hover:text-obsidian"
                                  }`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                          {errors.employmentType ? (
                            <p
                              id="request-employment-error"
                              className="mt-1.5 font-sans text-[11.5px] text-[#9a3b2c]"
                            >
                              {errors.employmentType}
                            </p>
                          ) : null}
                        </fieldset>

                        {/* Location */}
                        <div>
                          <label
                            htmlFor="request-location"
                            className="lux-form-label"
                          >
                            {isFamily
                              ? "Household location"
                              : "Where are you based?"}
                          </label>
                          <input
                            id="request-location"
                            name="location"
                            type="text"
                            autoComplete="address-level2"
                            placeholder={
                              isFamily
                                ? "e.g. Westlands, Nairobi"
                                : "e.g. Nairobi, Kenya"
                            }
                            value={form.location}
                            onChange={(event) =>
                              updateField("location", event.target.value)
                            }
                            aria-required="true"
                            aria-invalid={errors.location ? "true" : undefined}
                            aria-describedby={
                              errors.location
                                ? "request-location-error"
                                : undefined
                            }
                            className="lux-field mt-2.5"
                          />
                          {errors.location ? (
                            <p
                              id="request-location-error"
                              className="mt-1.5 font-sans text-[11.5px] text-[#9a3b2c]"
                            >
                              {errors.location}
                            </p>
                          ) : null}
                        </div>

                        {/* Start Date */}
                        <div>
                          <label
                            htmlFor="request-start-date"
                            className="lux-form-label"
                          >
                            Start date{" "}
                            <span className="font-normal normal-case tracking-normal text-obsidian/65">
                              (optional)
                            </span>
                          </label>
                          <input
                            id="request-start-date"
                            name="startDate"
                            type="date"
                            value={form.startDate}
                            onChange={(event) =>
                              updateField("startDate", event.target.value)
                            }
                            aria-invalid={
                              errors.startDate ? "true" : undefined
                            }
                            aria-describedby={
                              errors.startDate
                                ? "request-start-date-error"
                                : "request-start-date-hint"
                            }
                            className="lux-field mt-2.5"
                          />
                          {errors.startDate ? (
                            <p
                              id="request-start-date-error"
                              className="mt-1.5 font-sans text-[11.5px] text-[#9a3b2c]"
                            >
                              {errors.startDate}
                            </p>
                          ) : (
                            <p
                              id="request-start-date-hint"
                              className="mt-1.5 font-sans text-[11px] font-light text-obsidian/65"
                            >
                              Approximate is fine — we can confirm together.
                            </p>
                          )}
                        </div>

                        {/* Full Name */}
                        <div>
                          <label
                            htmlFor="request-name"
                            className="lux-form-label"
                          >
                            Full name
                          </label>
                          <input
                            id="request-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Your full name"
                            value={form.name}
                            onChange={(event) =>
                              updateField("name", event.target.value)
                            }
                            aria-required="true"
                            aria-invalid={errors.name ? "true" : undefined}
                            aria-describedby={
                              errors.name ? "request-name-error" : undefined
                            }
                            className="lux-field mt-2.5"
                          />
                          {errors.name ? (
                            <p
                              id="request-name-error"
                              className="mt-1.5 font-sans text-[11.5px] text-[#9a3b2c]"
                            >
                              {errors.name}
                            </p>
                          ) : null}
                        </div>

                        {/* Phone / WhatsApp */}
                        <div>
                          <label
                            htmlFor="request-phone"
                            className="lux-form-label"
                          >
                            Phone / WhatsApp
                          </label>
                          <input
                            id="request-phone"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder="+44 7700 900123"
                            value={form.phone}
                            onChange={(event) =>
                              updateField("phone", event.target.value)
                            }
                            aria-required="true"
                            aria-invalid={errors.phone ? "true" : undefined}
                            aria-describedby={
                              errors.phone ? "request-phone-error" : undefined
                            }
                            className="lux-field mt-2.5"
                          />
                          {errors.phone ? (
                            <p
                              id="request-phone-error"
                              className="mt-1.5 font-sans text-[11.5px] text-[#9a3b2c]"
                            >
                              {errors.phone}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      {/* Honeypot */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
                      >
                        <label htmlFor="request-website">Website</label>
                        <input
                          id="request-website"
                          name="website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={honeypot}
                          onChange={(event) => setHoneypot(event.target.value)}
                        />
                      </div>

                      {status === "error" ? (
                        <div
                          role="alert"
                          className="flex items-start gap-3 rounded-[14px] border border-[#9a3b2c]/30 bg-[#9a3b2c]/[0.06] p-4 font-sans text-[12.5px] font-light leading-[1.7] text-[#7d2f23]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-[#9a3b2c]/40 font-sans text-[11px] font-semibold"
                          >
                            !
                          </span>
                          <span>
                            We couldn&apos;t send your request just now. Please
                            try again, or{" "}
                            <a
                              href={buildWhatsAppUrl(requestWhatsAppMessage)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-underline font-medium text-[#7d2f23] hover:text-obsidian"
                            >
                              message our team on WhatsApp
                            </a>
                            .
                          </span>
                        </div>
                      ) : null}

                      <div className="flex flex-col gap-4 border-t border-obsidian/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                        <button
                          type="submit"
                          disabled={status === "submitting"}
                          className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 font-sans text-[10.5px] font-semibold uppercase tracking-[0.19em] text-ivory shadow-[0_22px_48px_-26px_rgba(4,26,18,0.9)] transition-all duration-500 hover:bg-surface hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                        >
                          {status === "submitting" ? (
                            <>
                              <LoaderCircle
                                aria-hidden="true"
                                size={16}
                                strokeWidth={1.6}
                                className="animate-spin"
                              />
                              Sending your request…
                            </>
                          ) : (
                            <>
                              Send Private Request
                              <ArrowUpRight
                                aria-hidden="true"
                                size={15}
                                strokeWidth={1.5}
                                className="text-gold-light transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              />
                            </>
                          )}
                        </button>

                        <p className="flex items-center justify-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.16em] text-obsidian/65">
                          <ShieldCheck
                            aria-hidden="true"
                            size={13}
                            strokeWidth={1.4}
                            className="text-gold-ink"
                          />
                          Held in strict confidence
                        </p>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
