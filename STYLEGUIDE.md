# Style guide

The rules for how codebyaadi.com looks and reads. The design shares its
structure with [Upzy](https://github.com/codebyaadi/upzy) (typeface, radii, pill
buttons) but has its own colours and icons, so the two are never mistaken for
each other. It is also quieter, because a portfolio has less to do than a
product.

Tokens live in `src/app/globals.css`. If this file and the CSS disagree, fix one
of them in the same change.

## 1. Principles

1. **The work is the loudest thing.** One element per screen gets emphasis. On
   the home page that is the featured project panel, and nothing competes with it.
2. **Say it once.** A fact appears in one place. Before adding a section, check
   whether an existing one already answers the question.
3. **Plain words.** Navigation says Work, Experience, About. Headings can say more
   ("Things I’ve built") but never need explaining.
4. **Space before lines, lines before boxes.** Separate with whitespace first,
   then a hairline. A card is for something you can act on.
5. **Still by default.** Only the theme toggle moves. Hover changes a colour, and
   that is enough.

## 2. Colour

Two colours: **wine** for weight and **apricot** for light. In the light theme
wine does the work and apricot appears only on the wine panel. In the dark theme
they swap, and apricot carries buttons and links. Neutrals are cool with a trace
of plum. Always use the token, never a raw hex, in components.

| Token           | Light     | Dark        | Use                                               |
| --------------- | --------- | ----------- | ------------------------------------------------- |
| `background`    | `#f5f5f8` | `#121014`   | Page                                              |
| `card`          | `#ffffff` | `#1d1a20`   | Project cards, contact panel                      |
| `foreground`    | `#1a171c` | `#f4f2f5`   | Headings, primary text                            |
| `muted`         | `#534e5a` | `#b3adba`   | Body copy, metadata                               |
| `border`        | 12% ink   | 12% white   | Hairlines and card edges (decorative)             |
| `control`       | `#8a8492` | `#726b7a`   | Outline-button edges                              |
| `primary`       | `#5b1730` | `#ffc29e`   | Primary button                                    |
| `on-primary`    | `#ffffff` | `#3a0d1d`   | Text on `primary`                                 |
| `brand`         | `#951f41` | `#ffa98a`   | Text links, focus ring, small icons, wordmark dot |
| `accent`        | 8% wine   | 12% apricot | Hover fill on quiet controls                      |
| `feature`       | `#5b1730` | `#54172d`   | The featured project panel                        |
| `on-feature`    | `#ffffff` | `#ffffff`   | Headings and text on `feature`                    |
| `feature-muted` | `#e6c3cb` | `#e6c3cb`   | Secondary text on `feature`                       |
| `spark`         | `#ffc29e` | `#ffc29e`   | Button on `feature`, dot in the site icon         |

Contrast, measured: `muted` on `background` is 7.4:1 light and 8.7:1 dark;
`brand` on `background` is 7.6:1 and 10.2:1; `feature-muted` on `feature` is
8.1:1 and 8.5:1; `feature` on `spark` is at least 8.4:1; `control` on
`background` is 3.3:1 and 3.7:1. New pairs need 7:1 for text and 3:1 for control
edges.

**Do** use `brand` for small things: a link, an icon, a focus ring.
**Don't** use it for headings, large fills, or to highlight a word in a heading.
**Don't** put `spark` on a light background; it is too pale to read there.
**Don't** add a third colour, a gradient, a glow or a texture.

The theme follows the operating system until the visitor uses the toggle, and
then remembers their choice.

## 3. Type

**Sora** for everything, loaded with `next/font`. Hierarchy comes from size and
weight. There is no second display face and no monospace.

| Role     | Class           | Size              | Weight | Line height | Tracking |
| -------- | --------------- | ----------------- | ------ | ----------- | -------- |
| Display  | `text-display`  | 38 to 64px, fluid | 800    | 1.06        | -0.04em  |
| Headline | `text-headline` | 32 to 48px, fluid | 800    | 1.1         | -0.035em |
| Section  | `text-section`  | 28 to 36px, fluid | 800    | 1.15        | -0.035em |
| Title    | `text-title`    | 20px              | 700    | 1.3         | -0.02em  |
| Lead     | `text-lead`     | 18px              | 400    | 1.65        | 0        |
| Body     | `text-base`     | 16px              | 400    | 1.65        | 0        |
| Small    | `text-sm`       | 14px              | 400    | 1.55        | 0        |

- One Display per page, and it is the `h1`.
- Nothing smaller than 14px.
- Type and colour share the `text-` prefix in Tailwind, so a type role must never
  have the same name as a colour token.
- Sentence case everywhere. No uppercase labels, no letter-spaced captions.
- Body copy stays under about 65 characters per line (`max-w-prose`).
- Dates use `tabular-nums`.

## 4. Space and layout

- **Container:** `64rem` max, with 20px side padding on phones and 32px from
  `sm`. Use the `container-page` utility; don't invent widths.
- **Between sections:** 80px on phones, 112px from `sm`. The `Section` component
  owns this.
- **Heading to content:** 32px, 40px from `sm`.
- **Card padding:** 24px, 28px from `sm`. The feature panel gets 28px, then 48px.
- **Grid gap:** 16px between cards.
- Everything is left-aligned.
- Pages must work at 320px wide with no sideways scrolling.

## 5. Shape and depth

| Element                          | Radius               |
| -------------------------------- | -------------------- |
| Buttons, toggles                 | Full pill            |
| Cards                            | `rounded-card` 24px  |
| Feature panel, contact, portrait | `rounded-panel` 32px |

