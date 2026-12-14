import { CalendarBlankIcon, MapPinIcon, UsersIcon } from "@phosphor-icons/react";
import { useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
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
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Screen, useCafeData } from "@artifact-cafe/app";

import "./app.css";

const App = () => {
  const { error: readError, insert, records, status } = useCafeData<{ name: string }>("guests");
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const save = async () => {
    if (!name.trim() || saving) return;
    setSaving(true);
    setError("");
    try {
      await insert({ name: name.trim() });
      setName("");
    } catch {
      setError("Could not save your RSVP. Try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen id="rsvp" label="Guest list">
      <main className="mx-auto flex min-h-svh max-w-md flex-col justify-center gap-6 px-5 py-12">
        <header className="flex flex-col gap-3">
          <h1 className="font-heading text-4xl font-medium tracking-tight text-balance">
            Spring dinner for the team
          </h1>
          <ul className="text-muted-foreground flex flex-col gap-1.5">
            <li className="flex items-center gap-2">
              <CalendarBlankIcon />
              Friday 24 April, 7 pm
            </li>
            <li className="flex items-center gap-2">
              <MapPinIcon />
              The Garden Room, 18 Mill Lane
            </li>
          </ul>
        </header>
        <Card>
          <CardHeader>
            <CardTitle>Will you come?</CardTitle>
            <CardDescription>Add your name to the guest list.</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="flex flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                void save();
              }}
            >
              <Field data-invalid={Boolean(error)}>
                <FieldLabel htmlFor="guest-name">Your name</FieldLabel>
                <Input
                  id="guest-name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  aria-invalid={Boolean(error)}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
                <FieldError>{error}</FieldError>
              </Field>
              <Button type="submit" disabled={saving}>
                {saving && <Spinner data-icon="inline-start" />}
                Save my RSVP
              </Button>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Guests</CardTitle>
            <CardAction>
              <Badge variant="secondary" className="tabular-nums">
                {records.length}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            {status === "error" && (
              <p role="alert" className="text-destructive text-sm">
                {readError?.message ?? "Could not load the guest list."}
              </p>
            )}
            {status === "loading" && (
              <p className="text-muted-foreground flex items-center gap-2 text-sm">
                <Spinner />
                Loading the guest list
              </p>
            )}
            {status === "ready" &&
              (records.length ? (
                <ul className="flex flex-col gap-3">
                  {records.map((guest) => (
                    <li key={guest.id} className="flex items-center gap-3">
                      <Avatar size="sm">
                        <AvatarFallback>{guest.name.slice(0, 1).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      {guest.name}
                    </li>
                  ))}
                </ul>
              ) : (
                <Empty className="p-0">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <UsersIcon />
                    </EmptyMedia>
                    <EmptyTitle>No guests yet</EmptyTitle>
                    <EmptyDescription>Be the first to say yes.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              ))}
          </CardContent>
        </Card>
      </main>
    </Screen>
  );
};

export default App;
