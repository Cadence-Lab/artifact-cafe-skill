import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import type { ChartConfig } from "@/components/ui/chart";

import { Badge } from "@/components/ui/badge";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Separator } from "@/components/ui/separator";
import { Screen } from "@artifact-cafe/app";

import "./app.css";

const figures = [
  { label: "teams in the pilot", value: "6" },
  { label: "shared a report in week one", value: "4" },
  { label: "median days to first report", value: "2.5" },
];

const teams = [
  { days: 1, team: "Atlas" },
  { days: 2, team: "Beacon" },
  { days: 2, team: "Cedar" },
  { days: 3, team: "Delta" },
  { days: 6, team: "Ember" },
  { days: 8, team: "Fjord" },
];

const chartConfig = { days: { color: "var(--primary)", label: "Days" } } satisfies ChartConfig;

const App = () => (
  <Screen id="report" label="Report">
    <main className="px-5 py-16 sm:py-24">
      <article className="mx-auto flex max-w-2xl flex-col gap-10">
        <header className="flex flex-col gap-4">
          <Badge variant="secondary">Field report, March</Badge>
          <h1 className="font-heading text-4xl font-medium tracking-tight text-balance sm:text-5xl">
            What six teams learned in the pilot
          </h1>
          <p className="text-muted-foreground text-lg text-pretty">
            Most teams shared a report within days. The two slow teams stopped at the same step: the
            connection to their data source.
          </p>
        </header>
        <dl className="grid grid-cols-3 gap-4 border-y py-6">
          {figures.map((figure) => (
            <div key={figure.label} className="flex flex-col gap-1">
              <dt className="text-muted-foreground order-2 text-sm">{figure.label}</dt>
              <dd className="font-heading text-3xl font-medium tabular-nums">{figure.value}</dd>
            </div>
          ))}
        </dl>
        <section className="flex flex-col gap-4 leading-relaxed">
          <h2 className="font-heading text-2xl font-medium tracking-tight">Observations</h2>
          <p>
            Four teams finished onboarding on their first visit. They connected a spreadsheet, chose
            a starter report and shared it with their lead before the end of the day.
          </p>
          <figure className="flex flex-col gap-3">
            <ChartContainer config={chartConfig} className="aspect-auto h-56 w-full">
              <BarChart data={teams} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="team" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <Bar dataKey="days" fill="var(--color-days)" radius={4} />
              </BarChart>
            </ChartContainer>
            <figcaption className="text-muted-foreground text-sm">
              Days from signup to the first shared report, by team.
            </figcaption>
          </figure>
          <p>
            Ember and Fjord needed help to connect their warehouse. Both teams waited for an
            administrator to approve access.
          </p>
        </section>
        <Separator />
        <section className="flex flex-col gap-4 leading-relaxed">
          <h2 className="font-heading text-2xl font-medium tracking-tight">Next study</h2>
          <p>
            Test the revised connection flow with the next group. It asks for access at signup, so
            the approval runs while the team builds its first report.
          </p>
        </section>
      </article>
    </main>
  </Screen>
);

export default App;
