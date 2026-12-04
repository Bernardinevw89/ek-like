---
version: alpha
name: Ek Like
description: A welcoming visual identity drawn from a Pretoria stoep gathering.
colors:
  primary: "#932147"
  raspberry-deep: "#751735"
  stoep-lilac: "#d8c3ee"
  braai-peach: "#ffead8"
  rose-pink: "#f9dbe5"
  soft-leaf: "#e4ebcf"
  heart-coral: "#ff8e9a"
  honey: "#ffd27f"
  plum-ink: "#391a3d"
  muted-plum: "#594154"
  blush-paper: "#fff4f8"
  warm-white: "#fffdf8"
  pale-rule: "#e7ced5"
  booking-rule: "#815e80"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "5.25rem"
    fontWeight: 800
    lineHeight: 0.99
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "4.65rem"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "3.6rem"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.022em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 750
    lineHeight: 1.2
rounded:
  artwork: "1rem"
  panel: "1.75rem"
  pill: "999px"
spacing:
  content-max: "79rem"
  gutter-min: "1rem"
  gutter-max: "3.5rem"
  section-min: "3.75rem"
  section-max: "7rem"
  panel-padding-min: "1.55rem"
  panel-padding-max: "4rem"
components:
  page:
    backgroundColor: "{colors.blush-paper}"
    textColor: "{colors.plum-ink}"
    typography: "{typography.body}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.warm-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.2rem"
  button-primary-hover:
    backgroundColor: "{colors.raspberry-deep}"
  button-outline:
    textColor: "{colors.plum-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.2rem"
  button-outline-hover:
    backgroundColor: "{colors.plum-ink}"
    textColor: "{colors.warm-white}"
  text-link:
    textColor: "{colors.primary}"
  header-navigation:
    textColor: "{colors.plum-ink}"
  service-shortcut:
    textColor: "{colors.plum-ink}"
  service-shortcut-hover:
    backgroundColor: "{colors.rose-pink}"
  location-pill:
    backgroundColor: "{colors.warm-white}"
    textColor: "{colors.plum-ink}"
    rounded: "{rounded.pill}"
  hero-scene:
    backgroundColor: "transparent"
  service-art-food:
    backgroundColor: "{colors.braai-peach}"
    rounded: "{rounded.artwork}"
  service-art-gifts:
    backgroundColor: "{colors.rose-pink}"
    rounded: "{rounded.artwork}"
  service-art-clothing:
    backgroundColor: "{colors.stoep-lilac}"
    rounded: "{rounded.artwork}"
  service-art-rides:
    backgroundColor: "{colors.soft-leaf}"
    rounded: "{rounded.artwork}"
  service-row-copy:
    textColor: "{colors.muted-plum}"
  story-panel:
    backgroundColor: "{colors.rose-pink}"
    textColor: "{colors.plum-ink}"
    rounded: "{rounded.panel}"
  menu-sheet:
    backgroundColor: "{colors.warm-white}"
    textColor: "{colors.plum-ink}"
    rounded: "{rounded.artwork}"
  booking-step:
    backgroundColor: "{colors.plum-ink}"
    textColor: "{colors.warm-white}"
    padding: "1.15rem 0"
  booking-step-number:
    backgroundColor: "{colors.honey}"
    textColor: "{colors.plum-ink}"
    size: "2.5rem"
  contact-panel:
    backgroundColor: "{colors.rose-pink}"
    textColor: "{colors.plum-ink}"
    rounded: "{rounded.panel}"
---

# Design System: Ek Like

## Overview

**Creative North Star: "Stoep stories"**

Ek Like feels like being welcomed to a Pretoria stoep. Generous headlines and screen-print-style illustration pair with practical, first-person Afrikaans. The smiling heart and hand-drawn marks give the brand a familiar face.

“Meer tyd vir jou mense.” introduces help with errands and gatherings. Four service shortcuts, a first-person introduction and calmly spaced booking instructions make asking for help feel straightforward. A food illustration connects the catering row to the sample menu.

**Key Characteristics**

- Plum ink and raspberry actions on blush paper.
- Bold, close-set display type with easy-reading body text.
- Rounded service illustration grounds and hand-drawn accents.

## Colors

- **Primary** uses Raspberry for filled actions, links, focus rings and the accented line of the opening headline. Deep Raspberry is its hover color.
- **Secondary** uses Stoep Lilac for clothing art, Braai Peach for food artwork, Rose Pink for gift art, the story and contact, and Soft Leaf for ride art.
- **Tertiary** uses Heart Coral for the smiling heart and hand-drawn booking arrow, and Honey for step markers, selection and logo rays.
- **Neutral** uses Plum Ink for headlines, essential text and the dark booking band. Muted Plum supports body copy on light grounds. Blush Paper is the page and drawer ground. Warm White fills the location pill and sets text on dark grounds. Pale Rule separates light rows and shortcut cells, and Booking Rule separates rows on the dark band.

## Typography

Bricolage Grotesque sets headlines at weight 800 with `-0.022em` tracking. Hanken Grotesk carries copy and navigation. Both use local variable fonts with `system-ui, sans-serif` fallbacks.

