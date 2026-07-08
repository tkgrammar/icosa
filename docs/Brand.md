# Icosa Brand And Design System

Icosa should feel like a premium archive for living tabletop universes: scholarly, organized, quiet, mysterious, and handcrafted without drifting into decorative fantasy.

## Brand Personality

Icosa is calm, capable, and archival. It borrows from old libraries, atlas books, cartography, walnut desks, brass tools, field notes, and high-end stationery. The product should feel modern and accessible first, with the fantasy mood carried through restraint rather than ornament.

## Design Principles

- Use semantic tokens instead of raw colors, spacing, radii, or shadows.
- Favor calm surfaces, readable contrast, and clear hierarchy.
- Keep interface structure practical and repeatable for long-form world management.
- Let accent color identify important actions and focus states; avoid decorative glow.
- Build component variants in reusable components before adding one-off styling.

## Color Philosophy

Brand colors live in `src/theme/colors.ts` and are exposed to Tailwind through `src/theme/theme.css`.

- `brand-primary` and `brand-secondary` carry the deep navy, slate, and muted indigo character.
- `brand-accent` provides the brass/stationery accent for primary actions and emphasis.
- `background`, `surface`, `surface-elevated`, and `surface-hover` define the app shell and layered UI.
- `primary`, `secondary`, `muted`, and `inverse` are text semantics.
- `default`, `strong`, and `accent` are border semantics.
- `success`, `warning`, `danger`, and `info` are reserved for feedback states.
- `focus` is intentionally bright enough to remain visible on dark surfaces.

## Typography

Headings use the `heading` font token: a classic serif stack that suggests archival publishing without requiring a network font. Body text uses the `body` token: a readable modern sans-serif stack. Code uses the `code` token.

Future font changes should happen in `src/theme/typography.ts` and `src/theme/theme.css`, not inside components.

## Naming Conventions

Use semantic utilities in components:

- Backgrounds: `bg-background`, `bg-surface`, `bg-surface-elevated`, `bg-surface-hover`
- Text: `text-primary`, `text-secondary`, `text-muted`, `text-inverse`
- Borders: `border-default`, `border-strong`, `border-accent`
- Brand: `bg-brand-primary`, `bg-brand-secondary`, `bg-brand-accent`
- Typography: `font-heading`, `font-body`, `font-code`, `text-title`, `text-display`
- Layout tokens: `p-page`, `p-card`, `gap-cluster`, `mb-section`
- Shape and elevation: `rounded-card`, `rounded-control`, `shadow-card`, `shadow-elevated`

## Component Guidance

Shared components should translate product intent into tokens. For example, `Button` owns action styling, `Card` owns surface styling, and `Section` owns section heading rhythm. Feature components should compose those primitives and use semantic utilities only when local hierarchy is needed.

Avoid hardcoded Tailwind palette utilities like `bg-gray-900`, `text-gray-400`, and `border-gray-700` in shared UI. If a future component needs a new visual concept, add a semantic token first or extend an existing component variant.
