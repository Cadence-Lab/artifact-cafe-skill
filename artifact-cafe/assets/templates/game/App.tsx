import { ArrowCounterClockwiseIcon, CrosshairIcon } from "@phosphor-icons/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Screen } from "@artifact-cafe/app";

import "./app.css";

const SQUARES = 9;

const App = () => {
  const [target, setTarget] = useState(4);
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);

  const hit = () => {
    setScore(score + 1);
    setTarget((target + 1 + Math.floor(Math.random() * (SQUARES - 1))) % SQUARES);
  };
  const reset = () => {
    setScore(0);
    setMisses(0);
  };

  return (
    <Screen id="board" label="Target game">
      <main className="mx-auto flex min-h-svh max-w-sm flex-col justify-center gap-6 px-5 py-12">
        <header className="flex flex-col gap-1 text-center">
          <h1 className="font-heading text-3xl font-medium tracking-tight">Find the target</h1>
          <p className="text-muted-foreground">Hit the target before it moves. A miss costs you.</p>
        </header>
        <Card>
          <CardHeader>
            <CardTitle className="flex gap-6 tabular-nums" aria-live="polite">
              <span>Score {score}</span>
              <span className="text-muted-foreground">Misses {misses}</span>
            </CardTitle>
            <CardAction>
              <Button variant="ghost" size="sm" disabled={!score && !misses} onClick={reset}>
                <ArrowCounterClockwiseIcon data-icon="inline-start" />
                Reset
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-2">
            {Array.from({ length: SQUARES }, (_, square) => (
              <Button
                key={square}
                variant={square === target ? "default" : "outline"}
                aria-label={square === target ? "Target" : "Empty square"}
                className={cn(
                  "aspect-square h-auto",
                  square === target && "motion-safe:animate-in motion-safe:zoom-in-75",
                )}
                onClick={square === target ? hit : () => setMisses(misses + 1)}
              >
                {square === target && <CrosshairIcon className="size-8" />}
              </Button>
            ))}
          </CardContent>
        </Card>
      </main>
    </Screen>
  );
};

export default App;
