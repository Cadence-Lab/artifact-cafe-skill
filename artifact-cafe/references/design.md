# Design an artifact

Read this before you write a new artifact, as a React app or as HTML. A
revision keeps the look of the artifact.

In ChatGPT, send a chat file to `write_draft` with `attachment` and `attachmentPath`.
In a Claude directory connector with file uploads, send `claudeFile`, `attachmentPath`, and an existing `draftId`.
In other clients, request `uploadLink: {folder}` and give the user the link.
For a public file on the web, send its HTTPS URL in `files[].url`.

## The aim

Make an artifact that looks designed for its subject, finished, and beautiful.
A reviewer must want to open it again. Spend the time and the tokens that this
needs. A plain page that only works is not the aim.

## Order of authority

1. The user's request.
2. A design file in the project, or the look of a product that the artifact
   shows.
3. The rules in this file.

A higher item replaces a lower item. These rules hold against all three:

- Text has a contrast of 4.5:1 or more against the surface below it. Large
  display text has 3:1 or more.
- Reading text is 16 px or larger. No text is smaller than 12 px.
- No value shows only on hover. A phone has no hover.
- Motion stops for a reader who asks for reduced motion.

## Before you build

1. Do step 1 of `writing.md`.
2. List the content of each screen. Then select a form for each item from
   "Select the form". Do not select a layout first and then fill it.
3. Select the main item of each screen. It gets the most space and the
   strongest emphasis.
4. Select a direction from the subject: a type pairing, a palette, a density,
   and a mood. A tide table, a wine list, and a quarterly report get three
   different directions.

Look for a design file first: `DESIGN.md`, `.stitch/DESIGN.md`, a design
section in `AGENTS.md` or `CLAUDE.md`, or a theme file such as `globals.css`
or `tailwind.config.*`. Brand fonts from the user, and the styles of a product
that the artifact shows, are also a design file. Use a design file only when
the artifact shows that project or its product.

Done when: you can name the main item of each screen and the direction of the
artifact.

## Make it beautiful

- **Components.** In a React app, build from the components, as "Components
  and looks" in `apps.md` says. They give real states, focus, and keyboard
  support.
- **Type.** Pair a display face with a reading face. Make a clear scale, with
  a large step between the display size and the reading size. Use weight,
  size, case, and tracking to make the hierarchy.
- **Color.** Take the palette from the subject or the brand. A strong
  background color, a dark design, or a gradient is correct when it fits the
  subject. Use the status colors only for status, and always with a word.
  Color alone does not give a meaning.
- **Depth.** Use surfaces, borders, shadows, and blur to separate the layers
  of the page. A layer that the reader acts on comes forward.
- **Motion.** Use motion for an entrance, a change of state, and feedback. In
  a React app, use `motion`. Animate `transform` and `opacity`. Read
  `interaction.md` before you add motion.
- **Imagery.** Use real data, the user's photographs or screenshots, icons
  from one set, and SVG shapes or patterns from the subject.
- **Detail.** Give each state a design: empty, loading, error, and selected.
  Align numbers with `tabular-nums`. Keep the spacing on one rhythm.

## Select the form

Show a number, a comparison, a sequence or a structure. Do not describe it.
Use prose for a cause, an interpretation or a recommendation.

| The content is | Show it as |
| --- | --- |
| One key number | A large number with a label and the change. Not a sentence. |
| Two to five key numbers | The main number larger, the others smaller beside it |
| Amounts for categories | Horizontal bars, largest first, with the value on each row |
| A change in time | A line or area chart. Time goes from left to right. |
| Parts of a whole | One bar in segments with labels, or a donut with labels |
| A value against a limit | A progress bar with the value in text |
| Before and after for each item | A table with a before, an after and a change column |
| More than seven categories | A sorted table |
| Rows that follow from one rule, as n bags for 16 × n dollars | One sentence: "$16 for each bag" |
| Steps, a sequence or a schedule | A list, a timeline, or one screen for each step |
| Options with trade-offs | A table: one row for each criterion, the verdict in the first row |
| A structure or a flow | A diagram of labeled boxes and arrows. 12 boxes max. |
| Detail that few readers need | A disclosure. Its label names the content. |

