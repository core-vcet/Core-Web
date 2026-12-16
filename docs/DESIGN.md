# CoRE Design System & Visual Specification

> **Official Name:** Center of Research and Excellence (CoRE), VCET Puttur<br>
> **Repository:** `core-vcet/Core-Web`  
> **Reference Prototype:** `reference/core_vcet_platform_prototype.html` _(visual & flow contract)_  
> **API Contract:** [`docs/API_REFERENCE.md`](./API_REFERENCE.md)

---

## 1. Core Aesthetic & Soft Monochrome Color Tokens

CoRE uses the **neutral monochrome palette below** across both Dark (default) and Light themes. There are **zero color accents** (no cyan, blue, violet, emerald, amber, or rose) and **zero decorative glows, neon shadows, or background grids**. Apply colors through semantic roles rather than choosing arbitrary values in individual components.

The palette is deliberately **soft, not stark**: the canvas is a soft black (dark) or soft off-white (light) instead of pure `#000` / `#FFF`, text is a soft white / soft black, borders and dividers are low-contrast, and the primary button is a soft inverted tone. Contrast stays comfortably above WCAG AA, but large areas never flip between pure black and pure white, which is what made the earlier palette feel sharp.

### Neutral palette

| Name          | HEX       | Name         | HEX       |
| :------------ | :-------- | :----------- | :-------- |
| Soft Black    | `#121212` | Neutral Grey | `#8A8A8A` |
| Deep Charcoal | `#181818` | Silver       | `#9A9A9A` |
| Graphite      | `#1E1E1E` | Aluminium    | `#BDBDBD` |
| Charcoal      | `#282828` | Platinum     | `#CBCBCB` |
| Iron          | `#2C2C2C` | Mist         | `#DCDCDC` |
| Gunmetal      | `#3D3D3D` | Cloud        | `#E3E3E3` |
| Steel         | `#707070` | Fog          | `#E9E9E9` |
| Slate         | `#626262` | Linen Grey   | `#EDEDED` |
| Soft White    | `#E6E6E6` | Off-White    | `#F5F5F5` |
| Ash           | `#454545` | Paper        | `#FAFAFA` |
| Ink           | `#1E1E1E` | Ink Soft     | `#262626` |

All values are pure neutrals (equal R, G and B); no tint is added.

### Theme CSS Variables (`:root` & `html.light`)

| Token                | Dark Theme (`:root`, Default) | Light Theme (`html.light`)  | Usage                                                                                                                         |
| :------------------- | :---------------------------- | :-------------------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| `--bg`               | `#121212`                     | `#F5F5F5`                   | Primary page canvas                                                                                                           |
| `--bg2`              | `#181818`                     | `#EDEDED`                   | Subtle secondary surface, tags, announcement strip                                                                            |
| `--card`             | `#1E1E1E`                     | `#FAFAFA`                   | Card & modal surface                                                                                                          |
| `--card-hover`       | `#282828`                     | `#E9E9E9`                   | Card / row hover surface                                                                                                      |
| `--elev`             | `#2C2C2C`                     | `#E3E3E3`                   | Elevated badges, avatar placeholders, skeletons                                                                               |
| `--text`             | `#E6E6E6`                     | `#1E1E1E`                   | Primary headings, active states, focus ring                                                                                   |
| `--text2`            | `#BDBDBD`                     | `#454545`                   | Body copy, descriptions                                                                                                       |
| `--text3`            | `#9A9A9A`                     | `#626262`                   | Muted metadata, captions                                                                                                      |
| `--div`              | `#2C2C2C`                     | `#DCDCDC`                   | Thin `1px` section dividers & row borders                                                                                     |
| `--line`             | `#3D3D3D`                     | `#CBCBCB`                   | Decorative card borders (soft)                                                                                                |
| `--line-strong`      | `#707070`                     | `#8A8A8A`                   | Borders of **interactive controls** (inputs, selects, secondary and icon buttons, toggles); at least `3:1` against the canvas |
| `--accent`           | `#E6E6E6`                     | `#1E1E1E`                   | High-contrast monochrome emphasis                                                                                             |
| `--accent-contrast`  | `#121212`                     | `#F5F5F5`                   | Text on monochrome accent surface                                                                                             |
| `--btn-primary-bg`   | `#E6E6E6`                     | `#262626`                   | Solid primary CTA background                                                                                                  |
| `--btn-primary-text` | `#121212`                     | `#F5F5F5`                   | Solid primary CTA text                                                                                                        |
| `--nav-bg`           | `rgba(18, 18, 18, 0.92)`      | `rgba(245, 245, 245, 0.94)` | Sticky frosted navbar (`backdrop-filter: blur(12px)`)                                                                         |

