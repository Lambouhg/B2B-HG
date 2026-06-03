"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ClipboardList, Trash2, X } from "lucide-react";
import { useInquiry } from "@/lib/inquiry/inquiry-context";
import { getProductBySlug } from "@/lib/content/products-data";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";

export function InquiryDrawer() {
  const { slugs, hydrated, count, remove, clear } = useInquiry();
  const [open, setOpen] = useState(false);

  // Hide entirely before hydration and when empty (no FOUC, no clutter)
  if (!hydrated || count === 0) return null;

  const items = slugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<ReturnType<typeof getProductBySlug>> =>
      Boolean(p),
    );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            size="lg"
            className="fixed bottom-6 right-6 z-40 h-12 gap-2 rounded-full px-5 shadow-lg shadow-foreground/15 md:bottom-8 md:right-8"
            aria-label={`Open inquiry list (${count} item${count === 1 ? "" : "s"})`}
          >
            <ClipboardList className="size-4" />
            <span className="text-sm">Inquiry</span>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-background/20 px-2 text-xs font-medium">
              {count}
            </span>
          </Button>
        }
      />
      <SheetContent
        side="right"
        className="flex w-[92vw] flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border/70 px-6 py-5">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-serif text-xl">
              Your inquiry list
            </SheetTitle>
            <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {count} item{count === 1 ? "" : "s"}
            </span>
          </div>
        </SheetHeader>

        <ul className="flex-1 divide-y divide-border/70 overflow-y-auto">
          {items.map((p) => (
            <li key={p.slug} className="flex items-start gap-4 px-6 py-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-secondary">
                <Image
                  src={p.cover}
                  alt={p.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/products/${p.category}/${p.slug}`}
                  onClick={() => setOpen(false)}
                  className="block font-serif text-base leading-tight text-foreground hover:underline"
                >
                  {p.name}
                </Link>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
                  {p.materials.join(" · ")} · MOQ {p.moq}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  Lead time {p.leadTimeWeeks} weeks
                </p>
              </div>
              <button
                type="button"
                onClick={() => remove(p.slug)}
                className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label={`Remove ${p.name}`}
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>

        <div className="border-t border-border/70 bg-secondary/40 px-6 py-5">
          <ButtonLink
            href="/request-quote"
            onClick={() => setOpen(false)}
            className="h-11 w-full text-sm"
          >
            Continue to quote request
            <ArrowRight className="ml-1 size-4" />
          </ButtonLink>
          <button
            type="button"
            onClick={() => {
              clear();
              setOpen(false);
            }}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <Trash2 className="size-3.5" />
            Clear inquiry list
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
