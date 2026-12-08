---
name: Madhav Trivedi · Theerth KR · Chandraveer Singh Solanki
description: Color-Block Monolith portfolio system pairing saturated per-founder pigment bands with a quiet hairline-ruled white sheet.
colors:
  cobalt-pigment: "#1b4fd8"
  cobalt-deep: "#12379c"
  emerald-pigment: "#046c4e"
  emerald-deep: "#034d38"
  crimson-pigment: "#b0174b"
  crimson-deep: "#7f0f36"
  paper: "#ffffff"
  ink: "#111318"
  ink-body: "#3c424f"
  ink-muted: "#5c6373"
  rule: "#e2e5ec"
  rule-strong: "#c8cedb"
  pigment-soft: "rgba(255, 255, 255, 0.93)"
  pigment-faint: "rgba(255, 255, 255, 0.85)"
  pigment-rule: "rgba(255, 255, 255, 0.28)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(36px, 5vw, 58px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(24px, 2.8vw, 30px)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Source Sans 3, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Source Sans 3, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "14.5px"
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  sm: "3px"
  md: "6px"
  full: "50%"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "36px"
  xl: "52px"
  2xl: "64px"
components:
  monolith-band:
    backgroundColor: "{colors.cobalt-pigment}"
    textColor: "{colors.paper}"
    padding: "28px 0 48px"
  founder-tab:
    backgroundColor: "transparent"
    textColor: "{colors.pigment-faint}"
    padding: "6px 0 10px"
  founder-tab-active:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    padding: "6px 0 10px"
  portrait-frame:
    backgroundColor: "{colors.cobalt-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    width: "164px"
    height: "184px"
  project-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "22px 0"
  experience-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "20px 0"
  inline-action-link:
    backgroundColor: "transparent"
    textColor: "{colors.cobalt-pigment}"
    typography: "{typography.label}"
---

# Design System: Madhav Trivedi · Theerth KR · Chandraveer Singh Solanki

## Overview

**Creative North Star: "The Color-Block Monolith"**

This visual system pairs one full-width, high-saturation pigment band with a quiet, hairline-ruled pure white sheet below. The top monolith owns identity and primary navigation—switching cleanly among three saturated, moderate-luminance founder pigments (Cobalt, Emerald, and Berry-Crimson) without ever washing into pastel or straining into neon. Below the fold line, the document drops all color fills and lets crisp `1px` neutral rules and disciplined negative space carry dense executive information with zero visual noise.

Built for corporate investors and pitch evaluators scanning three founders in under a minute, the system refuses decorative containers, card grids, metric boxes, pill clouds, and drop shadows. Structure is communicated strictly through spatial alignment, typographic contrast between expressive display headings and clean humanist body copy, and a single active founder pigment that links the top monolith to subtle domain, period, and link accents on the white sheet.

**Key Characteristics:**
- Full-width saturated pigment monolith (`280ms` exponential ease-out theme switch) paired with a pure white paper sheet (`#ffffff`).
- Three distinct, high-saturation, balanced-luminance founder pigments—Cobalt, Emerald, and Berry-Crimson—with no pastel tints or neon glows.
- Flat, zero-shadow architecture using `1px` hairline rules (`#e2e5ec`) and modular multi-column rows instead of cards or pills.
- High-contrast type pairing of `Bricolage Grotesque` display headings and `Source Sans 3` body copy with `tabular-nums` on years and date ranges.

## Colors

Three saturated, moderate-luminance founder pigments share one strict neutral sheet, ensuring every founder switch feels unmistakable while preserving effortless readability on both colored and white surfaces.

### Primary
- **Cobalt Pigment** (`#1b4fd8`): Default monolith band background for Madhav Trivedi, plus active project domain labels, work experience date ranges, inline `View` links, text selection highlight, and focus rings on the white sheet.
- **Cobalt Deep** (`#12379c`): Portrait frame fallback surface inside the Cobalt monolith when an avatar image is loading or unavailable.

### Secondary
- **Emerald Pigment** (`#046c4e`): Monolith band background and sheet accent color when Theerth KR is active, plus Theerth's swatch indicator dot in the founder navigation rail.
- **Emerald Deep** (`#034d38`): Portrait frame fallback surface inside the Emerald monolith.

