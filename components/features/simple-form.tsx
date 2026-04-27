"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Field = {
  name: string;
  label: string;
  type?: "text" | "number" | "datetime-local";
  placeholder?: string;
};

export function SimpleForm({
  title,
  fields,
  endpoint,
  initialState,
  transform
}: {
  title: string;
  fields: Field[];
  endpoint: string;
  initialState: Record<string, string>;
  transform?: (state: Record<string, string>) => unknown;
}) {
  const [state, setState] = useState(initialState);
  const [message, setMessage] = useState("");

  async function onSubmit() {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(transform ? transform(state) : state)
    });
    const data = await response.json();
    setMessage(data.message || "Saved");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <Label>{field.label}</Label>
            <Input
              type={field.type ?? "text"}
              placeholder={field.placeholder}
              value={state[field.name] ?? ""}
              onChange={(e) => setState({ ...state, [field.name]: e.target.value })}
            />
          </div>
        ))}
        {"notes" in state && (
          <div className="space-y-2 md:col-span-2">
            <Label>Notes</Label>
            <Textarea value={state.notes} onChange={(e) => setState({ ...state, notes: e.target.value })} />
          </div>
        )}
        <div className="md:col-span-2 flex items-center justify-between">
          <p className="text-sm text-slate-500">{message || "Submitted data goes into the current demo user pipeline immediately."}</p>
          <Button onClick={onSubmit}>Submit</Button>
        </div>
      </CardContent>
    </Card>
  );
}
