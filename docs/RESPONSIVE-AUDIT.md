# Responsive audit

> This audit predates the Home and About merge. The Home and About results below do not cover the current homepage or the `/about` redirect.

## Scope and method

Re-run on 2026-12-13 in the integrated Chromium browser against the local
Next.js app. The 10 implemented pages and an explicit not-found route were
checked at 360, 390, 768, 1024, and 1440 CSS pixels wide in both dark and light
themes (110 page/viewport/theme cases). Page checks used a 640px viewport
height. All modal previews were checked at 360x640 in both themes.

The browser check measured document horizontal overflow, visible interactive
target dimensions, heading clipping, and modal scrolling/closing. No screenshots
were saved to the repository; "Not saved" in the tables is deliberate. No
physical phone or mobile software keyboard was available, so real-device and
keyboard-overlay behavior remain unverified.

The local database had no project, event, member, achievement, or gallery
records. The affected pages and modal previews were used where possible; actual
data-heavy page cards and a populated People scroller could not be checked.
Join displayed its signed-out gate, so its authenticated application form was
not available in this run.

## Page matrix

Each row covers both listed themes at that width.

| Page | Width | Theme | Problem | Screenshot | PR |
|---|---:|---|---|---|---|
| Home | 360 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings; locally empty stats and project/event/member sections. | Not saved | - |
| Home | 390 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings; locally empty stats and project/event/member sections. | Not saved | - |
| Home | 768 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings; locally empty stats and project/event/member sections. | Not saved | - |
| Home | 1024 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings; locally empty stats and project/event/member sections. | Not saved | - |
| Home | 1440 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings; locally empty stats and project/event/member sections. | Not saved | - |
| About | 360 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| About | 390 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| About | 768 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| About | 1024 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| About | 1440 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| Projects | 360 | Dark + Light | No overflow or clipped headings; empty project state (0 records), so project-card titles were unavailable. | Not saved | - |
| Projects | 390 | Dark + Light | No overflow or clipped headings; empty project state (0 records), so project-card titles were unavailable. | Not saved | - |
| Projects | 768 | Dark + Light | No overflow or clipped headings; empty project state (0 records), so project-card titles were unavailable. | Not saved | - |
| Projects | 1024 | Dark + Light | No overflow or clipped headings; empty project state (0 records), so project-card titles were unavailable. | Not saved | - |
| Projects | 1440 | Dark + Light | No overflow or clipped headings; empty project state (0 records), so project-card titles were unavailable. | Not saved | - |
| Events | 360 | Dark + Light | No overflow or clipped headings; event series were empty, so event-card titles were unavailable. | Not saved | - |
| Events | 390 | Dark + Light | No overflow or clipped headings; event series were empty, so event-card titles were unavailable. | Not saved | - |
| Events | 768 | Dark + Light | No overflow or clipped headings; event series were empty, so event-card titles were unavailable. | Not saved | - |
| Events | 1024 | Dark + Light | No overflow or clipped headings; event series were empty, so event-card titles were unavailable. | Not saved | - |
| Events | 1440 | Dark + Light | No overflow or clipped headings; event series were empty, so event-card titles were unavailable. | Not saved | - |
| People | 360 | Dark + Light | No overflow or clipped headings; 0 members/leads, so populated scroller and profile titles were unavailable. | Not saved | - |
| People | 390 | Dark + Light | No overflow or clipped headings; 0 members/leads, so populated scroller and profile titles were unavailable. | Not saved | - |
| People | 768 | Dark + Light | No overflow or clipped headings; 0 members/leads, so populated scroller and profile titles were unavailable. | Not saved | - |
| People | 1024 | Dark + Light | No overflow or clipped headings; 0 members/leads, so populated scroller and profile titles were unavailable. | Not saved | - |
| People | 1440 | Dark + Light | No overflow or clipped headings; 0 members/leads, so populated scroller and profile titles were unavailable. | Not saved | - |
| Achievements | 360 | Dark + Light | No overflow or clipped headings; no verified achievement records were present. | Not saved | - |
| Achievements | 390 | Dark + Light | No overflow or clipped headings; no verified achievement records were present. | Not saved | - |
| Achievements | 768 | Dark + Light | No overflow or clipped headings; no verified achievement records were present. | Not saved | - |
| Achievements | 1024 | Dark + Light | No overflow or clipped headings; no verified achievement records were present. | Not saved | - |
| Achievements | 1440 | Dark + Light | No overflow or clipped headings; no verified achievement records were present. | Not saved | - |
| Gallery | 360 | Dark + Light | No overflow or clipped headings; no gallery photos were present for page image checks. | Not saved | - |
| Gallery | 390 | Dark + Light | No overflow or clipped headings; no gallery photos were present for page image checks. | Not saved | - |
| Gallery | 768 | Dark + Light | No overflow or clipped headings; no gallery photos were present for page image checks. | Not saved | - |
| Gallery | 1024 | Dark + Light | No overflow or clipped headings; no gallery photos were present for page image checks. | Not saved | - |
| Gallery | 1440 | Dark + Light | No overflow or clipped headings; no gallery photos were present for page image checks. | Not saved | - |
| Join | 360 | Dark + Light | No overflow or clipped headings; signed-out gate shown, authenticated application form unavailable. | Not saved | - |
| Join | 390 | Dark + Light | No overflow or clipped headings; signed-out gate shown, authenticated application form unavailable. | Not saved | - |
| Join | 768 | Dark + Light | No overflow or clipped headings; signed-out gate shown, authenticated application form unavailable. | Not saved | - |
| Join | 1024 | Dark + Light | No overflow or clipped headings; signed-out gate shown, authenticated application form unavailable. | Not saved | - |
| Join | 1440 | Dark + Light | No overflow or clipped headings; signed-out gate shown, authenticated application form unavailable. | Not saved | - |
| Contact | 360 | Dark + Light | No overflow or short targets; after focusing Message, its field remains above the sticky Send button. Keyboard overlay unverified. | Not saved | - |
| Contact | 390 | Dark + Light | No overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| Contact | 768 | Dark + Light | No overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| Contact | 1024 | Dark + Light | No overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| Contact | 1440 | Dark + Light | No overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| Leaderboard | 360 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| Leaderboard | 390 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| Leaderboard | 768 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| Leaderboard | 1024 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| Leaderboard | 1440 | Dark + Light | No horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| 404 | 360 | Dark + Light | Expected 404 fallback; no horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| 404 | 390 | Dark + Light | Expected 404 fallback; no horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| 404 | 768 | Dark + Light | Expected 404 fallback; no horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| 404 | 1024 | Dark + Light | Expected 404 fallback; no horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |
| 404 | 1440 | Dark + Light | Expected 404 fallback; no horizontal overflow, sub-44px visible targets, or clipped headings. | Not saved | - |

