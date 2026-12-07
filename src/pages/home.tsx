import { useState } from "react";

import { Button } from "../components/ui/button.tsx";
import { Card, CardDescription, CardTitle } from "../components/ui/card.tsx";
import { Dialog } from "../components/ui/dialog.tsx";
import { Input } from "../components/ui/input.tsx";
import { Tabs } from "../components/ui/tabs.tsx";
import { useStoredState } from "../lib/use-stored-state.ts";

export const Home = () => {
  const [name, setName] = useStoredState("name", "");
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Cafe Project</h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          A starting point for projects made by Manhattan Cafe.
        </p>
      </div>

      <Card>
        <CardTitle>Say hi</CardTitle>
        <CardDescription>Your name is saved in this browser.</CardDescription>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Input
              label="Name"
              placeholder="Who's there?"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <Button onClick={() => setOpen(true)} disabled={!name.trim()}>
            Greet me
          </Button>
        </div>
      </Card>

      <Card>
        <Tabs
          tabs={[
            { label: "Buttons", content: <ButtonRow /> },
            { label: "About", content: <p className="text-sm">Swap this page for the real app.</p> },
          ]}
        />
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} title={`Hi ${name.trim()}`}>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">Nice to meet you.</p>
        <div className="mt-6 flex justify-end">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
      </Dialog>
    </div>
  );
};

const ButtonRow = () => (
  <div className="flex flex-wrap gap-2">
    <Button>Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="danger">Danger</Button>
  </div>
);
