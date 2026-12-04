# Arollado Dental - design tokens

This file is the product-specific visual source of truth. It replaces the generated catalog defaults, which suggested cyan neumorphism and are not used by the approved creative direction.

## Direction

**A softer kind of precision:** a patient-facing boutique dental studio that balances clear clinical information with human warmth and architectural calm. Recognition comes from the forest wordmark, fine linework and signal dots, asymmetric editorial compositions, and image captions, not from a generic beige template.

## Color

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f4f1e8` | Main warm ivory canvas |
| `--forest` | `#1f4036` | Brand, primary actions, deep panels |
| `--clay` | `#bd7656` | Decorative rules and non-text accents |
| `--clay-ink` | `#8b4d36` | Small accent text on ivory surfaces (4.5:1 or greater) |
| `--ink` | `#242924` | Main text |
| `--muted` | `#565f57` | Supporting copy |
| `--line` | `#d8d6cc` | Dividers and field borders |
| `--white` | `#fffefa` | Raised light surfaces |

Keep text contrast strong. Use --clay-ink for small labels and numbers on light surfaces; keep --clay for rules, dots and decorative marks. Avoid gradients, neumorphic shadows and large areas of low-contrast sage.

## Type

Display headlines use a high-contrast editorial serif, with italic emphasis reserved for a short phrase. Body and controls use a neutral, legible sans serif. Load locally where possible; retain the CSS system fallbacks. Use optical line breaks and a fluid clamp scale; keep mobile headlines within the viewport.

## Layout and components

- Twelve-column desktop grid; content max-width about 1440px, consistent outer gutters.
- Mobile re-composes the narrative with image placement and CTA order chosen per section; no horizontal overflow.
- Asymmetric paired compositions and ruled editorial rows. Avoid repeating same-size card grids.
- Buttons are rectangular with modest corner treatment, strong contrast, a clear focus ring and short tactile press feedback.
- Use thin rules and image captions instead of ornamental shadows. Controls remain at least 44px where practical.
- Persistent mobile appointment action must not cover form controls or content.

## Image art direction

Warm natural light, natural wood and plaster, human consultation, and believable clinic details. All included images are generated fictional concept imagery, not patient outcomes or evidence of a real practice. Use supplied responsive WebP pairs and meaningful alt text. Do not repeat images adjacent to one another.

## Motion tokens

See `docs/design-studio/motion.md`. Short interaction feedback; 220-320ms component changes; 420-800ms editorial entrances. Use opacity and transforms for reveals. Honor `prefers-reduced-motion` and never gate essential content behind animation.

## Product rules

No testimonials, statistics, real credentials or verified outcomes. The booking flow is a five-step client-side demonstration: sample Asia/Manila availability, in-memory values only, no network transmission or persistence. The whole concept remains `noindex` until a real clinic replaces and verifies its content.