### Tertiary
- **Berry-Crimson Pigment** (`#b0174b`): Monolith band background and sheet accent color when Chandraveer Singh Solanki is active, plus Chandraveer's swatch indicator dot in the founder navigation rail.
- **Berry-Crimson Deep** (`#7f0f36`): Portrait frame fallback surface inside the Berry-Crimson monolith.

### Neutral
- **Pure White Paper** (`#ffffff`): Primary canvas for the projects and work experience sheet, and full-contrast foreground ink (`--pigment-ink`) on top of all three saturated monolith bands.
- **Deep Charcoal Ink** (`#111318`): Section headings, project titles, experience role titles, and resting footer links on the white sheet.
- **Slate Body Ink** (`#3c424f`): Project and work experience summary paragraphs on the white sheet.
- **Muted Graphite** (`#5c6373`): Project years, company names, and footer founder names.
- **Hairline Rule** (`#e2e5ec`): `1px` horizontal borders separating project rows, experience rows, list bottoms, and the site footer.
- **Strong Neutral Rule** (`#c8cedb`): Scrollbar thumb tint paired against the pure white sheet (`scrollbar-color: #c8cedb #ffffff`).
- **Pigment Soft White** (`rgba(255, 255, 255, 0.93)`): Founder biography copy inside the saturated monolith band.
- **Pigment Faint White** (`rgba(255, 255, 255, 0.85)`): Inactive founder tab labels inside the monolith navigation rail.
- **Pigment Hairline** (`rgba(255, 255, 255, 0.28)`): Translucent horizontal rail rule below the founder tabs, portrait frame border, and resting underline on the founder's external profile link.

### Named Rules
**The One-Pigment-At-A-Time Rule.** Only the active founder's pigment appears across the monolith background and sheet text accents (`--pigment`). The other two pigments appear solely inside their `9px` navigation swatch dots so the page never becomes a multi-color patchwork.

**The Controlled-Luminance Rule.** Every founder pigment must maintain crisp white-ink legibility inside the monolith and clear contrast on pure white paper for `14px–14.5px` semibold labels. Never dilute pigments into pastel fills or push them into neon luminance.

## Typography

**Display Font:** `Bricolage Grotesque` (fallback `sans-serif`), weights `600`, `700`, `800`
**Body Font:** `Source Sans 3` (fallback `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`), weights `400`, `500`, `600`

**Character:** Expressive, slightly condensed geometric-grotesque display headings (`Bricolage Grotesque`) give the founder names and section titles unmistakable authority, while neutral humanist `Source Sans 3` keeps multi-line corporate summaries calm, crisp, and fast to scan.

### Hierarchy
- **Display** (`800`, `clamp(36px, 5vw, 58px)`, `1.02` line-height, `-0.03em` tracking, `text-wrap: balance`): Active founder's full name inside the monolith band.
- **Headline** (`800`, `clamp(24px, 2.8vw, 30px)`, `1.2` line-height, `-0.025em` tracking): Major white-sheet section headings (`Projects`, `Work Experience`).
- **Title** (`700`, `20px` projects / `18px` experience roles, `1.25` line-height, `-0.015em` tracking on project titles): Individual row headings for projects and corporate roles.
- **Body** (`400`, `17px` base & founder bio / `16.5px` project summary / `16px` experience summary, `1.55` line-height, `60ch–64ch` max measure): Executive bio and plain-language project/role summaries.
- **Label** (`600`, `14.5px` metadata & links / `14px` project domains, `tabular-nums` on years and date ranges): Founder external links, project domain tags, years, experience date periods, `View` links, and footer links. Navigation tabs step to `17px` `Bricolage Grotesque` (`600` inactive, `800` active, `15.5px` on mobile).

### Named Rules
**The Tabular-Numerals Rule.** Every year (`2026`) and experience date range (`2025 – Present`) uses `font-variant-numeric: tabular-nums` so vertical columns of dates align cleanly down the hairline sheet.

**The Short-Measure Rule.** Narrative paragraphs on both the monolith (`max-width: 64ch`) and the white sheet (`max-width: 60ch`) are strictly capped to preserve rapid horizontal scanning.

## Layout

