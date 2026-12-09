---
name: Bienestar U
description: Inscripciones a talleres de Bienestar Universitario, presentadas como una tienda de producto.
colors:
  accent: "#0a6b4c"
  accent-strong: "#08573e"
  accent-soft: "#e3f1eb"
  accent-on-dark: "#4fd1a1"
  bg: "#fbfbfd"
  surface: "#f5f5f7"
  surface-2: "#ebebef"
  paper: "#ffffff"
  ink: "#1d1d1f"
  ink-2: "#424245"
  muted: "#6e6e73"
  muted-on-dark: "#a1a1a6"
  hairline: "#d2d2d7"
  danger: "#b3261e"
typography:
  display:
    fontFamily: "'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(3rem, 9vw, 5.25rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: "-0.035em"
  title:
    fontFamily: "'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  lede:
    fontFamily: "'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(1.25rem, 2.4vw, 1.6rem)"
    fontWeight: 450
    lineHeight: 1.33
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: "-0.011em"
  body-small:
    fontFamily: "'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.47
  label:
    fontFamily: "'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  day: "7px"
  field: "12px"
  list-item: "18px"
  tile: "22px"
  pill: "980px"
spacing:
  gutter: "22px"
  tile-gap: "20px"
  section-top: "112px"
  section-top-mobile: "80px"
  title-gap: "36px"
  container: "1080px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-strong}"
  button-small:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "34px"
  button-outlined:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "44px"
  chip-filter:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  chip-filter-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
  tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "40px 36px 34px"
  tile-hover:
    backgroundColor: "{colors.paper}"
  tile-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.tile}"
    padding: "36px 32px"
  panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "32px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  nav-link-active:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
  week-day-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    rounded: "{rounded.day}"
    size: "24px"
---

# Design System: Bienestar U

## Overview

**Creative North Star: "La vitrina del taller"**

Each workshop is presented the way a product store presents a product: a large, tightly tracked headline, a short line of context, one green action, and a lot of quiet space around it. The page is a single, calm, near-white column. Grey blocks hold content, a single dark block marks the moment of choice, and everything you can act on is green. The look is formal and finished, never a grey admin panel with tables showing from the first pixel.

Density is low at the top and rises only where the task needs it. The hero and catalogue breathe; the form and the live list of registrations get tighter, with white panels ringed by a hairline. Motion is part of the finish: headlines arrive blurred and settle, tiles rise in a short stagger, and the days of the week light up one after another. Under reduced motion all of it collapses to instant.

The reference is the structure and finish of Apple's site, without its brand: no Apple marks, and no official university marks. The product is labelled as an unofficial academic project in the footer at all times.

