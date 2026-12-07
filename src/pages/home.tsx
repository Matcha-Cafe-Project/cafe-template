import { Button } from "@ui-sdk/react/button";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { XIcon } from "lucide-react";

import { Card } from "../components/card.tsx";
import { useStoredState } from "../lib/use-stored-state.ts";

export const Home = () => {
  const [name, setName] = useStoredState("name", "");

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Cafe Project</h1>
        <p className="mt-2 text-muted-foreground">
          A starting point for projects made by Manhattan Cafe.
        </p>
      </div>

      <Card className="flex flex-col gap-4">
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input placeholder="Who's there?" value={name} onValueChange={(value) => setName(value)} />
          <FieldDescription>Your name is saved in this browser.</FieldDescription>
        </Field>
        <Dialog>
          <DialogTrigger data-variant="solid" disabled={!name.trim()} className="self-start">
            Greet me
          </DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <div data-slot="stack">
              <DialogTitle>Hi {name.trim()}</DialogTitle>
              <DialogDescription>Nice to meet you.</DialogDescription>
            </div>
            <div data-slot="row">
              <DialogClose data-variant="solid">Thanks</DialogClose>
            </div>
            <DialogClose aria-label="Close">
              <XIcon aria-hidden="true" />
            </DialogClose>
          </DialogContent>
        </Dialog>
      </Card>

      <Card>
        <Tabs defaultValue="buttons">
          <TabsList aria-label="Examples">
            <TabsTab value="buttons">Buttons</TabsTab>
            <TabsTab value="about">About</TabsTab>
          </TabsList>
          <TabsPanel value="buttons" className="flex flex-wrap gap-2 pt-4">
            <Button data-variant="solid">Solid</Button>
            <Button>Default</Button>
            <Button data-variant="destructive">Destructive</Button>
          </TabsPanel>
          <TabsPanel value="about" className="pt-4">
            Swap this page for the real app.
          </TabsPanel>
        </Tabs>
      </Card>
    </div>
  );
};
