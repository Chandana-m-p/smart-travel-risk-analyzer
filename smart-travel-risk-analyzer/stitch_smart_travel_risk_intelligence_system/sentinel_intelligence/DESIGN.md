---
name: Sentinel Intelligence
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#45464d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006591'
  on-secondary: '#ffffff'
  secondary-container: '#39b8fd'
  on-secondary-container: '#004666'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#0b1c30'
  on-tertiary-container: '#75859d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#89ceff'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#004c6e'
  tertiary-fixed: '#d3e4fe'
  tertiary-fixed-dim: '#b7c8e1'
  on-tertiary-fixed: '#0b1c30'
  on-tertiary-fixed-variant: '#38485d'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-display:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-mono:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 40px
  margin-mobile: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is engineered for high-stakes decision-making. It embodies a **Corporate / Modern** aesthetic that prioritizes clarity, authority, and rapid information synthesis. The brand personality is that of a "Silent Guardian"—composed, expert, and predictive. 

The visual style utilizes a "Data-First" philosophy. It avoids decorative elements in favor of functional precision. Layouts are structured to handle complex datasets across security, health, and political domains without overwhelming the user. The emotional response should be one of absolute confidence and controlled urgency.

## Colors
The palette is rooted in deep architectural tones. 
- **Primary Blue** is used for global navigation, typography, and foundational elements to ground the UI in security. 
- **Intelligent Azure** acts as the primary action color, drawing the eye to interactive elements and data drill-downs. 
- **Semantic Risk Levels** are the most critical part of the system. These must be used consistently across maps, charts, and status chips to provide immediate visual cues regarding safety. 
- **Backgrounds** utilize a layered gray scale to separate global navigation from the content canvas and secondary panels.

## Typography
This design system employs a dual-font strategy. **Plus Jakarta Sans** provides a modern, professional character for headlines and page titles. **Inter** is used for all body text, data tables, and labels due to its exceptional legibility at small sizes and high x-height.

For data-heavy interfaces, use the `data-mono` variant which enables tabular figures to ensure numbers align vertically in columns. Use `label-caps` for section headers within cards to provide clear categorical separation.

## Layout & Spacing
The layout follows a 12-column fluid grid for the main content area. On desktop, a fixed sidebar (280px) houses the primary navigation, while the content area breathes with a 40px outer margin.

Spacing follows a strict 4px / 8px linear scale. 
- Use **stack-lg (32px)** to separate major logical sections or distinct data cards.
- Use **stack-md (16px)** for internal card padding and between related input groups.
- Data tables should use a "compact" density setting by default to maximize information density on intelligence dashboards.

## Elevation & Depth
The system uses **Tonal Layering** combined with subtle **Ambient Shadows**. 
- **Level 0 (Background):** #F8FAFC. Used for the application canvas.
- **Level 1 (Cards/Surface):** #FFFFFF. White surfaces with a 1px border (#E2E8F0) and a very soft, diffused shadow (0 4px 6px -1px rgba(15, 23, 42, 0.05)).
- **Level 2 (Overlays/Modals):** Pure white with a more pronounced shadow (0 20px 25px -5px rgba(15, 23, 42, 0.1)) to indicate high-priority interaction.

Avoid heavy blurs or colorful glows. Depth should feel physical and structured, like high-quality paper overlays.

## Shapes
A "Rounded" (8px/12px) language is applied to humanize the data and improve focus. 
- **Buttons and Inputs:** 8px (0.5rem) to maintain a crisp, professional edge.
- **Information Cards:** 12px (0.75rem) to create a distinct container feel for intelligence modules.
- **Status Pills:** Fully rounded (999px) for risk indicators to distinguish them from interactive buttons.

## Components
### Buttons
- **Primary:** Deep Security Blue background, white text. No gradient. High-contrast.
- **Secondary:** Transparent with an Intelligent Azure border and text. 
- **Critical:** Used for high-risk alerts, utilizing the Security Red palette.

### Cards (Intelligence Modules)
The core of the system. Every card must have a 1px border and a title row using `headline-sm`. Action icons (Export, Refresh, Expand) are placed in the top right.

### Data Visualization
- **Line/Bar Charts:** Use the Secondary Azure for the primary series. 
- **Risk Indicators:** Use a thick vertical bar on the left edge of a list item or card to denote the semantic risk level.

### Inputs
Search fields and selectors use 1px borders (#CBD5E1) that thicken to 2px in Intelligent Azure upon focus. Labeling must always be visible above the field using `body-sm`.

### Iconography
Stroke-based icons (2px weight) using the Tertiary slate color. Category-specific icons (Health, Weather, etc.) should be paired with their respective risk-level color only when a specific threat is detected.