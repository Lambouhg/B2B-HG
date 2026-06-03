"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Send } from "lucide-react";
import { submitOemInquiry } from "@/lib/forms/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function OemForm() {
  const [state, action] = useActionState(submitOemInquiry, null);

  if (state?.ok) {
    return (
      <div className="rounded-md border border-border/70 bg-background p-8 text-center">
        <p className="font-serif text-xl text-foreground">
          Brief received.
        </p>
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
        <Field
          name="brand"
          label="Brand or company"
          required
          error={err?.brand}
        />
        <Field
          name="country"
          label="Country"
          required
          error={err?.country}
        />
      </div>

      <Field
        name="productType"
        label="What are you sourcing?"
        placeholder="e.g. dining sets, sun loungers, full outdoor program…"
        required
        error={err?.productType}
      />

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

      <div>
        <Label htmlFor="message">Tell us about the project (optional)</Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Quantities, timing, target markets, references you like…"
          className="mt-2"
        />
      </div>

      {state && !state.ok && (
        <p className="text-sm text-destructive">{state.message}</p>
      )}

      <SubmitButton />

      <p className="text-xs text-muted-foreground">
        By submitting, you consent to be contacted about your project. No
        marketing list, no resale of contact details.
      </p>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  required,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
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
        placeholder={placeholder}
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
          Send brief
        </>
      )}
    </Button>
  );
}
