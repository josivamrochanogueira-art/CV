---
name: CyberFolio Dark Glass
colors:
  surface: '#0f131d'
  surface-dim: '#0f131d'
  surface-bright: '#353944'
  surface-container-lowest: '#0a0e18'
  surface-container-low: '#171b26'
  surface-container: '#1c1f2a'
  surface-container-high: '#262a35'
  surface-container-highest: '#313540'
  on-surface: '#dfe2f1'
  on-surface-variant: '#bcc9cd'
  inverse-surface: '#dfe2f1'
  inverse-on-surface: '#2c303b'
  outline: '#869397'
  outline-variant: '#3d494c'
  surface-tint: '#4cd7f6'
  primary: '#4cd7f6'
  on-primary: '#003640'
  primary-container: '#06b6d4'
  on-primary-container: '#00424f'
  inverse-primary: '#00687a'
  secondary: '#adc6ff'
  on-secondary: '#002e6a'
  secondary-container: '#0566d9'
  on-secondary-container: '#e6ecff'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#1bbd85'
  on-tertiary-container: '#00452e'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#acedff'
  primary-fixed-dim: '#4cd7f6'
  on-primary-fixed: '#001f26'
  on-primary-fixed-variant: '#004e5c'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#0f131d'
  on-background: '#dfe2f1'
  surface-variant: '#313540'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '800'
    lineHeight: 36px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system targets high-caliber technology professionals, software architects, and engineering leaders seeking to showcase their work through a hyper-modern, immersive mobile experience. The brand personality balances technical rigor, future-facing vision, and executive polish. 

The aesthetic fuses **Dark Tech Minimalism** with refined **Glassmorphism**:
- Ultra-deep obsidian foundations eliminate visual glare and anchor bright data points.
- Translucent panels with subtle chromatic rim-lighting evoke terminal HUDs and advanced development workstations.
- High-precision telemetry elements (code chips, metrics badges, interactive deployment timelines) deliver dense, readable data without visual clutter.

## Colors

The palette establishes an ultra-deep charcoal navy base `#0B0F19` with a layered luminescent accent system:
- **Primary (`#06B6D4` Cyan):** Primary interactive calls-to-action, glowing telemetry, and core structural highlights.
- **Secondary (`#3B82F6` Electric Blue):** Secondary links, gradient shifts, active timeline nodes, and project categories.
- **Tertiary (`#10B981` Emerald Green):** Live system status, production deployment indicators, skill proficiencies, and verified achievements.
- **Neutral Palette:** Ranges from absolute deep navy `#0B0F19` to translucent slate surface layers (`rgba(17, 24, 39, 0.65)` to `rgba(30, 41, 59, 0.45)`) paired with high-contrast neutral text (`#F8FAFC` primary text, `#94A3B8` secondary copy, `#475569` disabled states).
- **Gradients:** Restrained linear blends combining `#06B6D4` through `#3B82F6` to `#8B5CF6` are reserved for active borders, badge outlines, and progress track fills.

## Typography

The typographic hierarchy uses three purpose-built typefaces:
- **Plus Jakarta Sans (Headlines):** Geometric geometry with contemporary proportions gives headers and persona introductions high visual authority.
- **Inter (Body Text):** Highly optimized for micro-legibility on high-density mobile OLED screens, ensuring effortless reading for extended project descriptions and career narratives.
- **JetBrains Mono (Technical Tags & Metrics):** Provides authentic engineering cadence to skills, commit metrics, stack pills, and code artifacts.

## Layout & Spacing

The layout is built mobile-first on a 4-column fluid mobile grid anchored to a standard 16px (`1rem`) lateral canvas margin.

- **Mobile Viewports (<600px):** Single-column vertical narrative with a fixed base edge margin of `1rem`. Touch targets maintain a minimum vertical height of 44px. Element stacks leverage `space-md` for standard metadata and `space-xl` between modular sections (e.g., Timeline, Featured Projects, Core Competencies).
- **Tablet Reflow (600px - 1024px):** Upgrades to an 8-column layout with 24px gutters, allowing project cards and skill groups to split into complementary side-by-side matrices.
- **Desktop Compatibility (>1024px):** Max container constraint of 640px for single-stream resume views, centered with fluid outer ambient margins.

