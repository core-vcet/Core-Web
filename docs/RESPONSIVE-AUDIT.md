# Responsive audit

## Scope and method

Run on 2026-12-10 in the integrated Chromium browser against the local Next.js
app. Each listed page was checked at 360, 390, 768, 1024, and 1440 CSS pixels
wide in both dark and light themes (110 page/viewport/theme cases). Height was
640px; modal checks used 360x640. Visible links, buttons, and form controls were
checked for a minimum 44x44px target and the document was checked for horizontal
scrolling.

This was an automated browser viewport check, not a physical-phone test. No
screenshots were saved to the repository; "Not saved" in the table is deliberate.
API-backed project, event, and gallery content was not available locally, so the
results for those pages cover the rendered shell/loading state, not populated
records. The real-phone, keyboard-overlay, and manual image-distortion checks
remain outstanding.

## Page matrix

Theme is "Dark + light" in every row. The problem column reports results for both
themes at the listed width.

| Page | Width | Theme | Problem | Screenshot | PR |
|---|---:|---|---|---|---|
| Home | 360 | Dark + light | No page overflow; visible targets pass. | Not saved | - |
| Home | 390 | Dark + light | No page overflow; visible targets pass. | Not saved | - |
| Home | 768 | Dark + light | No page overflow; visible targets pass after header breakpoint fix. | Not saved | - |
| Home | 1024 | Dark + light | No page overflow; visible targets pass. | Not saved | - |
| Home | 1440 | Dark + light | No page overflow; visible targets pass. | Not saved | - |
| About | 360 | Dark + light | No page overflow; visible targets pass. | Not saved | - |
| About | 390 | Dark + light | No page overflow; visible targets pass. | Not saved | - |
| About | 768 | Dark + light | No page overflow; visible targets pass after header breakpoint fix. | Not saved | - |
| About | 1024 | Dark + light | No page overflow; visible targets pass. | Not saved | - |
| About | 1440 | Dark + light | No page overflow; visible targets pass. | Not saved | - |
| Projects | 360 | Dark + light | No shell overflow; projects API stayed in loading state. | Not saved | - |
| Projects | 390 | Dark + light | No shell overflow; projects API stayed in loading state. | Not saved | - |
| Projects | 768 | Dark + light | No shell overflow after header breakpoint fix; API content unavailable. | Not saved | - |
| Projects | 1024 | Dark + light | No shell overflow; projects API content unavailable. | Not saved | - |
| Projects | 1440 | Dark + light | No shell overflow; projects API content unavailable. | Not saved | - |
| Events | 360 | Dark + light | No shell overflow; event API content unavailable. | Not saved | - |
| Events | 390 | Dark + light | No shell overflow; event API content unavailable. | Not saved | - |
| Events | 768 | Dark + light | No shell overflow after header breakpoint fix; API content unavailable. | Not saved | - |
| Events | 1024 | Dark + light | No shell overflow; event API content unavailable. | Not saved | - |
| Events | 1440 | Dark + light | No shell overflow; event API content unavailable. | Not saved | - |
| People | 360 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| People | 390 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| People | 768 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| People | 1024 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| People | 1440 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Achievements | 360 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Achievements | 390 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Achievements | 768 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Achievements | 1024 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Achievements | 1440 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Gallery | 360 | Dark + light | No shell overflow; gallery API content unavailable for image checks. | Not saved | - |
| Gallery | 390 | Dark + light | No shell overflow; gallery API content unavailable for image checks. | Not saved | - |
| Gallery | 768 | Dark + light | No shell overflow after header breakpoint fix; gallery content unavailable. | Not saved | - |
| Gallery | 1024 | Dark + light | No shell overflow; gallery API content unavailable for image checks. | Not saved | - |
| Gallery | 1440 | Dark + light | No shell overflow; gallery API content unavailable for image checks. | Not saved | - |
| Join | 360 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Join | 390 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Join | 768 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Join | 1024 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Join | 1440 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Contact | 360 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Contact | 390 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Contact | 768 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Contact | 1024 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Contact | 1440 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Leaderboard | 360 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Leaderboard | 390 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Leaderboard | 768 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Leaderboard | 1024 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| Leaderboard | 1440 | Dark + light | Route is not implemented; rendered 404 shell has no overflow. | Not saved | - |
| 404 | 360 | Dark + light | No page overflow; visible targets pass. | Not saved | - |
| 404 | 390 | Dark + light | No page overflow; visible targets pass. | Not saved | - |
| 404 | 768 | Dark + light | No page overflow; visible targets pass after header breakpoint fix. | Not saved | - |
| 404 | 1024 | Dark + light | No page overflow; visible targets pass. | Not saved | - |
| 404 | 1440 | Dark + light | No page overflow; visible targets pass. | Not saved | - |

## Modal checks

| Modal | Width | Theme | Problem | Screenshot | PR |
|---|---:|---|---|---|---|
| Project | 360x640 | Dark + light | Not verified: project API returned 404 and the board remained loading. | Not saved | - |
| Event | 360x640 | Dark + light | Preview content scrolls within the dialog; 44x44 close control; Escape closes; no page overflow. | Not saved | - |
| Registration | 360x640 | Dark + light | Team form scrolls within the dialog; fields remain in the scrollable panel; 44x44 close control; Escape closes. | Not saved | - |
| Member | 360x640 | Dark + light | Member detail modal is not implemented. | Not saved | - |
| Lightbox | 360x640 | Dark + light | Preview fits without page overflow; 44x44 close control; Escape closes. | Not saved | - |

The registration form was checked with the team fields expanded. An actual mobile
software keyboard was not available, so keyboard occlusion is unverified.

## Additional observations

- The 360px Projects `SectionHeader` descriptor wraps onto two lines without
  horizontal overflow or clipping.
- Project-domain and event-series tablists use their own horizontal overflow
  containers. A populated People page/scroller is not available to verify.
- The standalone People filters preview opens a closable mobile filter sheet at
  360x640; its visible controls meet the 44px target.
- The previous 768px overflow came from rendering the full desktop navigation and
  Join action at the `md` breakpoint. Those controls now switch at `lg`; the
  110-case viewport matrix passed after the change.
- Shared header/footer links and the `Button asChild` link case now retain 44px
  minimum targets. People filter chips, small buttons, section actions, and
  announcement links were also raised to that minimum.
- Sticky-anchor overlap and image distortion need a visual/manual check with
  populated content and a real phone.

## Larger follow-up work

The following are issue-sized route/feature gaps, not small CSS fixes:

1. Implement the People route and its member detail modal.
2. Implement the Achievements route.
3. Implement the Join route and its registration form.
4. Implement the Contact route.
5. Implement the Leaderboard route.

These issues were not created in GitHub during this run: the available GitHub
integration is read-only and the browser session is signed out. No
`CODEOWNERS` file was present; `@Madhurashastry14` is only a suggested assignee
based on the repository's origin remote, not an actual assignment.

## Verification

- Browser viewport matrix: 110 cases, zero horizontal overflow and zero visible
  controls below 44x44px after fixes. Missing pages above were checked as their
  404 fallback, not as the intended pages.
- Focused test: `npx vitest run tests/button.test.tsx` passed.
- ESLint on changed TypeScript/TSX files passed.
- Full `npm test` could not pass in this environment: 55 existing tests failed
  because the configured PostgreSQL service is unavailable.
- `npm run typecheck` is blocked by existing Prisma-generated-client type
  mismatches (`passCode`, relation fields) in `src/services/`; no changed files
  appeared in those diagnostics.