**Key Characteristics:**
- Near-white canvas (#fbfbfd) with flat grey tiles (#f5f5f7); one dark tile per page.
- One accent, forest green, used for every action and every "on" state.
- Hanken Grotesk at every level, with negative tracking that tightens as size grows.
- Pill buttons, "›" text links, 22px tile corners.
- Depth appears on hover and selection, never at rest.
- The week drawn as seven day cells is the recurring signature.

## Colors

A cool near-white field, graphite ink, and a single forest green that carries every action.

### Primary
- **Forest Green** (accent): primary buttons, filled chips, "›" links, active day cells, focus rings, the text caret and the "En vivo" indicator. If it is green, you can act on it or it is switched on.
- **Deep Forest** (accent-strong): hover on primary buttons and text inside green-tinted notices.
- **Mint Wash** (accent-soft): the background of the editing notice, the row being edited, and icon-button hover.
- **Bright Mint** (accent-on-dark): the green used on the dark tile and on the dark snackbar (active day cells, the "Deshacer" action), where Forest Green would lose contrast.

### Neutral
- **Cool Paper** (bg): the page and the header bar (94% opacity).
- **Tile Grey** (surface): catalogue tiles, empty states, table headers, the footer, read-only fields.
- **Pressed Grey** (surface-2): the active nav link.
- **White** (paper): form panel, table, inputs, and a tile on hover or selection.
- **Graphite** (ink): text, and the background of the dark summary tile.
- **Soft Graphite** (ink-2): lede, instructor and schedule lines, nav links, table dates.
- **Quiet Grey** (muted): counts, helper text, table headers, the second half of section titles.
- **Muted on Dark** (muted-on-dark): body text on the dark tile.
- **Hairline** (hairline): 1px rings around white panels, dividers, input borders, outlines of inactive day cells.
- **Alert Red** (danger): delete hover and error states only.

### Named Rules
**The Green Means Go Rule.** The accent is reserved for things you can act on and things that are on. Never use it for decoration, headings or illustration.

**The One Dark Tile Rule.** Graphite as a background appears once per page: the summary of the selected workshop. That contrast marks the moment of decision. A second dark block takes that away.

## Typography

**Display Font:** Hanken Grotesk (variable 100–900, self-hosted; fallback -apple-system, Segoe UI, Roboto, sans-serif)
**Body Font:** Hanken Grotesk
**Label/Mono Font:** ui-monospace, used only for inline code in empty states

**Character:** A single grotesque at every level. Hierarchy comes from size, weight and tracking, never from a second family. Display sizes are tightly tracked and slightly heavy, so headlines feel set rather than typed.

### Hierarchy
- **Display** (650, clamp 3–5.25rem, 1.02, -0.04em): the hero headline only, centred, `text-wrap: balance`.
- **Headline** (600, clamp 2.5–3.5rem, 1.07, -0.035em): section titles in two tones. The first sentence is in ink and the continuation is in muted ("Talleres. Encuentra el que va contigo.").
- **Title** (600, 34px, 1.1, -0.03 to -0.035em): workshop names on tiles (28px on mobile), the dark-tile title, the detail sheet and the confirmation. Mobile menu links use 28px.
- **Lede** (450, clamp 1.25–1.6rem, 1.33, -0.02em): the hero subline, max 34ch.
- **Body** (400, 17px, 1.47, -0.011em): default text and button labels.
- **Body small** (15px): schedule lines, table cells, detail rows.
- **Label** (500, 13–14px): table headers, helper notes, counts and chips (14px). Sentence case, never uppercase.

### Named Rules
**The Tighter-As-Larger Rule.** Tracking goes from -0.011em in body text to -0.04em at display size. Never use positive tracking or uppercase labels.

**The Two-Tone Headline Rule.** Section titles state the noun in ink and the benefit in muted grey within one heading. This replaces any kicker or eyebrow above the title.

**The Tabular Count Rule.** Counts, phone numbers and dates use `font-variant-numeric: tabular-nums`.

## Layout

A single centred column, 1080px wide with 22px gutters; the hero narrows to 980px. Sections are anchors (`#talleres`, `#inscripcion`, `#inscripciones`) under a sticky 52px header, with `scroll-padding-top: 64px`. Section spacing is 112px from the top (80px at 600px and below), and section titles sit 36px above their content (28px on mobile).

The catalogue is an auto-fill grid of tiles, at least 440px each, with a 20px gap. That gives two columns on desktop and one column below 600px (14px gap). The registration area splits 5fr/7fr: a sticky dark summary on the left and the form on the right. It stacks below 860px. Registrations are a table on desktop and a list of rounded items on mobile. The header links collapse into a full-width menu panel below 760px. Tool rows (search, selects, chips) wrap with flex and 12px gaps.

## Elevation & Depth

Flat at rest. Depth is tonal: grey tiles on a near-white page, and white panels separated by a 1px hairline ring (`box-shadow: 0 0 0 1px`) instead of a border. The one shadow, a soft lift, appears only when the user acts: a tile on hover, or the selected tile.

### Shadow Vocabulary
- **Lift** (`0 2px 6px rgba(29,29,31,0.04), 0 14px 32px -12px rgba(29,29,31,0.18)`): tile hover (with a -4px translate) and the selected tile.
- **Hairline ring** (`0 0 0 1px #d2d2d7`): resting edge of white panels, the table and skeleton items.
- **Selection ring** (`0 0 0 2px` accent + Lift): the tile the form is currently using.

### Named Rules
**The Lift On Intent Rule.** Shadows answer a hover or a selection. Nothing casts a shadow at rest.

## Shapes

Soft, consistent curvature stepped by object size: day cells 7px (12px when large), fields and notices 12px, mobile list items 18px, tiles, panels, dialogs and the table 22px, and pills (980px) for buttons, chips and nav links. On mobile the detail view becomes a bottom sheet with 22px top corners. Icons are custom line SVGs with a 1.75px stroke, rounded caps and joins, at 20px. The brand mark is a 24px green rounded square with a stroked "U", used only in the header.

## Components

### Buttons
Calm, pill-shaped and decisive.
- **Shape:** full pill (980px), 44px min height (34px small), 22px inline padding (16px small), 17px label (15px small), weight 500, no uppercase, no elevation.
- **Primary:** Forest Green with a white label; hover goes to Deep Forest.
- **Press:** scales to 0.97 over 160ms on the expo-out curve.
- **Outlined:** hairline border, green label. Used for the selected tile's button ("already chosen") and for secondary actions such as clearing filters.
- **Arrow link:** the companion to every primary button. Green text with a trailing "›" that slides 3px on hover, underlined on hover. One primary button and one arrow link per action group.

### Chips
- **Style:** pills, 14px weight 500. Unselected chips are outlined; the selected one is filled in Forest Green.
- **State:** single-select filter groups (time of day, weekday) separated by a wider 24px gap.

### Cards / Containers
- **Tile:** Tile Grey, 22px corners, 40/36/34px padding (26/22/22px on mobile). It holds the week strip, the title, an "instructor" line, the schedule with a clock icon, the count, and actions pinned to the bottom. On hover it turns white, lifts 4px and gains the Lift shadow. Tiles enter with an 18px rise and a 70ms stagger, capped at 8.
- **Dark summary tile:** Graphite with Muted on Dark text and a large week strip in Bright Mint. Its content re-enters with a blur-to-sharp settle when the selection changes.
- **Panel:** white, 22px corners, 32px padding, hairline ring. Used for the form and the table.
- **Empty state:** Tile Grey, 22px corners, centred, 24px title, muted body (max 52ch), then actions.

### Inputs / Fields
- **Style:** MUI outlined, white fill, 12px corners, hairline border that darkens to #86868b on hover. Read-only fields use Tile Grey.
- **Focus:** green outline (MUI primary). The global `:focus-visible` is a 2px green outline with a 3px offset.
- **Error:** Alert Red. Helper text at 13px muted.

### Navigation
- **Header:** sticky 52px bar on Cool Paper at 94% opacity. A hairline appears only after scrolling. Brand on the left, centred pill links (14px, Soft Graphite; hover Tile Grey, active Pressed Grey), and a small primary button on the right.
- **Mobile:** links collapse behind a two-line menu icon. The panel opens with links at 28px/600 that drop in with a 45ms stagger and blur.
- **Footer:** Tile Grey band, 12px muted text, the permanent unofficial-project notice (max 72ch) above a hairline, then the link row.

### Week Strip (signature)
Seven day cells (L M X J V S D) drawn on every tile from the workshop's `Horario`. Inactive days are a hairline outline. Active days are filled Forest Green with white text and light up in sequence (520ms, 40ms stagger). The large variant (52px tall, 12px corners, three-letter names) sits in the dark summary tile.

### Live Registrations
A white table panel with Tile Grey headers in 13px muted text, 16/20px cells and a soft hover row. A new row flashes a mint background that fades over 2.4s. The row being edited holds Mint Wash. Row actions are icon buttons: green on Mint Wash on hover, and Alert Red on #fbeceb for delete. A green dot with "En vivo" marks the realtime state.

## Do's and Don'ts

### Do:
- **Do** pair every primary pill button with a green "›" arrow link for the secondary path.
- **Do** write section titles as two tones, a noun in ink and a benefit in muted, at headline size.
- **Do** keep tiles flat in Tile Grey (#f5f5f7) and give them white plus the Lift shadow only on hover or selection.
- **Do** use the expo-out curve `cubic-bezier(0.16, 1, 0.3, 1)` for entrances and state changes, and let headlines settle from a blur.
- **Do** honour `prefers-reduced-motion` by collapsing every animation and transition to instant.
- **Do** show only data from Firestore and the current date. Use skeletons while loading.

### Don't:
- **Don't** introduce a second accent colour or a second typeface.
- **Don't** put kickers or eyebrow labels above titles. The two-tone headline does that job.
- **Don't** use gradient text, glass cards, or the big-number-with-label metric template.
- **Don't** use official university or Apple marks. Names appear as text only.
- **Don't** add a second dark tile, or shadows on resting surfaces.
- **Don't** use uppercase or positively tracked labels.