All content shares a single centered container (`width: min(1080px, 100% - 48px)` on desktop, narrowing outer gutters to `16px` per side via `100% - 32px` at `<=560px`). The page is divided into two clear vertical zones:

1. **Monolith Band (`header`)**: Full-bleed background with `28px 0 48px` desktop padding (`20px 0 36px` at `<=560px`). Holds the horizontal founder navigation rail (`margin-bottom: 40px`, `padding-bottom: 18px`) above a two-column founder intro grid (`164px 1fr`, `36px` gap).
2. **Hairline Sheet (`main`)**: Pure white canvas with `52px 0 72px` desktop padding (`36px 0 56px` at `<=560px`) and `64px` spacing between sections (`48px` at `<=560px`).
   - **Project Rows**: 3-column modular grid (`minmax(220px, 310px) 1fr auto`, `12px 32px` gap, `align-items: baseline`, `22px 0` padding).
   - **Experience Rows**: 3-column modular grid (`160px minmax(200px, 280px) 1fr`, `10px 32px` gap, `align-items: baseline`, `20px 0` padding).
3. **Site Footer**: Single horizontal flex row (`padding: 26px 0 36px`, `border-top: 1px solid #e2e5ec`) pairing the three founders' names and a quiet `13.5px` muted disclosure note (`4px` vertical gap) on the left with direct profile links on the right.

**Responsive Breakpoints:**
- **`<=860px` (Tablet)**: Portrait shrinks to `120px × 136px` (`24px` intro gap). Both project rows and experience rows collapse cleanly to a single column (`1fr`, `8px` and `6px` gaps) with project metadata (`year` and `View` link) aligned `space-between`.
- **`<=560px` (Mobile)**: Founder intro stacks vertically (`1fr`, `20px` gap) with a `108px × 120px` portrait. Nav rail wraps with `8px 20px` gap; whenever tabs wrap onto multiple lines (`.is-wrapped`), the sliding rail indicator fades out and falls back to a `2.5px` white bottom bar flush with the active tab baseline.

## Elevation & Depth

This system is **strictly flat—zero box shadows, zero blur backdrops, and zero floating cards**. Depth and hierarchy come exclusively from the high-contrast material boundary between the full-bleed saturated monolith band and the pure white sheet below, reinforced by `1px` hairline dividers (`#e2e5ec` on paper, `rgba(255, 255, 255, 0.28)` on pigment) and crisp typographic scale.

Motion is restrained and mechanical: switching founders transitions the monolith background, sheet pigment accents, and persistent sliding tab indicator (`transform` and `width`) over `280ms` (`cubic-bezier(0.16, 1, 0.3, 1)`), paired with a subtle `260ms` vertical content reveal (`opacity: 0.35 -> 1`, `translateY(6px -> 0)`). All transitions and animations collapse to `0.01ms` under `prefers-reduced-motion: reduce`.

### Named Rules
**The Zero-Shadow Rule.** Never apply `box-shadow` or elevation overlays to portraits, rows, or controls. Separation is achieved by color-block contrast or `1px` hairlines alone.

## Shapes

The form language is architectural and rectilinear—sharp horizontal bands and full-bleed hairline rows with minimal softening only where human imagery or circular swatches require it:

- **Monolith & Sheet Rows (`0px` radius)**: Edge-to-edge bands, horizontal dividers, and tab active bars (`3px` solid white indicator) are completely square.
- **Portrait Frame (`6px` radius)**: Gently rounded corners frame the founder portrait (`164px × 184px` desktop) with a `1.5px` translucent white border (`rgba(255, 255, 255, 0.28)`).
- **Focus Outlines (`3px` radius)**: `2px` solid high-contrast focus outlines (`outline-offset: 4px–6px`) use subtle corner rounding so keyboard focus rings read cleanly.
- **Founder Swatch Dots (`50%` circle)**: `9px × 9px` circular pigment swatches inside each founder tab, bordered by `1.5px` `rgba(255, 255, 255, 0.55)` and scaling to `1.1` solid white when selected.

## Components

Every component is pared down to bare typography, `1px` hairlines, and direct state feedback—no filled pill buttons, card chrome, or decorative icons.

