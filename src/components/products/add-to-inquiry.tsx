"use client";

import { Check, Plus } from "lucide-react";
import { useInquiry } from "@/lib/inquiry/inquiry-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AddToInquiry({
  slug,
  variant = "default",
  className,
}: {
  slug: string;
  variant?: "default" | "icon" | "wide";
  className?: string;
}) {
  const { has, toggle, hydrated } = useInquiry();
  const added = hydrated && has(slug);

  if (variant === "icon") {
    return (
      <Button
        type="button"
        variant={added ? "default" : "outline"}
        size="icon-sm"
        aria-label={added ? "Remove from inquiry" : "Add to inquiry"}
        aria-pressed={added}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggle(slug);
        }}
        className={cn(
          "size-9 rounded-full",
          added ? "" : "bg-background/95 hover:bg-background",
          className,
        )}
      >
        {added ? <Check className="size-4" /> : <Plus className="size-4" />}
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant={added ? "secondary" : "default"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      className={cn(
        variant === "wide" ? "h-11 w-full text-sm" : "h-10 px-4 text-sm",
        className,
      )}
    >
      {added ? (
        <>
          <Check className="size-4" />
          Added to inquiry
        </>
      ) : (
        <>
          <Plus className="size-4" />
          Add to inquiry
        </>
      )}
    </Button>
  );
}