## Layout

- Put the result first. The main number or the conclusion is at the top of the
  first screen.
- Give unequal items unequal space. The main item can take a full row. Do
  not add or merge an item to fill a grid.
- Do not add a section that the user's content cannot fill.
- Do not set a fixed height on a box of text. Text grows on a phone.
- Put a wide table, code block, or diagram in a box that scrolls. The page
  does not scroll sideways.
- On the review page, a rail of review tools joins the right edge of the
  page. The rail takes the color of `body`, so a different color at that edge
  shows as a seam. Keep `html` and `body` one solid color. Put a gradient, an
  image, or a block of color on an inner element.

## Tables

- Align numbers to the end. Align text to the start.
- Give the table a caption or a heading. Give each header cell a `scope`.
- Show only the columns that answer the question. Sort by the column that
  answers the question.
- Keep a cell to a short phrase. Use one unit and one precision in a column.
- At 390 px, show three columns or fewer, or change each row to a card.

## Charts

- One chart answers one question.
- Start a bar at zero. Charts that the reader compares use one scale.
- Name the unit of each axis in the heading, on the axis or in the labels.
- Label the values that matter: the end of each bar, the last point and the
  extreme points of a line.
- No two labels overlap. A chart has a text summary or a table of its data.
- Label each series in text, at the end of its line or in a legend.
- In a React app, use the `Chart` component with `recharts`. In HTML, draw
  bars as HTML rows and a line as inline SVG.
- In HTML, if a script draws the chart again, give each bar, point, or box a
  `data-ac-part`, as rule 4 of `authoring.md` says.

## Rules for each kind

### Report

- The first screen has the finding as its heading, two to five key numbers,
  the conclusion in three sentences or fewer, and the next step.
- Each later section has a finding as its heading and the evidence for it.

### Dashboard

- Below the heading, write the period, the units, the comparison and the
  date of the data one time.
- Give the main number a wider panel and a larger size.
- One main chart follows. Tables with the detail come last.
- Controls that filter are in one row above the parts that they change. Each
  control works.

### Mockup

- If the product exists, use its colors, font and radius.
- Fill the mockup with content that looks real. Include a long name, a zero
  and a large number.
- For options, make one screen for each option. Name it for its trade-off.
- A phone mockup shows phone screens, with the app bar at the top and the tab
  bar or main action at the bottom.
- Link each main control to the screen that it opens.

### Deck

- One slide is one screen. A slide has one claim as its heading and one piece
  of evidence. The evidence fills the slide.
- A slide fits in a window of 1280 × 720 px with no scroll. If it does not
  fit, divide the slide.
- The first slide has the title, the presenter and the date. The last slide
  has the decision or the next steps.
- In HTML, follow the deck markup in `authoring.md`.

### Document

- Use one column of text at a comfortable line length.
- Give each `h2` an `id`. If there are more than five, start with a list of
  links to them.

## Check the design

`check` measures scroll, clipped text, overlap, contrast and the right edge.
Do not look for these in the images.

Open each image. Compare the artifact with the best product in its category.
Then look for these items, and name the screen and the element of each
finding:

1. At 1280 px, the largest item of each screen is the main item.
2. The hierarchy is clear when you read only the headings and the numbers.
3. Nothing looks unfinished: a raw browser control, a default font, an
   unstyled state, or a placeholder.
4. The spacing has one rhythm, and the edges of the sections align.
5. The page has a direction from the subject. A different subject cannot use
   it with no change.
6. At 390 px, the layout fits the phone and is not a stack of the 1280 px layout. No heading has one
   word on its last line.

Correct each finding. Then run the full check on the final files, as "Check"
in `SKILL.md` says, and publish.

Done when: each item holds on each screen at 1280 px and 390 px.
