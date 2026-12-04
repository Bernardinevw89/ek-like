---
version: alpha
name: Ek Like
description: A handmade neighbourhood invitation for practical help in Pretoria.
colors:
  primary: "#a23b31"
  tomato-dark: "#79281f"
  apricot: "#f9dccd"
  petal: "#f6cac7"
  butter: "#ffe5a5"
  leaf: "#dce8c5"
  mint: "#dfede3"
  pine: "#2c4438"
  ribbon: "#cb7162"
  menu-slaai: "#ebf1db"
  menu-braai: "#fff0cb"
  menu-soet: "#fae2d9"
  paper: "#fff8eb"
  cream: "#fffdf4"
  ink: "#38251e"
  muted: "#62483d"
  line: "#d9bbab"
  pine-line: "#72927d"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "5.55rem"
    fontWeight: 750
    lineHeight: 0.97
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "4.8rem"
    fontWeight: 750
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "3.55rem"
    fontWeight: 750
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  dish-name:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "1.6rem"
    fontWeight: 750
    lineHeight: 1.13
    letterSpacing: "-0.035em"
  wordmark:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 750
    lineHeight: 1.15
rounded:
  panel-min: "1.4rem"
  panel-max: "3rem"
  shortcut: "1rem"
  navigation: "2rem"
  pill: "999px"
spacing:
  shell-max: "80rem"
  editorial-max: "70rem"
  booking-max: "72rem"
  gutter-min: "1rem"
  gutter-max: "3.5rem"
  section-min: "3.75rem"
  section-max: "7.75rem"
components:
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.65rem 1.15rem"
  button-primary-hover:
    backgroundColor: "{colors.tomato-dark}"
  button-primary-active:
    backgroundColor: "{colors.ink}"
  button-outline:
    textColor: "{colors.tomato-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.65rem 1.15rem"
  button-outline-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.cream}"
  text-link:
    textColor: "{colors.tomato-dark}"
  header-navigation:
    textColor: "{colors.ink}"
    rounded: "{rounded.navigation}"
  header-navigation-current:
    backgroundColor: "{colors.apricot}"
    textColor: "{colors.tomato-dark}"
  shortcut:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.shortcut}"
  shortcut-hover:
    backgroundColor: "{colors.apricot}"
  invitation-panel:
    backgroundColor: "{colors.apricot}"
    textColor: "{colors.ink}"
  service-copy:
    textColor: "{colors.muted}"
  story-panel:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.ink}"
  booking-step:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.cream}"
    padding: "1.15rem 0"
  booking-step-number:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    size: "2.5rem"
  menu-category-salads:
    backgroundColor: "{colors.menu-slaai}"
    textColor: "{colors.ink}"
  menu-category-braaibroodjies:
    backgroundColor: "{colors.menu-braai}"
    textColor: "{colors.ink}"
  menu-category-sweets:
    backgroundColor: "{colors.menu-soet}"
    textColor: "{colors.ink}"
  contact-panel:
    backgroundColor: "{colors.apricot}"
    textColor: "{colors.ink}"
---

# Design System: Ek Like

## Overview

**Creative North Star: "A handmade neighbourhood invitation"**

Ek Like feels like a personal invitation from someone in the neighbourhood who enjoys helping. Warm paper, generous spacing, soft Fraunces headlines and painted cutouts give both pages the same welcome.

“Meer tyd vir jou mense.” introduces the four services in first-person Afrikaans. The sample menu carries the same materials and tone into a page for comparing dishes and starting a catering enquiry.

**Key Characteristics**

- Warm paper, cocoa ink and tomato-red actions.
- Soft serif headlines and practical, conversational body copy.
- Painted cutouts, curved colour grounds and a hand-drawn ribbon.

## Colors

- **Primary.** Tomato Red fills the main action and accents the italic hero line, brand punctuation and focus rings. Dark Tomato is the filled button hover colour and the text-link colour.
- **Secondary.** Apricot grounds the opening and contact panels. Butter, Petal, Mint and Leaf distinguish the four service illustrations. The story uses Leaf. Pine carries the booking band with Cream headings and Leaf copy. Dusty Coral draws the ribbon.
- **Menu.** Use the pale salad green, braaibroodjie yellow and sweets pink category grounds for the three bands.
- **Neutral.** Warm Paper is the page and drawer ground. Cream fills shortcut buttons and the location pill and rims the dish photographs. Cocoa Ink sets key text. Muted Cocoa supports body copy. Warm Rule and Pine Rule divide content on light and dark grounds.

## Typography

Use local variable Fraunces for headings and the wordmark, with Georgia as fallback. The home headline sets its second line in Fraunces italic and Tomato Red. Hanken Grotesk sets body copy, navigation and controls, with system sans-serif fallbacks.

