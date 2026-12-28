# Junior Moreira: brand and design guide

**Purpose:** Define how the Junior Moreira brand looks, reads, and moves, so every new piece comes out consistent.

**EX:** Everything comes from one eye, one name, and one waltz [1]. Use the iris as the main image, Night as the usual ground, and four words at most in a title. On social covers, the profile photo becomes the pupil and one ray runs to Everfaz.

![Name mark beside the iris, with amber and green rays](public/img/social.png)

**Status:** December 28, 2026. The [design canvas][canvas] (private) holds the editable artwork. [`css/index.css`](css/index.css) holds the live website values. If this guide and the code disagree on a website value, the code wins.

## 1. The idea

- **One eye.** The iris is drawn from Junior's own eye. The colors come from it too.
- **One name.** "Junior Moreira" is always set in the same two-line mark.
- **One waltz.** A waltz has one large beat and two small ones. Every layout does the same: **one large thing, two small things, empty space** [1].

## 2. Logo

### 2.1 The parts

| Part | What it is | Use it for | Source |
|---|---|---|---|
| **Iris** | Two rings of rays around a pupil | Main image, profile mark, covers | `#iris-mark` in [`sprite.svg`](_includes/brand/sprite.svg) |
| **Name mark** | "Junior / Moreira" on two lines, with a tiny iris over each "i" | Site header, home page, link previews | `#wordmark` in [`sprite.svg`](_includes/brand/sprite.svg) |
| **Dot** | A green circle with an amber center | Browser tab, topic labels, timelines | [`favicon.svg`](public/favicon.svg) |
| **Waltz line** | The melody drawn note by note | Wide formats, or closed as a ring around a sentence | [`waltz.svg`](_includes/brand/waltz.svg) |
| **Blink** | One curved line | Cuts, pauses, chapter breaks | [`blink.svg`](_includes/brand/blink.svg) |

### 2.2 Rules

- **Clear space:** leave one pupil of empty space on every side of the iris [1].
- **Minimum size:** 48 px for the full iris [1].
- **Below 48 px:** use the dot, or the simplified eye with 15 thick rays made for the YouTube watermark.
- **Ring order:** amber inside, green outside. Never swap them.
- **Ray ends:** always round.
- **Stroke:** 13.6 for the inner ring and 18.4 for the outer ring, on a 1000-unit grid.
- **Name mark:** use the drawn paths. Do not retype the name in a font.

### 2.3 The pupil has four states

| State | What happens | Use it for |
|---|---|---|
| **Listen** | The rays jump with the sound | Covers and thumbnails |
| **Blink** | One line | Cuts, pauses, chapter breaks |
| **Light** | The pupil fills with light | The logo and every closing |
| **Window** | The pupil holds a picture | Junior, a guest, or a topic |

"Window" is the base of the social covers in section 6.

### 2.4 Logo colors by ground

| Ground | Inner ring | Outer ring | Pupil | Name |
|---|---|---|---|---|
| **Night** | Amber | Green | Ivory | Ivory |
| **Ivory** | Amber on light | Green on light | Night | Night |
| **Amber or Green** | Night | Night | Night | Night |

### 2.5 Everfaz

- Everfaz is Junior's company. It signs the piece and never leads it.
- Place its logo beside "everfaz.com", smaller than the title.
- Use one color for both: Ivory on Night, Night on Ivory.
- On covers, connect it to the iris with a single ray.

### 2.6 Do not

- Stretch, outline, or add shadows or gradients to the marks.
- Use the full-color iris on Amber or Green.
- Put the bright Amber or Green on Ivory.
- Replace the drawn iris with a realistic or generated eye.

## 3. Color

### 3.1 Core palette

| Name | Hex | Meaning |
|---|---|---|
| **Night** | `#201F1B` | The name, the intro, and the usual ground |
| **Amber** | `#D98F45` | **AI**. The inner ring |
| **Green** | `#B3B687` | **Society**. The outer ring |
| **Ivory** | `#F8F5ED` | **Tech**. The light in the pupil. It is the brand's white |