## Modal checks

Modal previews were opened at 360x640 in both themes; each was closed with
Escape in one theme and the close button in the other.

| Modal | Width | Theme | Problem | Screenshot | PR |
|---|---:|---|---|---|---|
| Project | 360x640 | Dark + Light | Full-data preview scrolls within the dialog; page does not overflow; close target is 44x44. Cover and avatar images loaded with cover fitting. | Not saved | - |
| Event | 360x640 | Dark + Light | Details scroll within the dialog; page does not overflow; controls including close and Register are at least 44x44. | Not saved | - |
| Registration | 360x640 | Dark + Light | Team form expanded and scrolls within the dialog; page does not overflow; controls are at least 44x44. | Not saved | - |
| Member | 360x640 | Dark + Light | Full profile preview scrolls within the dialog; page does not overflow; close target is 44x44. | Not saved | - |
| Lightbox | 360x640 | Dark + Light | Preview fits without dialog scrolling; page does not overflow; image uses contain fitting and controls are at least 44x44. | Not saved | - |

## Additional observations and fixes

- The first page-matrix pass found the Footer Contact link measured 52x17px.
  Its target was raised to a 44px minimum height; the final 110-case rerun
  found no visible interactive target below 44x44px.
- Keyboard activation of "Skip to main content" initially placed the About
  heading beneath the sticky header. The skip link now has a 44px minimum height
  and the main target has scroll margin. The heading is unobscured at all five
  widths in both themes (10 anchor checks).
- The Contact textarea is given bottom scroll margin to account for the sticky
  submit area. In the 360x640 emulated viewport, clicking Message placed the
  field above the Send button with no overlap.
- Project-domain and event-series rows use their own horizontal overflow
  containers; the People scroller also uses an `overflow-x-auto` container.
  People had no records in this run, so populated scroller behavior remains
  unverified.
- Project and Lightbox modal preview images loaded and retained their intended
  `object-cover` / `object-contain` behavior. Content images on the record-backed
  pages could not be checked because the local data was empty.
- No GitHub issues were created. The small CSS fixes were made directly;
  no larger layout issue was observed in the available content.

## Limitations

- No physical phone or software keyboard was available. The Contact message
  field and sticky submit button were checked in a 360x640 viewport, but actual
  keyboard resizing/occlusion needs a device check.
- Record-backed content is empty locally, and Join requires authentication.
  Long live titles, populated filters/scrollers, and real page photos therefore
  need a data-backed follow-up visual check.
- Screenshots were inspected in the browser but not saved to the repository.

## Verification

- Browser page matrix: 110 cases; all 11 routes checked at all five widths in
  both themes. Zero horizontal page overflow, zero visible targets below
  44x44px, and no clipped headings detected.
- Sticky-anchor check: 10 width/theme cases passed; the heading remains below
  the sticky header.
- Modal checks: 10 modal/theme cases at 360x640; all opened and closed, long
  dialogs scrolled internally, and no page overflow was detected.
- Contact focus check: Message stayed unobscured and the sticky Send button
  remained visible in the emulated 360x640 viewport.
- ESLint on the changed TSX files and `git diff --check` passed.
- `npm run typecheck` remains blocked by pre-existing Prisma client/service
  mismatches (`passCode` and registration relation fields in
  `src/services/event-registration.service.ts` and `src/services/me.service.ts`);
  no responsive files appeared in the diagnostics.
