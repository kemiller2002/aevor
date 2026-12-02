# Aevor website: visual identity and theme

Status: approved initial direction, December 1, 2026. Implementation and asset validation pending.

## Purpose
Aevor is a publishing brand with a tabletop roleplaying system. The public website must support discovery, learning, play, and eventual commercial publication. It is not a development wiki.

## Visual direction
Combine Art Deco geometry, historical editorial design, occult science and supernatural mystery. Convey historical elegance, discovery, danger, human ingenuity and justified hope. Avoid generic fantasy, nihilistic horror, excessive ornamentation and a brand confined to Chicago in 1927.

## Design tokens
| Token | Value | Role |
|---|---|---|
| Midnight Ink | #171C22 | Dark background |
| Aged Brass | #B89A60 | Brand accents |
| Ivory Parchment | #F1E8D6 | Light reading surfaces |
| Deep Petrol | #23494D | Knowledge and discovery |
| Oxblood | #783B40 | Danger |
| Antique Silver | #A6ADB2 | Secondary accents |

These are base palette values, not blanket approval of all foreground/background combinations. Validate semantic token pairs for contrast.

Typography candidates: Cinzel or custom lettering for brand; Cormorant Garamond for editorial headings; Libre Baskerville for long-form reading; Source Sans 3 for navigation and controls; Special Elite sparingly for archival artifacts. Validate licensing, readability, loading performance and fallbacks before production.

Midnight is the atmospheric marketing theme; Archive is the light editorial theme. Respect OS preferences on first visit, allow explicit override and persist that choice. Both themes must support all content and interactions.

## Requirements
| ID | Requirement |
|---|---|
| WEB-VIS-001 | Maintain a distinct, consistent Aevor brand. |
| WEB-VIS-002 | Draw on Art Deco, historical editorial design and occult science. |
| WEB-VIS-003 | Accommodate settings beyond 1927 Chicago. |
| WEB-VIS-004 | Support complete light and dark themes. |
| WEB-VIS-005 | Define reusable color, typography, spacing and ornamentation tokens. |
| WEB-VIS-006 | Reuse brand assets across print, web, cards and virtual gameplay. |
| WEB-VIS-007 | Meet WCAG 2.2 AA. |
| WEB-VIS-008 | Be mobile-first and responsive. |
| WEB-VIS-009 | Restrain animation and respect reduced-motion preferences. |
| WEB-VIS-010 | Preserve readability despite textures and ornamentation. |
| WEB-VIS-011 | Document commercial usage rights for imagery and fonts. |
| WEB-VIS-012 | Avoid generic fantasy and horror visual conventions. |
| WEB-VIS-013 | Maintain consistent editorial hierarchy and layout. |
| WEB-VIS-014 | Provide branded, nonblank loading states where loading is necessary. |
| WEB-VIS-015 | Deploy through GitHub Pages. |
| WEB-VIS-016 | Deliver indexable static HTML for public content without requiring WASM execution. |
| WEB-VIS-017 | Support monochrome, full-color and print brand reproduction. |
| WEB-VIS-018 | Never require decorative imagery to understand or navigate content. |

## Homepage concept
Brand/navigation, cinematic historical hero, concise product proposition, Discover Aevor and Learn to Play calls to action, World/Game/Your Story entry points, editorial Journal and footer. Candidate headline: The world is greater than we know. Copy, artwork and logo remain provisional.

## Validation
Test both themes, keyboard navigation, visible focus, contrast, zoom/reflow, reduced motion, mobile layouts, no-script public content, asset licenses and GitHub Pages project-relative paths. Automated accessibility checks supplement manual review. Use static HTML for marketing and editorial pages; evaluate F#, Limen and Forma for interactive components without compromising search visibility.

## Next requirements phases
1. Logo, wordmark, iconography and brand asset system.
2. Information architecture and navigation.
3. Editorial publishing and content strategy.
4. Marketing, acquisition and SEO.
5. New-player onboarding and free introductory materials.
6. Rules and world reference.
7. Playtest recruitment and feedback.
8. Aevor Virtual integration.
9. Commercial publishing and storefront integration.
10. Technical architecture and deployment.
11. Accessibility, performance and automated validation.

No final logo, production artwork, storefront provider, domain or build architecture is selected by this document.