### Navigation (Founder Toggle Rail)
Primary horizontal tab bar (`role="tablist"`) anchored at the top of the monolith band over a `1px` translucent white bottom rule (`rgba(255, 255, 255, 0.28)`).
- **Shape:** Borderless text tabs (`padding: 6px 0 10px`) with a `9px` circular swatch dot and a persistent sliding `3px` square white indicator bar (`bottom: -1px`, `280ms` `cubic-bezier(0.16, 1, 0.3, 1)` on `transform` and `width`). When the rail wraps onto multiple lines (`.is-wrapped`), the sliding bar hides and each active tab renders a `2.5px` flush bottom rule (`bottom: 0`).
- **Default / Hover / Active:** Inactive labels sit at `rgba(255, 255, 255, 0.85)` (`600` weight); hover shifts to `#ffffff` (`180ms`); active locks to `#ffffff` (`800` weight) with the swatch dot turning solid white at `scale(1.1)`.
- **Accessibility:** Full `ArrowLeft` / `ArrowRight` keyboard switching, `aria-selected`, `aria-controls`, URL hash syncing (`#madhav`, `#theerth`, `#chandraveer`), and `2px solid #ffffff` focus-visible outline (`outline-offset: 6px`).

### Buttons & Inline Action Links
Text-first interactive links replace heavy filled buttons so nothing competes with the monolith band.
- **Monolith External Link:** `15px` `600` white text with a `1px` translucent underline (`rgba(255, 255, 255, 0.28)`, `text-underline-offset: 5px`) that turns solid white on hover, paired with a `15px` inline SVG diagonal arrow that nudges `translate(2px, -2px)`.
- **Sheet Action Link (`View`):** `14.5px` `600` active pigment text (`--pigment`), no underline at rest, underline on hover (`text-underline-offset: 4px`), paired with the same `15px` SVG arrow nudge.
- **Focus:** `2px solid` outline (`#ffffff` on monolith, `--pigment` on sheet) with `4px` offset and `3px` radius.

### Portrait Frame
- **Dimensions:** `164px × 184px` desktop (`120px × 136px` tablet, `108px × 120px` mobile), `border-radius: 6px`, `object-fit: cover`, `object-position: center top`.
- **Fallback:** Deep pigment background (`--pigment-deep`) displaying centered `46px` `800`-weight `Bricolage Grotesque` initials if the portrait image fails to load.

### Hairline Rows (Projects & Work Experience)
Replaces cards entirely with horizontal `1px`-ruled rows (`border-top: 1px solid #e2e5ec`, list closed with `border-bottom: 1px solid #e2e5ec`).
- **Project Row:** Three-column baseline grid—Title (`20px` `700` `#111318`) + Domain (`14px` `600` `--pigment`) on the left, Summary (`16.5px` `#3c424f`, `max-width: 60ch`) in the center, and Year (`14.5px` `600` `#5c6373`, `tabular-nums`) + `View` link on the right.
- **Experience Row:** Three-column baseline grid—Period (`14.5px` `600` `--pigment`, `tabular-nums`) on the left, Role (`18px` `700` `#111318`) + Company (`14.5px` `#5c6373`) in the middle, and Summary (`16px` `#3c424f`, `max-width: 60ch`) on the right.

## Do's and Don'ts

### Do:
- **Do** keep the page split into one full-width saturated pigment monolith on top and a pure white (`#ffffff`) hairline-ruled sheet below.
- **Do** use `Bricolage Grotesque` for all headings, founder names, and navigation tabs, and `Source Sans 3` with `tabular-nums` for body copy, years, and date ranges.
- **Do** use `1px solid #e2e5ec` horizontal hairlines and multi-column baseline grids to separate projects and experience entries.
- **Do** preserve `prefers-reduced-motion: reduce` support and `2px` high-contrast `:focus-visible` outlines on every interactive element.

### Don't:
- **Don't** wrap projects, work experience, or bios in cards, tinted boxes, pill/badge clouds, or metric stat tiles.
- **Don't** add `box-shadow` elevation, backdrop blurs, gradients, or eyebrow/kicker labels above headings.
- **Don't** mix multiple founder pigments into the same view outside the `9px` navigation swatch dots, or desaturate the pigments into pastels.
- **Don't** invent a studio or company brand title; always title the portfolio using the three founders' names only.
