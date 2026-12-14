import { useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import type { ChartConfig } from "@/components/ui/chart";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import { Screen } from "@artifact-cafe/app";

import "./app.css";

const statuses = ["On track", "At risk", "Done"] as const;
type Status = (typeof statuses)[number];

const projects: { due: string; name: string; owner: string; status: Status }[] = [
  { due: "12 Apr", name: "Pilot rollout", owner: "Maya Chen", status: "On track" },
  { due: "18 Apr", name: "Billing migration", owner: "Theo Park", status: "At risk" },
  { due: "22 Apr", name: "Support handbook", owner: "Iris Novak", status: "On track" },
  { due: "2 Apr", name: "Customer research", owner: "Sam Ortiz", status: "Done" },
  { due: "29 Mar", name: "Pricing page", owner: "Lena Fox", status: "Done" },
];

const weeks = [
  { closed: 3, week: "W1" },
  { closed: 5, week: "W2" },
  { closed: 4, week: "W3" },
  { closed: 7, week: "W4" },
  { closed: 6, week: "W5" },
  { closed: 9, week: "W6" },
];

const chartConfig = {
  closed: { color: "var(--primary)", label: "Tasks closed" },
} satisfies ChartConfig;

const count = (status: Status) => projects.filter((project) => project.status === status).length;
const figures = [
  { label: "Active projects", value: projects.length - count("Done") },
  { label: "At risk", value: count("At risk") },
  { label: "Done this month", value: count("Done") },
];

const statusDot = {
  "At risk": "bg-destructive",
  Done: "bg-muted-foreground",
  "On track": "bg-primary",
} as const;

const App = () => {
  const [filter, setFilter] = useState("All");
  const rows = projects.filter((project) => filter === "All" || project.status === filter);

  return (
    <Screen id="projects" label="Projects">
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10">
        <header className="flex flex-col gap-1">
          <h1 className="font-heading text-2xl font-medium tracking-tight">Projects</h1>
          <p className="text-muted-foreground text-sm">
            Status of the spring release, updated each Monday.
          </p>
        </header>
        <div className="grid gap-4 sm:grid-cols-3">
          {figures.map((figure) => (
            <Card key={figure.label} size="sm">
              <CardHeader>
                <CardDescription>{figure.label}</CardDescription>
                <CardTitle className="font-heading text-3xl tabular-nums">{figure.value}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Tasks closed</CardTitle>
            <CardDescription>Each week of the release</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="aspect-auto h-52 w-full">
              <AreaChart data={weeks} accessibilityLayer margin={{ left: 12, right: 12 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                <Area
                  dataKey="closed"
                  type="natural"
                  fill="var(--color-closed)"
                  fillOpacity={0.15}
                  stroke="var(--color-closed)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>All projects</CardTitle>
            <CardDescription>
              {rows.length} of {projects.length} shown
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <ToggleGroup
              aria-label="Status"
              className="flex-wrap"
              variant="outline"
              size="sm"
              value={[filter]}
              onValueChange={(value) => value[0] && setFilter(value[0])}
            >
              {(["All", ...statuses] as const).map((status) => (
                <ToggleGroupItem key={status} value={status}>
                  {status}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead className="hidden sm:table-cell">Owner</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Due</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((project) => (
                  <TableRow key={project.name}>
                    <TableCell className="font-medium">{project.name}</TableCell>
                    <TableCell className="text-muted-foreground hidden sm:table-cell">
                      {project.owner}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        <span className={cn("size-1.5 rounded-full", statusDot[project.status])} />
                        {project.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{project.due}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </Screen>
  );
};

export default App;
