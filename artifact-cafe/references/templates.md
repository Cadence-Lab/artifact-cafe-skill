# Start a draft from a template

Use `write_draft` with `template` to start a draft. The matching CLI command is
`artifact-cafe template [dir] --kind <kind>`.

| Kind | Starting point |
| --- | --- |
| `html` | A static page |
| `app` | One React screen |
| `deck` | A presentation with two linked screens |
| `report` | A report with an article and sections |
| `dashboard` | Key numbers, a chart, and a table with a status filter |
| `game` | A game with a target and score |
| `form` | An RSVP form with a guest collection |

Choose `editorial`, `plain`, `poster`, `technical`, or `warm` for the look.
Set `look` in the draft call, or pass `--look` to the CLI.
The form template permits readers to add guests and see their names.

The app templates use shadcn components from `@/components/ui`. The dashboard and the report also have a chart.
For an app template, the look writes `components.json` with the style, and `app.css` with a base color, a theme, and the fonts.
`App.tsx` imports the font packages. Without a look, the app uses `plain`.
Change these values when the subject asks for a different direction. See [Components and looks](apps.md#components-and-looks).