## Elevation & Depth

Visual hierarchy uses frosted glassmorphism, back-surface blurs, and localized neon luminescence rather than standard opaque drop shadows.

- **Base Canvas:** Solid `#0B0F19` backdrop layered with subtle, low-opacity radial gradients of Cyan and Navy (`rgba(6, 182, 212, 0.08)` and `rgba(59, 130, 246, 0.05)`).
- **Surface Elevation 1 (Card & Module Shells):** `background: rgba(17, 24, 39, 0.55); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);` paired with a 1px border `rgba(255, 255, 255, 0.08)`.
- **Surface Elevation 2 (Active/Floating Overlays & Sticky Nav):** `background: rgba(15, 23, 42, 0.75); backdrop-filter: blur(24px);` with top and leading borders illuminated by an angular cyan/violet gradient: `border-image: linear-gradient(135deg, rgba(6, 182, 212, 0.4), rgba(139, 92, 246, 0.1)) 1`.
- **Micro-Glow Effects:** Interactive states and active skill meters cast a localized outer glow: `box-shadow: 0 0 16px -2px rgba(6, 182, 212, 0.35)`.

## Shapes

The design system employs a refined rounded language (`roundedness: 2`):
- **Base Components:** Inputs, buttons, and sub-cards feature `0.5rem` (8px) corners.
- **Surface Containers:** Project cards, modal sheets, and timeline milestone cards scale to `rounded-lg` (`1rem` / 16px).
- **Technical Pills & Status Badges:** Fully rounded (`rounded-full` / 9999px) to establish contrast against structural rectilinear containers.

## Components

### Buttons
- **Primary CTA:** Frosted cyan surface with inline linear gradient (`linear-gradient(135deg, #06B6D4, #3B82F6)`), text set in `label-lg` `#0B0F19` (high-contrast deep navy), with subtle outer neon halo (`0 0 20px rgba(6, 182, 212, 0.4)`).
- **Secondary / Ghost Button:** `rgba(15, 23, 42, 0.6)` glass fill, 1px translucent border (`rgba(255, 255, 255, 0.12)`), text `#F8FAFC`. On press: border transitions to `#06B6D4` with internal backdrop illumination.

### Technical Pills & Stack Badges
- Displayed using `label-md` in `JetBrains Mono`.
- Background: `rgba(6, 182, 212, 0.08)`.
- Rim: 1px continuous border with `rgba(6, 182, 212, 0.25)`.
- Active / Featured Pill: Contains a 6px pulsating emerald dot (`#10B981`) for "Production", "Active Architecture", or "Verified".

### Interactive Project Cards
- Glass containers featuring an inset 1px high-light gradient on the top edge.
- Live demo preview or code diff module preview embedded within the top quadrant.
- Interactive footer displaying live GitHub commit counts, deploy badges, and tech stack tags.
- Micro-interaction: Active touch triggers a gentle border illumination scale from neutral alpha to full cyan-to-emerald gradient.

### Career Timeline
- Continuous 2px neon vertical spine running down the mobile axis (`rgba(59, 130, 246, 0.2)`).
- Milestone nodes: Outer concentric glass ring with an active glowing cyan inner core (`#06B6D4`).
- Cards attach offset to the spine with company logo, tenure displayed in `label-md`, and bulleted impact metrics highlighted in bold white.

### Skill Proficiency Gauges
- Container track: 6px height, rounded full, background `rgba(30, 41, 59, 0.6)`.
- Fill bar: Gradient from `#06B6D4` through `#3B82F6` to `#10B981` ending in a glowing rounded cap.
- Metric metadata: Skill name in `body-md` aligned left; percentage or years of experience formatted in `label-md` aligned right.

### Input Fields & Search / Filter
- Surface: Deep slate translucent fill (`rgba(15, 23, 42, 0.6)`) with `0.5rem` corner radius.
- Default border: 1px `rgba(255, 255, 255, 0.08)`. Focus border: 1px `#06B6D4` accompanied by a localized ambient cyan focus glow.