- **Display.** The homepage uses `clamp(2.7rem, 5.65vw, 5.55rem)` at `0.97` line height. At `760px` and below it uses `clamp(2.72rem, 8.5vw + .5rem, 5.4rem)`. The sample-menu title uses `clamp(3rem, 7vw, 6rem)`.
- **Headings.** Weight 750 and `-0.035em` tracking keep section and service headings close-set. Standard section headings use `clamp(2.4rem, 5.15vw, 4.8rem)`. Service titles use `clamp(2.1rem, 4.05vw, 3.55rem)`, and dish names use `clamp(1.17rem, 1.85vw, 1.6rem)`. The tokens record the upper bounds.
- **Body and labels.** Begin at `1rem/1.55` and weight 400. Introductory copy is capped at `38ch`, service copy at `44ch`, and dish descriptions at `28ch`. Actions and desktop navigation use weight 750 in sentence case.

## Layout

Use an `80rem` shell with `clamp(1rem, 4vw, 3.5rem)` gutters. Service rows and menu category bands cap at `70rem`. Give the service section `clamp(3.75rem, 8vw, 7.75rem)` vertical spacing and alternate art and copy across its four rows.

At `880px` and below, use the compact header with a cross-page link and drawer trigger. At `760px` and below, stack both intros copy-first and the service rows image-first. Home shortcuts become two columns. The menu keeps three compact jump links and, at `620px` and below, each dish moves from a three-column grid into a list row with the photo beside the copy. At `440px` and below, the header and actions tighten, the home contact mark tucks into the corner, and motif travel is reduced.

## Elevation & Depth

Use colour and spacing for panels. Limit local depth to warm shadows beneath the cutouts and the location pill. Service cutouts use `drop-shadow(0 10px 11px #6f371526)`, with smaller shadows in the intro art. The location pill uses `0 3px 10px #6f371519`. The drawer backdrop uses translucent Cocoa Ink.

## Shapes

Use `clamp(1.4rem, 4vw, 3rem)` panel corners. The two apricot intros have scalloped lower edges, and the pine booking band has a paper scallop at the top. Use softly irregular shapes behind painted artwork, circles for dish photos and booking markers, and pills for buttons and the location tag. The tomato-red logo tile carries a cream heart crossed by the hand-drawn stroke.

## Components

- **Shared header and footer.** Pair the heart mark with the Fraunces wordmark. Desktop navigation uses an Apricot hover or current-page fill and an outlined WhatsApp action. The compact header pairs the brand, a link to the other page and the paper drawer. The ruled footer keeps the brand and Pretoria location together with a link between the pages.
- **Actions and jumps.** Fill primary pills with Tomato Red, darken on hover and use Cocoa Ink on press. The header outline fills on hover. Use underlined Dark Tomato for text actions, and bordered Cream tiles with a red down arrow for section jumps. Keep the `3px` focus outline and `4px` offset. Booking uses Butter for focus on Pine.
- **Invitation panels and artwork.** Both pages open with Apricot, a scalloped edge, a Butter shape and a dusty coral ribbon. The homepage keeps the host still and layers five moving cutouts around her. The sample menu reuses the catering cutout as a still illustration. Give the four services their own painted cutout, title and enquiry link.
- **Story, booking and contact.** Use a Leaf panel for the first-person story. The Pine booking band uses ruled steps, Butter number circles and an arrow drawn as the band enters view. The Apricot contact pattern pairs a WhatsApp action and telephone link. The menu version asks for the date, number of people and dish ideas.
- **Sample menu and imagery.** Present Slaaie, Braaibroodjies and Soetgoed in separate tinted bands. Pair each of the nine dishes with its own round image and short description. Describe the dishes as examples and state that availability and pricing are confirmed directly. Treat the food images as illustrative examples. The seven `ek-like-*.webp` cutouts have adjacent generation records. Three menu images have adjacent generation records and the six additional dish images are tracked from commit `11c5408`.
- **Motion.** Use `cubic-bezier(.16, 1, .3, 1)` for controls. Button and jump fills use `220ms`, and text-link arrows use `250ms`. The booking arrow draws once over `850ms`. The five painted motifs loop continuously with `ease-in-out`, individual travel and staggered phases. Their periods span `6.1s` to `7.9s`. The loops run while at least 20% of hero media is visible in the active tab and the system allows motion. Use static motifs without JavaScript or Intersection Observer, and keep reduced-motion browsing instant.

## Do's and Don'ts

- **Do** carry the same wordmark, paper ground, type hierarchy and invitation panels across both pages.
- **Do** give artwork and text enough space to read together.
- **Do** pair each pictured dish with the matching name and keep sample-menu wording near the title.
- **Don't** present example food images as verified photographs of completed orders.
- **Don't** extend continuous animation beyond the five home hero motifs.
