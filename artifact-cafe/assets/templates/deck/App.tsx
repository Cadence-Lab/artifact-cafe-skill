import type { ReactNode } from "react";

import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Screen, useScreen } from "@artifact-cafe/app";

import "./app.css";

const priorities = [
  { detail: "Open the pilot to all forty teams on the waiting list.", title: "Release the pilot" },
  {
    detail: "Talk to five teams in their first week and record the friction.",
    title: "Interview new teams",
  },
  {
    detail: "Cut the time from signup to the first shared report to one day.",
    title: "Shorten setup",
  },
];

const Slide = ({
  children,
  footer,
  number,
}: {
  children: ReactNode;
  footer: ReactNode;
  number: number;
}) => (
  <main className="mx-auto flex min-h-svh max-w-5xl flex-col px-6 py-10 sm:px-12">
    <div className="flex flex-1 flex-col justify-center gap-8 py-12">{children}</div>
    <footer className="text-muted-foreground flex items-center justify-between border-t pt-6 text-sm">
      <span className="tabular-nums">{number} / 2</span>
      {footer}
    </footer>
  </main>
);

const App = () => {
  const { go } = useScreen();
  return (
    <>
      <Screen id="opening" label="Opening">
        <Slide
          number={1}
          footer={
            <Button onClick={() => go("priorities")}>
              Next
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          }
        >
          <Badge variant="secondary">Quarterly review</Badge>
          <h1 className="font-heading max-w-3xl text-5xl font-medium tracking-tight text-balance sm:text-7xl">
            The pilot works. Now we open it to every team.
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg text-pretty">
            Six teams used the pilot for a month. Four shared a report in their first week.
          </p>
        </Slide>
      </Screen>
      <Screen id="priorities" label="Priorities">
        <Slide
          number={2}
          footer={
            <Button variant="outline" onClick={() => go("opening")}>
              <ArrowLeftIcon data-icon="inline-start" />
              Previous
            </Button>
          }
        >
          <h1 className="font-heading text-4xl font-medium tracking-tight text-balance sm:text-5xl">
            Three priorities for next quarter
          </h1>
          <ol className="grid gap-4 sm:grid-cols-3">
            {priorities.map((priority, index) => (
              <li key={priority.title}>
                <Card className="h-full">
                  <CardHeader className="gap-3">
                    <span className="font-heading text-primary text-4xl font-medium tabular-nums">
                      {index + 1}
                    </span>
                    <CardTitle className="text-lg">{priority.title}</CardTitle>
                    <CardDescription className="text-base">{priority.detail}</CardDescription>
                  </CardHeader>
                </Card>
              </li>
            ))}
          </ol>
        </Slide>
      </Screen>
    </>
  );
};

export default App;