Use the theme roles consistently across the site. Keep surfaces flat; use a subtle border or divider to establish hierarchy rather than a shadow. In the light theme, cards (`#FAFAFA`) sit slightly lighter than the canvas (`#F5F5F5`) and are separated by the soft `--line` border; in the dark theme, cards are slightly lighter than the canvas.

### Contrast reference (WCAG 2.1 AA)

Worst-case ratios across the surfaces above (`--bg`, `--bg2`, `--card`, `--card-hover`, `--elev`):

| Pair                                       | Dark              | Light             | Requirement         |
| :----------------------------------------- | :---------------- | :---------------- | :------------------ |
| `--text` on surfaces                       | `>= 11.2:1`       | `>= 13.0:1`       | `4.5:1`             |
| `--text2` on surfaces                      | `>= 7.4:1`        | `>= 7.4:1`        | `4.5:1`             |
| `--text3` on surfaces                      | `>= 4.9:1`        | `>= 4.7:1`        | `4.5:1`             |
| `--btn-primary-text` on `--btn-primary-bg` | `15.0:1`          | `13.9:1`          | `4.5:1`             |
| `--line-strong` on `--bg` / `--card`       | `3.8:1` / `3.4:1` | `3.2:1` / `3.3:1` | `3:1` (non-text UI) |

`--line` and `--div` are intentionally low-contrast decoration (about `1.3:1` to `1.7:1`) and must never be the only thing that identifies an interactive control; use `--line-strong` for those.

### Token Reconciliation Notes

- **Softened palette vs. earlier canonical palette:** the earlier tokens used near-pure extremes (`--bg: #050505` / `#FFFFFF`, `--text: #FFFFFF` / `#050505`, primary button `#FFFFFF` / `#050505`). They are replaced by the soft values above. `--line-strong` is new.
- **Prototype:** `reference/core_vcet_platform_prototype.html` uses slightly different neutral steps (`--card: #141414` / `#F2F3F5`, `--card-hover: #1A1A1A` / `#E9EAEF`, `--div: #222222` / `#E2E4E8`, `--line: #333333` / `#D0D3D9`, `--text: #FFFFFF` / `#0A0A0A`, `--text3: #888888`). Prefer the tokens in the table above when implementing Next.js components, and update the prototype's `:root` / `html.light` blocks to match so visual comparisons stay valid.
- **Exception, QR codes:** QR passes (registration) stay pure black on pure white in both themes so they scan reliably. This is the only place `#000000` / `#FFFFFF` are allowed.
- `src/app/globals.css` defines the theme variables. `tailwind.config.ts` maps them to utilities such as `bg-bg`, `text-fg`, and `border-div`.

### Expressing Status Without Color

Status, urgency, and selection states are communicated strictly through **font weight**, **filled vs. outlined monochrome pills**, **borders**, **opacity**, and **icons**:

- **Open / Active / Selected:** Filled high-contrast pill (`bg-[var(--text)] text-[var(--bg)] border-[var(--text)]`).
- **Closed / Completed / Draft / Inactive:** Outlined muted pill (`bg-[var(--bg2)] text-[var(--text3)] border-[var(--line)]`), with disabled CTAs at `opacity-40 cursor-not-allowed`.

---

## 2. Typography and wordmark

The site uses **Futura** for all three Tailwind font families. Use size, weight, spacing, and contrast to distinguish roles.

| Role | Implementation | Usage |
| --- | --- | --- |
| Body | `body` and `font-sans` | The body defaults to 15px with a line height of 1.6. Navigation, controls, prose, and outlined descriptors inherit the family. |
| Metadata | `font-mono` | Dates, counts, and labels use the same proportional Futura face. Allow for variable character widths. |
| Display | `font-display` | Use for the CoRE wordmark, uppercase section keywords, and selected prominent headings, names, and podium ranks. |

**Font availability.** The app relies on locally installed Futura. It supplies no webfont or explicit fallback family, so browsers may display a different typeface. Check wrapping on devices without Futura.