No shadows. A card is a `card` fill with a 1px `border`. Don't put a card
inside a card.

## 6. Components

**ButtonLink** (`src/components/ui/button-link.tsx`): a real link in a pill.
44px tall, 14px semibold.

- `primary`: the one thing we want done. At most one per section.
- `outline`: the alternative beside it.
- `inverted`: `spark` fill, only on the feature panel.
- `external`: opens a new tab, and adds the arrow and the spoken note.

Labels start with a verb and say what happens: "Message me on X", "Visit Upzy".

**TextLink** (`src/components/ui/text-link.tsx`): `brand` colour, underlined on
hover. Links that leave the site carry the small up-right arrow and open in a
new tab, with a spoken "(opens in a new tab)". When a label repeats, `about` names
the subject for screen readers: "Read the source _of Upzy_".

**Section** (`src/components/site/section.tsx`): heading, spacing and landmark.
Every home section uses it. A heading stands alone, with no eyebrow above it.

**Feature panel:** one project, on `feature` wine. Name, one-line promise,
summary, three facts, links. Only the first project in `projects.ts` gets it.

**Project card:** name, status, one-line promise, summary, stack, links. Links sit at
the bottom so a row lines up.

**Capability:** a 28px `brand` icon, a title and two or three sentences. The text
names the project that proves the claim. Four at most, with no card around them.

**Stack:** written as comma-separated text. No logo walls, chips, or skill bars.

**Icons:** [Hugeicons](https://hugeicons.com/) only, the free stroke-rounded set,
exported from `src/components/icons.tsx`. One family keeps the grid, curves and
line weight consistent, social logos included.

- Line weight is 1.75 everywhere. It is set once, in `icons.tsx`.
- 28px for capabilities, 20px beside a label or alone, 16px for the link arrow.
- Prefer a symmetrical icon when two would do.
- Never mix in another icon set.
- Icons are `currentColor`, or `brand` beside the stack groups.
- An icon never replaces a label except on the theme toggle, which has an
  `aria-label`.

**Posts.** The body is Markdown, styled by `.post` in `globals.css`. Headings
start at `##`. Describe every image, use real tables instead of pictures of
tables, and name the language of each code block. Links to posts on this site
open in the same tab, with no arrow.

## 7. Motion

One thing moves: the theme toggle. On click the sun and
moon turn and fade into each other in place, over 300ms. It is off under
`prefers-reduced-motion`. Links and buttons only change colour, over 150ms.

- No entrance, scroll or press animation, no other icon animation, and no theme
  cross-fade.
- No smooth scrolling. It also slows keyboard focus, which leaves the focused
  item off screen while the page catches up.
- Things that aren't clickable don't react to the pointer.

## 8. Writing

**Order.** Lead with what the reader gets, prove it with one specific fact, then
give one clear action. How it is built comes last.

- First person, short sentences. On project cards, talk to the reader: "You
  predict, run, then compare."
- Swap claims for facts. Not "powerful", but
  "checks your sites every minute".
- Numbers must be true and checkable. Status is honest: "In development" means
  that.
- Avoid words any portfolio could use: passionate, seamless, robust, cutting-edge,
  scalable, solutions.
- Summaries on cards are three short sentences at most. Longer copy belongs in the
  project's README.
- Private work stays private. For a current employer, show the company, role
  and dates only: no stack, clients or products. This covers `llms.txt`, metadata
  and structured data too.
- List a technology only if a project or past job used it. Something you're
  still learning goes in the About text, and says so.
- A button says what happens next: "Try Upzy", "Message me on X".

## 9. Accessibility

The target is WCAG 2.2 AA, plus AAA for text contrast.

| Rule                          | What we do                                               |
| ----------------------------- | -------------------------------------------------------- |
| 1.4.6 Contrast (AAA)          | Text is at least 7:1 in both themes                      |
| 1.4.10 Reflow                 | Works at 320px; heights are minimums, so text can grow   |
| 2.3.3 Animation (AAA)         | Only the theme toggle moves, off if less motion is asked |
| 2.4.1 Bypass blocks           | Skip link is first, and moves focus into `main`          |
| 2.4.4 Link purpose            | Repeated labels name their subject                       |
| 2.4.11 Focus not obscured     | `scroll-padding-top` clears the sticky header            |
| 2.4.13 Focus appearance (AAA) | 2px solid ring, 3px offset, never removed from controls  |
| 2.5.3 Label in name           | Spoken names start with the visible text                 |
| 2.5.8 Target size             | Buttons and nav 44px; text links at least 28px tall      |
| G201 New tabs                 | An arrow for the eye, a spoken note for screen readers   |

- One `h1`, then headings in order. Landmarks for header, main and footer.
- Lists without bullets need `role='list'`; Safari drops them otherwise.
- Dates use `<time>`.
- `prefers-contrast: more` strengthens text and borders. Filled buttons keep a
  transparent border so they have an edge in Windows high-contrast themes.
- Colour is never the only signal.

## 10. Before merging

- [ ] Checked in light and dark, at 320px, 768px and 1280px
- [ ] No raw hex values in components
- [ ] Tabbed through the page: focus is always visible, nothing is skipped
- [ ] axe reports no violations in either theme
- [ ] No new section that repeats an existing one
- [ ] At most one primary button per section
- [ ] `bun run lint`, `format:check`, `typecheck` and `build` pass
