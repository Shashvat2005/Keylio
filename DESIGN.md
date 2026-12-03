---
name: Keylio
description: "A browser-based password generator with a compact instrument-panel interface."
colors:
  canvas: "#f2effa"
  surface: "#fbf9ff"
  ink: "#221839"
  muted: "#5d526f"
  rule: "#c9bfd8"
  accent: "#592caa"
  accent-soft: "#eee5fc"
  screen: "#251a40"
  screen-inset: "#1b122e"
  screen-ink: "#faf5ff"
  screen-muted: "#cec0e6"
  screen-rule: "#55446f"
  signal: "#dafe74"
  signal-hover: "#edffa9"
  screen-hover: "#3d285d"
  error: "#9f244b"
typography:
  display:
    fontFamily: "Bricolage, system-ui, sans-serif"
    fontSize: "clamp(2.85rem, 6.1vw, 4.65rem)"
    fontWeight: 760
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage, system-ui, sans-serif"
    fontSize: "clamp(2.85rem, 6.4vw, 5.75rem)"
    fontWeight: 760
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Bricolage, system-ui, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 720
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.55
  label:
    fontFamily: "system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
  readout:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: "0.76rem"
    lineHeight: 1.2
rounded:
  panel: "14px"
  control: "7px"
  inner-control: "6px"
  check: "3px"
  segment: "2px"
spacing:
  control-gap: "0.6rem"
  field-gap: "0.85rem"
  panel-padding: "clamp(1.25rem, 3vw, 2.25rem)"
  panel-padding-small: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.signal}"
    rounded: "{rounded.control}"
    padding: "0.6rem 0.9rem"
  button-primary-hover:
    backgroundColor: "{colors.screen-hover}"
  button-copy:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.6rem 0.9rem"
  button-copy-hover:
    backgroundColor: "{colors.signal-hover}"
  input-field:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  chip-character:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.4rem 0.45rem"
  chip-character-selected:
    backgroundColor: "{colors.accent-soft}"
  card-generator:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  readout-panel:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.screen-ink}"
    padding: "{spacing.panel-padding}"
  readout-field:
    backgroundColor: "{colors.screen-inset}"
    textColor: "{colors.screen-ink}"
    rounded: "{rounded.control}"
---

# Design System for Keylio

## Overview

**Creative North Star: "Electronic Instrument Bench"**

A light work surface holds the inputs and settings. A midnight-purple readout holds the result and its status. Both sides share one enclosure, so the controls and their feedback stay visually connected.

The reading pages carry the same type, lilac canvas, and thin rules into a quieter layout. A dark panel groups the three stages of processing on the Security page.

**Key Characteristics:**

- Lilac work surfaces with thin purple rules
- Bricolage Grotesque headings and monospaced values
- Yellow-green actions and readout signals
- A character matrix that responds to the configured length and result state

## Colors

### Primary

- **Yellow-green signal** highlights the enabled Copy action, ready indicator, active meter segments, and focus on the dark readout. The hover color lightens the Copy action.

### Secondary

- **Violet accent** marks links, the current route, selected checkbox marks, range progress, and focus on the light surface. Soft lilac backs selected character options and inline code.

### Neutral

- **Lilac canvas and near-white surface** distinguish the page and its fields from the body of the generator. Plum ink and muted plum separate labels from hints.
- **Midnight purple and deep inset** distinguish the result panel from its output field. Pale text carries values and headings. Muted lavender supports status and explanatory text.
- **Light and dark rules** divide adjacent content on their respective surfaces. Berry signals form errors on the light surface.

**The Ready Signal Rule.** Configured matrix cells are violet until a result is ready. When a result is ready, those cells and the result status turn yellow-green.

## Typography

Bricolage Grotesque sets the wordmark and headings. Platform sans-serif carries labels, buttons, and prose. Monospace identifies password values, the matrix count, and range values.

- The generator hero uses the display style. Reading-page titles use the larger headline style and have a maximum width of 13ch.
- Section titles use the smaller display weight. Reading-page section titles grow from 1.55rem to 2.3rem with viewport width.
- Body copy uses a 1.55 line height. Guide paragraphs and numbered instructions cap at 68ch.

## Layout

The shell centers its content at up to 73rem with 1.5rem gutters on each side. The header centers the main navigation between the wordmark and source link. The generator pairs a wider form with its readout. The guide pairs a sticky table of contents with the article, using rules to divide sections.

At 54rem and below, introduction columns stack, credential fields occupy one column, and character options move from four columns to two. At 45rem and below, the outer gutters fall to 1rem, the navigation moves beneath the wordmark, and the console, related links, guide, and security flow stack. Character samples hide at 67rem and below, return in the two-column option grid at 54rem, then hide again at 22rem and below.

## Elevation & Depth

The console uses fill and border to mark depth. An inset darker than the readout frames the password value. A thin outline around the range thumb separates it from the track.

**The Tonal Depth Rule.** Use the surface, screen, and inset fills with thin rules to separate the console's working areas.

## Shapes

Enclosures have rounded 14px corners. Controls use 7px outer corners and 6px inner corners where an input or icon button sits inside a shell. The dark readout rounds the outer right corners on wide screens and the outer bottom corners when stacked. Checkbox marks and meter segments use smaller radii.

## Components

### Buttons

Generate uses a midnight fill, signal-colored icon and text, and a trailing arrow. The guide’s return link shares the dark button treatment. Copy fills the width of the readout and uses a signal fill when enabled. With no result, Copy becomes transparent with a dark rule and muted lavender text. Both actions have a 48px minimum height.

### Fields and character options

Light fields use lilac fill and a one-pixel rule. Violet outlines mark keyboard focus and berry rules mark invalid fields. The secret and result fields use a labeled reveal control with a 44px target. Character options use a labeled checkbox, selected fill, and a checkmark. The Password format and Advanced settings disclosures use ruled rows and chevrons that flip when open.

### Navigation

Header links use muted text at rest and violet on hover. The current page also receives a bottom rule. The guide keeps its section links visible in a sticky column on wide screens and places them before the article on narrow screens.

### Password readout

The matrix has 64 cells in 16 columns. Filled cells represent the configured length and turn yellow-green when a result is ready. The count is printed below the matrix. The generated value opens masked, with a reveal control beside it. A three-segment meter accompanies the format estimate. On success, the ready color sweeps across configured cells in under half a second. The masked password and Copy action are available as soon as generation completes.

### Motion

Settings contents settle below their disclosure. The copy checkmark confirms a successful clipboard write, and guide links bring the destination heading into accent color. Control feedback uses a 140ms duration. Disclosures and the readout use the same decelerating curve. With reduced motion, the interface shows each destination and result state immediately.

## Do's and Don'ts

- **Do** keep labels and the selected checkmark visible in character controls.
- **Do** use violet focus rings on light surfaces and yellow-green focus rings inside the readout.
- **Do** reserve the matrix's ready color for completed results.
- **Do** enable Copy when a password is available.