[Global CSS](../src/app/globals.css) sets the body and display styles. The display class requests `text-rendering: optimizeSpeed`, disables standard ligatures, and sets `-webkit-font-smoothing: none`. [Tailwind configuration](../tailwind.config.ts) defines the three family utilities.

### Wordmark and tagline

Keep the capitalization **CoRE** at every size. The [wordmark](../src/components/brand/Wordmark.tsx) appears on its own without a VCET suffix.

- In the sticky navbar, center **Learn Apply Enjoy** in a single 12px line below the 24px wordmark. Both lines form one home link. The tagline is static across pages.
- In the homepage hero, use the wordmark at 36px by default, 48px from `sm`, and 72px from `lg`. Keep the tagline in the navbar.

---

## 3. Layout Grammar & Component Patterns

### 3.1 Oversized Two-Line Section Header Pattern

The shared `SectionHeader` appears on public pages and major homepage sections.

- **Line 1:** Single uppercase keyword in `.font-display` (`text-3xl sm:text-5xl lg:text-6xl`, solid `var(--text)`).
- **Line 2:** Secondary descriptor in Futura with `.text-outline` (`-webkit-text-stroke: 1.5px var(--text); color: transparent;`).
- A full-width 1px divider sits below the header. Optional descriptions and actions sit below the title on small screens and align right from `md`.

### 3.2 Varied-Density Section Layouts

Avoid repeating identical card grids across sections:

- The **homepage hero** stacks on small screens. From `lg`, each side spans six of twelve columns. The left side shows **CoRE**, “A place for collaboration and growth”, and the **Join CoRE** and **Explore projects** links. Three benefits appear below the links. The community panel occupies the right side.
- **Who We Are** spans the page on the secondary background. At `md` and above, the heading and introduction sit side by side. On smaller screens the heading comes first.
- **Our Offerings** uses an introductory paragraph followed by four icon-led items. The grid has one column by default, two from `sm` and four from `lg`.
- Use the existing theme colors, full-width bands and dividers to separate sections. On large screens allow 6-8rem of vertical padding per side, with less on smaller screens.
- **Projects:** `1` large `12-column` Featured System hero card (`16:9` cover slot, lead avatar slot, max `4` tech chips + `+N` overflow, Live/Repo/Specs CTAs) followed by **compact horizontal list rows** for remaining systems.
- **Events:**
  - _Home:_ Vertical **timeline rows** with `font-mono` date column (`MAR` / `14`), wrapping title (never truncated), type tag (`Workshop` / `Hackathon` / `Talk`), audience tag (`VCET Only` / `Open to all`), status pill (`OPEN` / `CLOSED` / `COMPLETED`), seat count (`[registered / capacity seats]`), and disabled `"Registration Closed"` button when closed.
  - _Events Page:_ `16:9` poster-first cards with full wrapping titles, venue/team/seat metadata, and schedule/rules modal trigger.
- **People:**
  - _Scroller:_ Horizontal `scroll-snap` (`snap-x mandatory`) `4:5` portrait cards (`[Photo here: 4:5 portrait]`), keyboard operable (`tabindex="0"`), with visible `44px` Previous/Next buttons and a `"1 / N"` position indicator (zero overlapping coverflow).
  - _Directory:_ Dense single-column divided rows (`border-b border-[var(--div)]`) showing initials/avatar, wrapping full name and role, batch, department, an outlined `Alumni` pill where relevant, up to `3` skill chips, GitHub handle, and contribution count. The lead spotlight uses members who lead published projects.

---

## 4. View-by-View & Modal Inventory (Mapped to Live APIs)