- **Display.** The two-beat opening headline uses `clamp(2.9rem, 5.7vw, 5.25rem)` at `0.99` line height. Use `clamp(2.5rem, 5.3vw, 4.4rem)` on medium screens and `clamp(2.55rem, 9.8vw + .35rem, 5rem)` on mobile.
- **Headline and title.** Standard section headings use `clamp(2.45rem, 5.3vw, 4.65rem)`. All four service titles use `clamp(2.05rem, 4.25vw, 3.6rem)` at `1.04` line height. The tokens record the upper bounds of these fluid roles.
- **Body and labels.** Body starts at `1rem/1.55`, weight 400. The opening copy caps its measure at `34ch`, service copy at `42ch`, the story at `62ch`, and the menu introduction at `48ch`. Main navigation uses weight 700. Buttons and service links use weight 750 in sentence case.

## Layout

Center content in a `79rem` shell with `clamp(1rem, 4vw, 3.5rem)` gutters. The hero uses `clamp(1.6rem, 3.4vw, 3rem)` vertical padding on desktop. Leave `clamp(3.75rem, 8vw, 7rem)` after the services and `clamp(3rem, 5.2vw, 4.75rem)` after the story. The story uses `clamp(1.6rem, 5vw, 4rem)` inset padding. The menu sheet uses `clamp(1.35rem, 4.3vw, 3.65rem)` padding. Contact uses `clamp(1.55rem, 5vw, 4rem)`.

Desktop pairs copy with art or steps, with four service shortcuts below the hero. Each service spans the content width, alternating the position of copy and image from row to row. From `761px` to `1050px`, the display headline scales down to fit the split. At `760px` and below, stack the hero copy before the art and each service’s image before its copy. The shortcut strip becomes a two-column grid, and the story and booking stack. The menu stacks its categories so each has a jump link. Dishes sit in three columns above `620px` and in one list with photos beside the text at narrower widths. At `440px` and below, tuck the homepage contact heart into the panel’s top corner.

## Elevation & Depth

Pastel grounds, thin rules and the dark booking band set the depth. The location pill uses a soft shadow over the illustration (`0 3px 12px #391a3d24`). The mobile drawer uses a translucent Plum Ink backdrop (`#391a3d75`).

## Shapes

Use `1.75rem` corners on the story and contact panels. Service artwork and the menu sheet use `1rem` corners. Menu photographs use circular crops. Use `999px` pill corners for labelled buttons and location metadata, and circles for step numbers and the drawer close control. The brand mark pairs its rounded plum square with a coral heart, plum smile and honey rays.

## Components

- **Buttons and text links.** The filled berry pill has Warm White text and deepens on hover. The outline pill sits directly on Blush Paper and fills with Plum Ink on hover. Both use `0.75rem 1.2rem` padding and shift `2px` down when pressed. Inline service links stay underlined and their arrows move diagonally on hover. Show a `3px` berry focus outline with `5px` offset wherever possible and inset it for service shortcuts.
- **Hero.** Keep the host illustration centered and still on Blush Paper, with its lower edge softly faded. Position five individual motifs around the host and make the food and planning motifs the largest. Keep the Pretoria location pill at the lower right. The copy pairs a general WhatsApp enquiry with a jump link to services.
- **Navigation.** Underline header links on hover and keyboard focus. At `760px` and below, a menu trigger opens a full-height paper drawer up to `25rem` wide. Inline links wrap when the drawer is unavailable. Include `Spyskaart` in the desktop navigation and mobile drawer. The four service shortcuts use thin rules, a berry down arrow and a Rose Pink hover ground. The sample menu has a direct link back to all services.
- **Service rows.** Place all four rows directly on Blush Paper, pairing each service’s copy and enquiry with its illustration tile. Use Braai Peach for food, Rose Pink for gifts, Stoep Lilac for clothes, and Soft Leaf for rides. Give the catering enquiry and sample menu their own links.
- **Story and sample menu.** Place the first-person story in a Rose Pink panel with a separate heading column on desktop. Set the menu on Warm White with a centered title and category links. Pair each category with a round food photograph and separate the dishes with fine rules. Put the price confirmation note before the dishes and the enquiry below the sheet.
- **Booking and contact.** Use ruled rows and honey number circles on the plum booking band. Keep the confirmation step visible. The pink contact panel pairs a filled WhatsApp action and a text call link with the smiling heart.
- **Motion.** Use `cubic-bezier(.2, .75, .2, 1)` for interactions. Color and arrow movement take `200ms`, button press `220ms`, drawer entry `280ms` and service art movement `500ms`. The hero rays draw in over `900ms` after a `200ms` delay, and the booking stroke draws in once over `1.3s` as it enters view.
- **Hero motion.** The five motifs loop indefinitely with `ease-in-out`, staggered phases and periods from `5.8s` to `7.8s`. Food, planning, gifts and clothing sway with individual translations and rotations. The car rolls sideways and back. Start the loops paused and run them when at least 20% of the hero media is in view, the tab is visible and reduced motion is off. Keep the motifs still without JavaScript or Intersection Observer support, and honor reduced motion with instant scroll and state changes.

## Do's and Don'ts

- **Do** give the illustration, headline and first action enough space to read together.
- **Do** keep all four services directly accessible from the shortcut strip.
- **Do** dedicate saturated action color to meaningful links, controls and their focus states.
- **Do** keep service-specific enquiry links and visible steps for confirming availability and cost.
- **Don't** add raised shadows to service cards or content panels.
- **Don't** extend continuous drift beyond the five hero motifs.
