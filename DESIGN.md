---
name: Jamixir
description: >
  The site reads like the Gray Paper it implements: the paper's dark gray page, Computer Modern
  headings and equations, and the Jamixir flower's pink as the one accent. Diagrams are drawn in
  the flower's petal colors.
colors:
  dark:
    canvas: "#262626"      # the Gray Paper's page, gray 0.15
    surface: "#212121"     # the community band
    ink: "#f5f5f5"
    ink-muted: "#b8b8b8"
    hairline: "#4a4a4a"
    accent: "#ec7cf4"      # links, primary button, formula tags
    on-accent: "#1a1a1a"
    done: "#4fd8a6"
    progress: "#fbc337"
  light:
    canvas: "#ffffff"      # the Gray Paper's print version
    surface: "#f7f7f7"
    ink: "#171717"
    ink-muted: "#5c5c5c"
    hairline: "#d6d6d6"
    accent: "#9e1daf"
    on-accent: "#ffffff"
    done: "#0b7a55"
    progress: "#a95c04"
  petals:                  # the logo's flower: illustrations and diagram fills only
    pink: "#f868f8"
    lilac: "#d090f8"
    violet: "#9870f8"
    blush: "#f8d0f8"
  chart:                   # checked with the dataviz palette validator, both themes
    accent-dark: "#d84fe0"
    accent-light: "#9e1daf"
    muted: "#8f8f8f"
  code-panel:              # the same in both themes
    background: "#1a1a1a"
    text: "#e6e6e6"
    comment: "#a3a3a3"
    formula-tag: "#ec7cf4"
typography:
  display: "CMU Serif 700, self-hosted in public/fonts (OFL)"
  body: "Inter 400/500/600, 16px mobile, 17px from 640px, line-height 1.65"
  code: "JetBrains Mono 400, 12.5-13px, ligatures off"
  math: "KaTeX, rendered at build time from src/data/tex.ts"
  scale:
    h1: "clamp(2.5rem, 1.4rem + 4.2vw, 4.25rem) / 1.04"
    h2: "clamp(1.875rem, 1.35rem + 2vw, 2.75rem) / 1.1"
    h3: "1.25-1.75rem"
    lede: "18-20px, ink-muted"
    small: "14-15px"
radius: "4px on buttons and panels; avatars are round"
---

# Jamixir design

## The idea

The site is for Polkadot and crypto enthusiasts. A visitor should understand what JAM and Jamixir
are without knowing the jargon, want to run a node, and find the download in one click.

Jamixir is the Gray Paper made executable, so the site borrows the paper's own look. The dark theme
is the paper's page (gray 0.15, white text), the light theme is its print version. Headings and
equations are set in Computer Modern, as the paper is. Pictures carry the ideas: the network of
flowers and rings in the hero, the four steps of JAM, the speed chart, the layers of a node, the
spec figure (a Gray Paper equation beside the Elixir that cites its number), the ecosystem map with
a mark for each project, and the 1,023 validators of a full network. Every section has a picture;
text only says what the picture cannot.

All color comes from the logo: the flower's pink is the only accent for text and controls, and the
petal colors fill the diagrams. Everything else is gray.

## Color

- Tokens live in `src/index.css` as HSL triplets and are mapped in `tailwind.config.ts`.
- One accent. Use it for links, the primary button, formula tags in code and step numbers. Never
  for large fills, gradients or glows.
- Petal colors (`petal-1` to `petal-4`) are for shapes in illustrations and diagrams, never for
  text or controls.
- The speed chart uses `chart-accent` for Jamixir and `chart-muted` for every other node
  (emphasis, not categories). Rerun the dataviz validator if either changes.
- Product marks (`marks.tsx`) are drawn in the logo's own colors, the same in both themes, as a
  logo is. They are the only place those hex values appear.
- `done` and `progress` are for status labels only.
- Code panels stay dark in both themes.
- Every text pair passes WCAG AA in both themes (lowest: progress on white, 4.97:1). Check new
  pairs before using them.

## Type

- Headings (`h1`-`h3`) are CMU Serif bold, `text-wrap: balance`. One color, no gradient text.
- Body and UI text is Inter. Keep prose under 68ch (`max-w-measure`).
- Monospace is only for code, commands, file paths, repo names and RPC methods.
- No uppercase tracked labels above headings.
- Figures that line up in columns get `.tabular`. Do not put tabular figures on whole tables:
  Inter's tabular hyphen is as wide as a digit.

## Layout

- `container`: 1320px max, 20/24/40px side padding.
- A section is a hairline, then the heading, a lede of one or two sentences, then the content
  (`Section` in `src/components/site/common.tsx`). More space above a heading than below it.
- Content shapes follow the content: a diagram where something has parts or steps, a chart for
  measurements, definition lists for short facts, ordered lists only where order matters.
- Boxes nest only in diagrams, where nesting means one thing contains the other.

