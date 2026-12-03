# RaktaGrid — waitlist website

Phase 1 of the PRD: the marketing + waitlist site. Next.js 16 (App Router), Tailwind v4,
GSAP + ScrollTrigger, Lenis smooth scroll, react-three-fiber for the hero.

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Structure

| Path | What |
|---|---|
| `src/app/page.tsx` | Page composition (Hero → Problem → How it works → Donors → Hospitals → Join) |
| `src/components/hero/NetworkScene.tsx` | Three.js donor-network visual (custom shaders) |
| `src/components/sections/*` | Page sections |
| `src/lib/waitlist.ts` | **Form contract**: zod schemas shared by client + API |
| `src/lib/store.ts` | **Temporary in-memory store**: replace with the database |
| `src/app/api/waitlist/route.ts` | `POST` donor signup |
| `src/app/api/hospital-interest/route.ts` | `POST` hospital pilot request |
| `src/lib/photos.ts` | Unsplash photography (hotlinked), swap for your own |

## Hooking up the backend

Only `src/lib/store.ts` needs to change. Keep the return contract:

- `saveDonor(input)` → `"created"` for a new phone number, `"exists"` for a duplicate
- `saveHospitalLead(input)` → same, keyed on email

Phone numbers arrive normalised to 10 digits (`9876543210`). `bloodGroup` is one of
`A+ A- B+ B- AB+ AB- O+ O- unknown`, and should be stored as **self-reported / unverified**
(the PRD's Blue Tick is granted only after a hospital cross-match). Store `consent_at`, since this is
health data under the DPDP Act 2023.

Set `NEXT_PUBLIC_SITE_URL` in production so Open Graph URLs resolve.
