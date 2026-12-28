# NORA Domestic Staffing Agency (Kenya)

Premium, editorial marketing site for **NORA** — a Kenya-based private domestic staffing agency serving African households with three core roles:

- **Nannies** (childcare professionals)
- **Housegirls** (domestic assistants / housekeepers)
- **Caregivers** (elder & home care)

## Production contact details (configured)

- WhatsApp: **+254 183 887 356** (https://wa.me/254183887356)
- Email: **noraagency54@gmail.com**
- Country: **Kenya**
- Service region: **Kenya (nationwide; Nairobi base)**
- Currency/region label: **KES / Kenya**

These defaults are hardcoded safely in lib/config.ts and can be overridden with environment variables.

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Motion (Framer Motion) for restrained reveals/interactions
- Lenis smooth scrolling (respects reduced motion)

## Setup

`ash
npm install
`

## Environment variables

Copy .env.example to .env.local (optional). Defaults are already set for production contact details.

`ash
cp .env.example .env.local
`

Available keys:

- NEXT_PUBLIC_WHATSAPP_NUMBER — digits only, E.164 format without + (default: 254183887356)
- NEXT_PUBLIC_EMAIL — contact email (default: 
oraagency54@gmail.com)
- NEXT_PUBLIC_COUNTRY — country label (default: Kenya)
- NEXT_PUBLIC_REGION — service region label (default: Kenya (nationwide; Nairobi base))

## Development / preview

`ash
npm run dev
# open http://localhost:3000
`

## Quality checks

`ash
npm run lint
npx tsc --noEmit
npm run build
`

## Production preview

`ash
npm run build
npm run start
# open http://localhost:3000
`

## Brand assets

Final NORA photography lives in `public/images/nora/` (11 images served via `next/image` with `fill`, `object-cover`, role-specific `object-position` and tuned `sizes`/`deviceSizes`) and is used across Hero, Services, Why NORA, The NORA Standard, and Dual Audience panels.

The authentic NORA logo (`public/brand/nora-logo.png`) and cropped illustrated nanny-and-child shelter emblem (`public/brand/nora-emblem.png`) are tracked in Git and used in the navbar, hero shelter frame, and footer.

Additional optional brand assets can be dropped into public/brand/:

- public/brand/nora-logo.png
- public/brand/nora-office.jpg
- public/brand/nora-nanny.jpg (optional)
- public/brand/nora-housegirl.jpg (optional)
- public/brand/nora-caregiver.jpg (optional)

If assets are missing, the UI uses designed emerald/gold fallbacks (no random stock photos).

## Notes

- The concierge form posts to /api/enquiry and also generates a pre-filled WhatsApp brief using the configured number.
- Testimonials in content are sample copy and should be replaced with verified client testimonials before launch.