## Components

- **Section**: hairline, h2, lede. No eyebrow, no section numbers.
- **Term** (`common.tsx`): a term a newcomer may not know (JAM, PVM, QUIC, Safrole...), with a
  dotted underline, linked to where it is explained. URLs are in `terms` in `src/data/site.ts`.
- **HeroNetwork**: six validators on one chain, Jamixir as flowers and another implementation as
  rings, the same newest block in the middle. It pictures a network we really ran.
- **HowJamWorks**: the four steps of JAM, each with a small SVG drawn in petal colors.
- **Speed**: a dot plot on a log axis, Jamixir labelled, the rest by rank, a hover and focus
  tooltip, the method on the chart and a table of the numbers under "Show the numbers".
- **ToolMark** (`marks.tsx`): a 48px tile per project, built from the logo's petals: a seedling
  (SDK), a cog of petals (pvm-rust), a chip with a drop (jamixir-vm), six nodes round a block
  (jamboree), boxes with one in bloom (services), two arrows trading places (jamx). A new project
  gets a new mark in the same style before it gets a card. `Rosette` is the logo drawn large.
- **Ecosystem**: the node in the middle with a spoke to each project card. Each card is the mark,
  the repo name, a tagline and one line.
- **Roadmap**: three status columns with their target quarters and the launch goal under Next,
  the 6 → 1,023 validator dots, then the releases on a timeline.
- **SDK flow**: Write, Test, Build, Deploy as four round icons on one line, each with its mix task.
- **Architecture**: the node as layers, from the other nodes down to the disk, each part a box
  inside its layer, with what runs between layers on the connector.
- **Tables** (`src/components/site/table.ts`): booktabs rules, a heavy line above the header and
  below the last row, light lines between rows. Below 640px each row stacks and each cell shows
  its column name from `data-label`.
- **SpecFigure**: the source line, the paper's sentence in serif, the equations with their numbers,
  then the code with the same number highlighted. Equations are the Gray Paper's TeX with its
  macros expanded; code is copied from Jamixir's main as it is, with `...` for lines left out.
  Check the equation number against the paper before adding one.
- **CodeBlock**: dark panel, file path or `shell` label, a Copy button. Comments are dimmed;
  `# Formula (x.y)` comments take the accent.
- **StatusLabel**: a dot and a word (Works, In progress, Planned, Done).
- **Buttons**: primary (accent fill) and outline. At most two side by side. 44px tall.
- **Links**: accent with a faint underline that darkens on hover. External links get an arrow
  only in tables and lists, never in running text.

## Motion

- The hero network rises in; small dots run along its links and the newest block pulses.
- Dots run along the ecosystem spokes into the node. The closing rosette turns once in two minutes.
- In the JAM diagram a few cores blink in turn.
- When the spec figure comes into view, its formula number is highlighted in the paper, then in
  the code.
- Hover states are small (buttons press 1px, arrows nudge).
- `prefers-reduced-motion` stops all of it: each animation ends at once on its resting frame.

## Accessibility

- A skip link, landmarks, one h1 per page, labelled icon buttons.
- Focus is a 2px accent outline, 2px offset.
- Touch targets are 44px for controls; inline text links are exempt.
- Nothing scrolls sideways at 320px except code and equations, inside their own boxes.

## Responsive

Check every change at 1440, 1024, 768, 390 and 320px, in both themes. The spec figure puts paper
and code side by side from 1280px and stacks below it. The JAM steps are four across from 1280px,
two from 640px. The speed chart keeps only the 1, 10 and 100 ms ticks below 640px. Tables stack
below 640px. The ecosystem puts the node between two columns of three from 1024px; below, the node
heads the list. The validator dots are 62 across from 640px and 33 below. The navigation has five section links from 1024px and moves into a sheet below it.

## Copy

- Plain words first. Say what something does before naming it, and link every term a newcomer
  may not know with `Term`.
- No Gray Paper version numbers anywhere: they go stale. The release version comes from
  `version` in `src/data/site.ts`, so one line changes per release.
- No JAM Prize process talk (clean room, milestones, conformance counts). Say what Jamixir is and
  does. The one mention is the footer: the source opens after the JAM Prize.
- Speak about Jamixir's own work. Other implementations are not named on the home page: "another
  JAM node". The benchmark shows them by rank. The /run guide names another binary only where a
  command needs it.
- Facts live in `src/data/site.ts`, each with where it can be checked. Do not add a claim or a
  number without its source.
- No "not X but Y", no invented figures.

## Don't

- Gradient text, glows, blurred blobs or decorative grids.
- Eyebrow labels, 01/02/03 numbering, emoji or Unicode glyphs as icons.
- Cards for anything but a project: a card holds one project with its mark. Other content is a
  diagram, a list or plain text.
- Purple gradients or a second accent color.
- Monospace for anything that is not code or data.
