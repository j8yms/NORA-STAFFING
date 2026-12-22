import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";

import { employmentTypeOptions, roleNeededOptions } from "@/lib/content";

export const runtime = "nodejs";

type EnquiryPayload = {
  audience?: unknown;
  role?: unknown;
  employmentType?: unknown;
  location?: unknown;
  startDate?: unknown;
  name?: unknown;
  phone?: unknown;
  website?: unknown;
};

function cleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime());
}

export async function POST(request: Request) {
  let payload: EnquiryPayload;

  try {
    payload = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 },
    );
  }

  // Quietly accept honeypot submissions so bots do not learn they were caught.
  if (cleanString(payload.website)) {
    return NextResponse.json({ ok: true, reference: "NORA-0000" });
  }

  const audience =
    payload.audience === "family" || payload.audience === "professional"
      ? payload.audience
      : "";
  const role = cleanString(payload.role);
  const employmentType = cleanString(payload.employmentType);
  const location = cleanString(payload.location);
  const startDate = cleanString(payload.startDate);
  const name = cleanString(payload.name);
  const phone = cleanString(payload.phone);
  const phoneDigits = phone.replace(/\D/g, "");

  const errors: string[] = [];

  if (!audience) {
    errors.push("Please choose whether you are a family or a professional.");
  }
  if (!roleNeededOptions.includes(role as (typeof roleNeededOptions)[number])) {
    errors.push("Please choose a valid role.");
  }
  if (
    !employmentTypeOptions.includes(
      employmentType as (typeof employmentTypeOptions)[number],
    )
  ) {
    errors.push("Please choose a valid employment type.");
  }
  if (location.length < 2 || location.length > 120) {
    errors.push("Please provide a valid location.");
  }
  if (startDate && !isValidDate(startDate)) {
    errors.push("Please provide a valid start date.");
  }
  if (name.length < 2 || name.length > 120) {
    errors.push("Please provide a valid name.");
  }
  if (phone.length > 40 || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.push("Please provide a valid phone or WhatsApp number.");
  }

  if (errors.length > 0) {
    return NextResponse.json(
      { ok: false, error: errors[0] },
      { status: 422 },
    );
  }

  const reference = `NORA-${randomInt(1000, 9999)}`;

  /*
   * Delivery integration point.
   * The concierge request has been validated and is logged for the NORA team.
   * Connect your transactional email or CRM provider here (for example Resend,
   * Postmark or HubSpot) before taking the site live.
   */
  console.info("[NORA concierge request]", {
    reference,
    audience,
    role,
    employmentType,
    location,
    hasStartDate: Boolean(startDate),
    hasPhone: Boolean(phone),
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, reference });
}
