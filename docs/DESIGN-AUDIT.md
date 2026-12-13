# Design system audit

**Audit date:** 2026-12-13  
**Source of truth:** [DESIGN.md](./DESIGN.md)

## Scope and method

Audited files under `src/components/**` and `src/app/**` for palette literals,
accent classes, surface effects, status treatments, font usage, photo filters,
icon usage, and text-size floors. Checked Home, Projects, Events, People, and
every section of `/dev/ui` in dark and light themes at 360px and 1440px. The
browser pass found no page-level horizontal overflow or unreadable token pairs
in the displayed content. The wider responsive results are recorded in
[RESPONSIVE-AUDIT.md](./RESPONSIVE-AUDIT.md).

The local database has no project, event, or member records, so populated
production cards and their live images could not be manually inspected. The
`/dev/ui` fixtures were used to check reusable component states and photo
treatment.

## Findings

| File | Issue | Rule | Fixed? |
|---|---|---|---|
| `src/app/global-error.tsx` | Duplicated theme hex/RGB values outside the token stylesheet. | Theme colors are declared only in the token CSS. | Yes — removed the duplicate values and use the global theme tokens. |
| `src/components/events/RegistrationModal.tsx` | Amber/red status and validation styles; team-email instructions were below the prose size floor. | No accent colors; prose is at least 14px. | Yes — neutral token styles and 14px instructions. |
| `src/components/ui/Toast.tsx` | Toast used a shadow; its icon dismiss button did not have a strong control border. | Flat surfaces; icon buttons use `border-line-strong`. | Yes. |
| `src/components/achievements/AchievementCard.tsx`, `src/components/events/EventModal.tsx` | Verified and registered states did not use the shared outlined/filled status variants. | Completed states are outlined; active states are filled. | Yes — use the shared monochrome badge variants. |
| `src/components/ui/AnnouncementBanner.tsx`, `src/components/navigation/MobileMenu.tsx`, `src/components/ui/SocialLinks.tsx` | Icon controls lacked the required strong border. | Icon buttons use `border-line-strong`. | Yes. |
| `src/components/projects/ContributorList.tsx`, `src/components/people/ProfileProjects.tsx` | Interactive bordered rows used the decorative line token. A project-role label also used monospace. | Controls use `border-line-strong`; monospace is limited to the approved data categories. | Yes. |
| `src/components/projects/ProjectsBoard.tsx` | Disabled load-more control used `opacity-60` and omitted the disabled cursor. | Disabled CTAs use `opacity-40 cursor-not-allowed`. | Yes. |
| `src/app/(public)/join/page.tsx`, `src/components/join/JoinClosed.tsx`, `src/components/join/JoinForm.tsx`, `src/components/join/WhatYouCanDo.tsx` | Multi-word headings used the display font outside its allowlist. | `.font-display` is restricted to the §2 allowlist and sizes of at least 24px. | Yes — headings use the default sans font. |
| `src/components/people/MemberRow.tsx`, `src/app/dev/ui/sections/AvatarSection.tsx` | Batch labels, a GitHub handle, and avatar-size labels used monospace outside the allowed categories. | Monospace is limited to dates, counts, metrics, ranks, tech chips, and timestamps. | Yes. |
| `src/components/events/EventCard.tsx`, `src/components/events/EventModal.tsx`, `src/components/events/EventPosterCard.tsx`, `src/components/gallery/Lightbox.tsx`, `src/components/projects/FeaturedProjectCard.tsx` | Directly rendered event, gallery, and lead photos were missing the grayscale-to-color treatment. | All photo slots use grayscale by default and transition to color on hover/focus. | Yes — added the shared photo treatment; poster images also respond to parent focus. |
| `src/app/dev/ui/sections/ProjectTabsSection.tsx`, `src/app/dev/ui/sections/ScrollTypingSection.tsx` | Explanatory copy used 12px text. | Prose is at least 14px; small metadata is at least 12px. | Yes — increased explanatory copy to 14px. |
| `reference/core_vcet_platform_prototype.html` | The reference still uses accent colors, gradients/glows, and a background grid; visual structure also differs from the current app. This is a broader prototype refresh, not a small source fix. | Monochrome palette, flat surfaces, no glows/grids; Home, Projects, Events, and People should be comparable to the reference. | No — follow-up issue required. Issue creation was unavailable from this session (the repository issue page returned 404 and the available GitHub integration is read-only). |

## Verification notes

- The hard-coded color scan reports only the neutral token declarations in
  `src/app/globals.css` and the pure white/black QR colors in
  `src/components/events/RegistrationPass.tsx`. The latter, including the QR's
  white scan surface, is the documented QR exception.
- No Tailwind accent-color classes or emoji were found under `src/`.
- No gradients or shadows remain under `src/`. The remaining blur utilities are
  the sticky frosted header and modal backdrop; neither is used as a glow.
- Status badges use the shared monochrome filled/outlined variants. Disabled
  CTAs use the specified opacity and cursor treatment.
- `font-display` remains only on the wordmark, approved section keywords,
  leaderboard rank, and community-lead names. Remaining `font-mono` uses are
  dates, counts/metrics, rank/position values, tech chips, or timestamps.
- The source-of-truth contrast ratios in `DESIGN.md` match the dark/light token
  values used by the app. No unreadable pair was observed in the checked views.
- `DESIGN.md` still contains a “Pending App Migration” note that describes
  legacy values in `src/app/globals.css` and `tailwind.config.ts`; both already
  use the semantic monochrome tokens.

## Checks

- `npm run lint` — passed.
- `git diff --check` — passed.
- Browser matrix — 20 page/viewport/theme cases; no horizontal overflow.
- `npm run typecheck` — blocked by existing Prisma-generated-client mismatches
  for registration `passCode`, `event`, and `team` fields in
  `src/services/event-registration.service.ts` and `src/services/me.service.ts`.
- `npm test` — 107 passed, 56 failed. Most failures are Prisma client
  initialization errors in database-backed tests; one unrelated contact-schema
  test expects a different validation result.