### 3.2 Support colors

| Name | Hex | Use |
|---|---|---|
| **Amber on light** | `#B0642A` | Shapes on Ivory |
| **Green on light** | `#7F8452` | Shapes on Ivory |
| **Rust** | `#8F4E1E` | Amber text on Ivory |
| **Pupil** | `#0C0B09` | The dark pupil |
| **Sand** | `#E9E5D8` | Quiet fills on Ivory |
| **Stone** | `#3A3830` | Quiet fills on Night |
| **Ash** | `#C9C5B8` | Quiet text on Night |

The first brand board on the canvas shows Charcoal `#4C4B44` and Amber `#CF8B48`. Those are early values. Do not use them.

### 3.3 Contrast

Text needs at least 4.5:1. Large text and graphics need at least 3:1 [2].

| Pair | Ratio | Use |
|---|---|---|
| Ivory and Night | 15.1 | Anything |
| Green on Night | 7.8 | Anything |
| Amber on Night | 6.3 | Anything |
| Rust on Ivory | 5.9 | Anything |
| Amber on light, on Ivory | 4.1 | Shapes and large text |
| Green on light, on Ivory | 3.6 | Shapes and large text |
| Amber on Ivory | 2.4 | **Never** |
| Green on Ivory | 1.9 | **Never** |

**Lesson:** each ground needs its own amber and green. The light-ground pair looks dull on Night, and the Night pair fades on Ivory.

## 4. Type

**Inter Tight**, in two weights only.

| Use | Weight | Line height | Letter spacing |
|---|---|---|---|
| Titles | SemiBold 600 | 1.04 | −0.025em (−0.03em on covers) |
| Post text, 21 px | Regular 400 | 1.62 | Normal |
| Buttons and links, 20 px | SemiBold 600 | 1.2 | Normal |

- Titles on graphics and video have **four words at most** [1].
- Text on video is never smaller than 24 px [1].
- Post titles on the website can be longer.
- Check that Inter Tight has loaded before you export an image. A missing font changes the width of the title.

## 5. Voice

- **Main line:** "I make AI useful".
- **Junior speaks as "I".** It is one person, with a face and a name.
- **Everfaz speaks as "we".** Its version is "We make AI useful".
- Use short sentences and plain words.
- Claim only work that was really done.

## 6. Social covers

### 6.1 The recipe

1. Start with a Night ground.
2. Put the center of the iris where the network places the profile photo. **The photo is the pupil.**
3. Run the amber rays under the edge of the photo, so no gap shows.
4. Set "I make AI useful" on one line, in Ivory.
5. Let **one** green ray leave the iris, bend once, and run level to the Everfaz logo and "everfaz.com".
6. Align the title and the Everfaz row to the same outer edge.
7. Keep the text block near mid-height when the app allows it. Weight on the bottom edge makes the cover look fallen.

YouTube shows the photo below the cover, so its iris has a drawn pupil.

### 6.2 Measurements

All positions are in design pixels, measured from the top left of the image. Phone values come from screenshots of one iPhone. Computer values come from the live profiles.

| Network | Design size | Photo on a computer | Photo in the phone app | Keep clear |
|---|---|---|---|---|
| **LinkedIn** | 1584 × 396 | center 208, 363; radius 165 | center 252, 410; radius 192 | Pencil at the top right, in the owner's view |
| **X** | 1500 × 500 | center 301, 500; radius 142 | center 268, 583; radius 128 | 125 px cropped on each side; app buttons from Y 137 to 265 |
| **Facebook Page** | 1702 × 630 | Below the cover, on the left | center 851, 525; radius 191 | The app shows only X 375 to 1327 |
| **YouTube** | 2560 × 1440 | Below the cover | Below the cover | Keep content in the central 1546 × 423 |
| **TikTok** | 1284 × 642 | Not measured | center 1092, 584; radius 144 | Only a central strip about 430 px high shows; buttons from Y 265 to 361; fades to white from about Y 356 |

Export at twice the design size when the network accepts it. The YouTube watermark is 150 × 150 px and appears at about 40 px in YouTube Studio.