| Route / Modal                  | UI Features & Controls                                                                                                                          | Live Backend Endpoint(s)                                                                                                                                                                         |
| :----------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`#home`**                    | Hero, announcements, Who We Are, Our Offerings, featured project + compact rows, upcoming events timeline, leads scroller              | `GET /api/announcements`, `GET /api/projects`, `GET /api/events`, `GET /api/members`, `GET /api/settings`                                                                                        |
| **`#projects`**                | Domain filter tabs, search input, featured hero, compact project rows, and a project modal with cover, status, stack, team, demo, repository, and optional specs links | `GET /api/projects`, `GET /api/projects/[slug]`                                                                                                                                                  |
| **`#events`**                  | Series filter tabs, `16:9` poster cards, seat counts, open/closed registration state                                                            | `GET /api/events`, `GET /api/events/[slug]`, `POST /api/events/[slug]/register`, `GET /api/me/registrations`                                                                                     |
| **`#people`**                  | `4:5` portrait `scroll-snap` lead scroller + filtered, cursor-paginated member and alumni directory                                            | `GET /api/people`, `GET /api/people/[id]`                                                                                                                                                         |
| **`#leaderboard`** _(Concept)_ | Opt-in privacy notice, category & semester filters, monochrome Top-3 podium, semantic `<table>`                                                 | _(Concept preview — future v1.1 contribution aggregator)_                                                                                                                                        |
| **`#achievements`**            | Verified award cards with `16:9` certificate slot, issuer/year, team attribution                                                                | `GET /api/achievements`                                                                                                                                                                          |
| **`#gallery`**                 | `16:9` full-color album/photo grid                                                                                                              | `GET /api/gallery`                                                                                                                                                                               |
| **`/about`** | Redirects to `/#who-we-are` on Home. | No data fetch |
| **`#join`**                    | Recruitment status gate (`joinOpen`), thumb-friendly builder application form                                                                   | `GET /api/settings`, `POST /api/join` (or `/api/membership/apply`), `GET /api/join`                                                                                                              |
| **`#contact`** _(Footer only)_  | Contact page linked from the Footer, not the primary navigation. Plain Futura `CONTACT` heading (never display font); desktop two-column layout with email, `VCET, Puttur`, and social links on the left and the form on the right; mobile stacks the form first. Form fields: Name, Email, Subject, Message, with a `n / 2000` message counter, inline validation, loading submit button, success toast and panel, and a visually hidden honeypot. | `POST /api/contact` (`ContactInput`; `200` success, `400` field errors, `429` rate limit, `5xx` failure) |
| **`#admin`**                   | 4-tab Admin Control Panel: Applications Queue, CoRExchange Logger, Events & Capacity Manager, Site Settings (`joinOpen`) & Audit Log            | `GET/PATCH /api/admin/applications*`, `POST/PATCH /api/admin/events*`, `PATCH /api/admin/settings`, `GET /api/admin/audit-logs`, `GET/PATCH /api/admin/members*`, `POST /api/admin/media/upload` |
| **Modals**                     | `Project` (cover, specs/stack, lead and contributors, optional demo/repository/specs links), `Event` (schedule/rules), `Registration` (form + QR pass), `Member` (bio/skills/projects/GitHub), `Gallery` (lightbox) | Backed by single-item `GET` and `POST /api/events/[slug]/register`                                                                                                                               |

---

## 5. Motion, Theme Toggle & Accessibility Contract (WCAG 2.1 AA)

1. **Theme Persistence & Zero Flash:**
   - An early inline `<script>` in `<head>` reads `localStorage.getItem('core_theme')` and sets `.dark` (default) or `.light` on `<html>` before first paint.
   - `toggleTheme()` updates `html` classes, persists to `localStorage`, and syncs `aria-pressed` across all `.theme-toggle-btn` buttons.
2. **Homepage scrolling**
   - Let sections grow with their content. Keep vertical scrolling continuous without scroll snapping or viewport-height minimums. The Who We Are anchor clears the sticky header.
3. **Reduced Motion (`prefers-reduced-motion: reduce`):**
   - Disable smooth scrolling and minimize CSS animations and transitions.
4. **Keyboard, Focus & Touch Targets:**
   - **Minimum Tap Target:** `44px × 44px` (`min-h-[44px] min-w-[44px]`) for all buttons, nav controls, and mobile form inputs.
   - **Focus Ring:** High-contrast `:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }` (the soft `--text` still gives more than `11:1` against every surface).
   - **Modal Focus Trap (`trapFocus`):** Opening any modal saves `document.activeElement`, moves focus inside `#modal-box`, cycles `Tab` / `Shift+Tab` within focusable modal children, locks body scroll, closes on `Escape` or backdrop click, and restores focus to the triggering element on close.
   - **Contrast & Text Floor:** Minimum `4.5:1` contrast for text and `3:1` for control borders in both Dark and Light themes (see the contrast reference in §1); `14px+` body prose (`12px` minimum for small tags/metadata).
