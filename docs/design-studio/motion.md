# Motion contract

Motion is calm, responsive, and spatially clear. Current CSS tokens and reduced-motion overrides live in `style.css`.

| Experience | Behavior | Timing / interruption | Reduced motion |
|---|---|---|---|
| Hero opening | Photo mask settles with stacked headline and nav; CTA is immediately available | 650-800ms image, 420-600ms type; no blocking intro | Static composition |
| Treatment preview | Crossfade and restrained scale as hover/focus changes the image and supporting text | 220-300ms; latest pointer/focus selection wins | Instant replacement |
| Journey | Active step updates a compact progress indicator with content | 180-260ms; native scrolling stays in control | Instant state update |
| Booking | Directional step content transition while selections remain in memory | 180-260ms; controls immediate, repeated navigation interrupts | Instant step swap |
| Gallery | Accessible image expansion with close and keyboard escape | 200-300ms | Instant overlay |
| Controls | Tactile press, clear selected/focus states | 80-150ms | Instant state |
| FAQ | Height/content reveal | 220-300ms; can reverse during transition | Native instant disclosure |

Use opacity and transform for movement where appropriate. Do not delay booking, hijack scroll, run continuous decorative motion, or hide required information. Preserve keyboard support and visible focus. Respect reduced motion at both CSS and JS-triggered effects.