### 6.3 Current files

The final images are on the [`2027-branding`][branch] branch, in `design/`.

| File | Checked |
|---|---|
| `linkedin-cover-dark.png` | Computer. The phone layout was confirmed before the last small fix to the rays |
| `x-cover.png` | Computer |
| `facebook-cover.png` | Computer and mobile website |
| `youtube-cover.png` | Computer, and the safe area in YouTube Studio |
| `youtube-watermark.png` | YouTube Studio |
| `tiktok-background.png` | Mockup only |

### 6.4 Before you upload

- [ ] Test the image in the **phone app layout**, not only on a computer.
- [ ] Check that no button covers the title or Everfaz.
- [ ] Check that no gap shows between the photo and the rays, on phone and computer.
- [ ] Save a copy of the cover you are replacing.
- [ ] Confirm the exact profile or page. Facebook has both a personal profile and a Page.
- [ ] Remember that Facebook makes a public post when a cover changes.

## 7. Video and posts

| Topic | Ground | Reel cover art | Art color |
|---|---|---|---|
| **AI** | Amber | Iris | Night |
| **Society** | Green | Blink line | Night |
| **Tech** | Ivory | Iris | Amber on light, Green on light |

- The ground color tells the topic. Use one topic per piece.
- Every website post sets one `topic`: `ai`, `society`, or `tech` ([`_data/topics.js`](_data/topics.js)).
- The canvas has templates for reel covers, thumbnails, a quote post, a name tag, and an end screen.

## 8. Website

### 8.1 Layout

- Content stops growing at **1440 px** (`--page: 90rem`) and stays centered. Ground colors still run the full width.
- Test from 320 px up to 3840 px. A zoomed-out window behaves like a very wide one.
- Nothing may scroll sideways.
- Use the tokens in [`css/index.css`](css/index.css). Do not write brand hex values in other site styles.
- Use the ground classes `.band-ivory`, `.topic-ai`, `.topic-society`, and `.topic-tech`. Text, lines, and irises follow the ground on their own.

### 8.2 Motion

The brand moves **smoothly and calmly**, with no bounce.

| Motion | Value |
|---|---|
| Curve for anything that travels | `cubic-bezier(.45, 0, .35, 1)` (`--glide`) |
| Title, iris, and portrait between pages | 440 ms |
| Archive filter | 380 ms |
| Page fade | 260 ms |
| Waltz beat | 0.62 s, three beats to a bar |
| Iris blink | Once every eight bars |

- Honor `prefers-reduced-motion`. Pages then change instantly and the iris holds still.
- Keep the old page solid while the new one fades in. Fading both at once makes the screen blink.
- Start the living iris from its still shape. A jump on the first frame looks like a blink.
- Keep `font-display: swap` with the measured Arial stand-in. First visits get Inter Tight and the page does not move.

### 8.3 Link preview

`npm run social-image` draws [`public/img/social.png`](public/img/social.png) with a local script. It uses no AI tokens.

### 8.4 Exception

The deck at `/slides/ia-timeline/` keeps its own earlier style. Do not copy it into new work.

## 9. Assumptions and limits

- Phone measurements come from one iPhone. Other screens may shift things slightly.
- Networks change their layouts. Measure again from a fresh screenshot before a redesign.
- "Below 48 px", "Do not", and "Everfaz speaks as we" are recommendations from this project. The canvas does not state them.

## References

[1] J. Moreira, "Junior Moreira personal mark," Claude Design canvas, pages "Eye ideas" and "Graphic line," Dec. 28, 2026. [Online]. Available: https://claude.ai/artifact/9Hp6mm8WXxF2Zv1JRx2WS2

[2] W3C, "Web Content Accessibility Guidelines (WCAG) 2.2," success criteria 1.4.3 and 1.4.11. [Online]. Available: https://www.w3.org/TR/WCAG22/

[canvas]: https://claude.ai/artifact/9Hp6mm8WXxF2Zv1JRx2WS2
[branch]: https://github.com/JussMor/jussmor/tree/2027-branding/design
