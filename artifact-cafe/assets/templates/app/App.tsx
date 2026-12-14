import { CheckCircleIcon, CircleIcon, ListChecksIcon, PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { Screen } from "@artifact-cafe/app";

import "./app.css";

interface Task {
  done: boolean;
  id: number;
  owner: string;
  title: string;
}

const firstTasks: Task[] = [
  { done: true, id: 1, owner: "Maya", title: "Confirm the launch date with support" },
  { done: false, id: 2, owner: "Theo", title: "Record the onboarding walkthrough" },
  { done: false, id: 3, owner: "Iris", title: "Send the pricing note to the first ten teams" },
];

const App = () => {
  const [tasks, setTasks] = useState(firstTasks);
  const [title, setTitle] = useState("");
  const done = tasks.filter((task) => task.done).length;

  const toggle = (id: number) =>
    setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));

  return (
    <Screen id="plan" label="Launch plan">
      <main className="mx-auto flex min-h-svh max-w-xl flex-col justify-center gap-6 px-5 py-12">
        <header className="flex flex-col gap-2">
          <Badge variant="secondary">Launch on 14 April</Badge>
          <h1 className="font-heading text-3xl font-medium tracking-tight text-balance">
            Launch plan
          </h1>
          <p className="text-muted-foreground">
            The last tasks before the pilot opens to all teams.
          </p>
        </header>
        <Card>
          <CardHeader>
            <CardTitle>Tasks</CardTitle>
            <CardDescription>
              {done} of {tasks.length} done
            </CardDescription>
            <CardAction>
              <Button
                variant="ghost"
                size="sm"
                disabled={done === 0}
                onClick={() => setTasks(tasks.filter((task) => !task.done))}
              >
                Clear done
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Progress value={tasks.length ? (done / tasks.length) * 100 : 0}>
              <ProgressLabel className="sr-only">Tasks done</ProgressLabel>
              <ProgressValue className="sr-only" />
            </Progress>
            {tasks.length ? (
              <ul className="flex flex-col gap-1">
                {tasks.map((task) => (
                  <Item key={task.id} render={<li />} variant="muted" size="sm">
                    <ItemContent>
                      <ItemTitle className={task.done ? "text-muted-foreground line-through" : ""}>
                        {task.title}
                      </ItemTitle>
                      <ItemDescription>{task.owner}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Mark "${task.title}" done`}
                        aria-pressed={task.done}
                        onClick={() => toggle(task.id)}
                      >
                        {task.done ? (
                          <CheckCircleIcon weight="fill" className="text-primary" />
                        ) : (
                          <CircleIcon />
                        )}
                      </Button>
                    </ItemActions>
                  </Item>
                ))}
              </ul>
            ) : (
              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <ListChecksIcon />
                  </EmptyMedia>
                  <EmptyTitle>All tasks are done</EmptyTitle>
                  <EmptyDescription>Add the next task below.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            )}
          </CardContent>
          <CardFooter>
            <form
              className="flex w-full gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                if (!title.trim()) return;
                setTasks([
                  ...tasks,
                  { done: false, id: Date.now(), owner: "You", title: title.trim() },
                ]);
                setTitle("");
              }}
            >
              <Input
                aria-label="New task"
                placeholder="Add a task"
                maxLength={120}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
              <Button type="submit">
                <PlusIcon data-icon="inline-start" />
                Add
              </Button>
            </form>
          </CardFooter>
        </Card>
      </main>
    </Screen>
  );
};

export default App;
