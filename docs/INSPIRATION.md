# Inspiration: what the reference sites actually do

Troy's references for the home page (2026-12-08). Tested by hovering and clicking, not just reading.
Take the interaction ideas; don't copy their look (pixel game, terminal) or their content.

## samuelrizzon.dev

- **Concept:** a pixel-game "builder" world. One idea runs through every section.
- **Intro:** ~15s loading/"building" animation with a skip (Esc). Too slow for recruiters; we don't copy this.
- **Sections build themselves on scroll:** little builder mascots walk in and assemble each card. Text types in letter by letter, the portrait is drawn pixel by pixel, and the contribution graph fills column by column.
- **Mascots** wander the page, perch on headings, and one opens a tic-tac-toe game when clicked.
- **Hover previews on inline links:** hovering "Git City" in the hero tagline fills the link with color (a background wipe) and pops up a preview card (video still + "85K+ devs") beside it.
- **Title letters** lift 0.125em one at a time under the cursor.
- **Buttons are tactile:** a hard offset shadow. Hover presses them 2px into it, and active presses them fully (4px).
- **Arrows nudge:** ↗ moves up-right, ↓ moves down, and social links reveal an arrow on hover.
- **Project cards** autoplay short product videos with a pause button, plus a GitHub star button that scales on hover.
- **Custom pixel hand cursor**, which switches to a "pressed" cursor on click.
- **Secrets:** 20 hidden achievements with a toast ("Secret found: Impatient 1/20") and a counter chip.
- **Contact** is a fake terminal (help, write a note, follow) plus a visitor map by country.

## heyamit.dev

- **Concept:** terminal / dotfiles. Monospace, `$ cat file.md` section headings.
- **Particle portrait:** the photo is drawn as thousands of white dots that swirl away from the cursor and drift back. This is the standout interaction.
- **"open to work" stamp:** dashed, rotated, like a sticker.
- **Skill chips** in per-language colors.
- **Contribution graph** card.
- **Experience** as a timeline with dots.
- **PR list** with merged/open/closed filters.
- **Contact:** a mail-compose form (to/from/subject/message).
- **Footer:** shows the visitor's local time.

## yancietroy.framer.website (Troy's old site)

- Light theme, warm.
- **Project tiles** sit on pastel backgrounds (blue, orange, peach) in an auto-scrolling strip right under the name.
- Friendly "Hi! I'm …" opener and a pinned "Let's Work Together!" pill button.
- Big mockups in the case-study cards.
- **Downsides:** scroll-fade reveals that leave text ghosted, and a template feel.
- Repo rule: visual cues only; no content or assets from it.

## What we took

| Idea | Where it lives here |
| --- | --- |
| One concept throughout | GroceryBudget playable cart leads, Fifi stacked behind it |
| Secrets + toast + counter | `SecretsHud`, `lib/secrets.ts` |
| Mascot | Fifi cat peeking from the corner, runs across on "fifi" |
| Hover preview on inline links | Hero GroceryBudget / Fifi pills |
| Tactile buttons, arrow nudges, letter lift | `globals.css` |
| Sections that assemble on scroll | Receipt prints, year-in-blocks fills column by column |
| Particle portrait (Amit) | `ParticlePortrait` in About |
| Open-to-work sticker, compose form (Amit) | Hero sticker, `HireForm` |
| Colored project strip, pinned CTA (Framer) | `WorkMarquee`, header "Let's talk" |
