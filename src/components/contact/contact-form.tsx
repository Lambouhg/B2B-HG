"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Send } from "lucide-react";
import { submitContactMessage } from "@/lib/forms/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const [state, action] = useActionState(submitContactMessage, null);

  if (state?.ok) {
    return (
      <div className="rounded-md border border-border/70 bg-background p-8 text-center">
        <p className="font-serif text-xl text-foreground">Message sent.</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {state.message}
        </p>
      </div>
    );
  }

  const err = !state?.ok ? state?.fieldErrors : undefined;

  return (
    <form action={action} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Your name" required error={err?.name} />
        <Field
          name="email"
          label="Email"
          type="email"
          required
          error={err?.email}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="company" label="Company" />
        <Field name="subject" label="Subject" />
      </div>

      <div>
        <Label htmlFor="message">
          Message <span className="text-muted-foreground">*</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={err?.message ? "true" : undefined}
          className={cn("mt-2", err?.message && "border-destructive")}
        />
        {err?.message && (
          <p className="mt-1 text-xs text-destructive">{err.message}</p>
        )}
      </div>

      {state && !state.ok && (
        <p className="text-sm text-destructive">{state.message}</p>
      )}

      <SubmitButton />
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <Label htmlFor={name}>
        {label}
        {required && <span className="ml-0.5 text-muted-foreground">*</span>}
      </Label>
      <Input
        id={name}
        name={name}
        type={type}
        required={required}
        aria-invalid={error ? "true" : undefined}
        className={cn("mt-2", error && "border-destructive")}
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="h-11 w-full text-sm sm:w-auto sm:px-7"
    >
      {pending ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          Sending…
        </>
      ) : (
        <>
          <Send className="size-4" />
          Send message
        </>
      )}
    </Button>
  );
}
