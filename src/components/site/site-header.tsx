"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { nav } from "@/lib/content/site";
import { BRAND } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/**
 * SiteHeader — sticky dark chrome.
 *
 * Color strategy:
 *  - Body background + logo → BRAND identity (immutable across themes)
 *  - Nav hover + CTA button → theme tokens (`var(--brass)`, `bg-primary`)
 *    so they shift if the theme changes.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-white/10 backdrop-blur"
      style={{ backgroundColor: `${BRAND.ink}f0` }}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Logo variant="inverted" />

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-sm tracking-wide text-white/80 transition-colors duration-200 hover:text-[color:var(--brass)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <ButtonLink
            href="/download-catalog"
            variant="ghost"
            className="h-9 px-3 text-sm text-white/80 hover:bg-white/10 hover:text-white"
          >
            Catalog
          </ButtonLink>
          <ButtonLink
            href="/request-quote"
            className="h-9 px-4 text-sm font-semibold"
          >
            Request a Quote
          </ButtonLink>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-white hover:bg-white/10 hover:text-white"
                aria-label="Open navigation"
              >
                <Menu className="size-5" />
              </Button>
            }
          />
          <SheetContent
            side="right"
            className="w-[88vw] max-w-sm border-l border-white/10 p-0 text-white"
            style={{ backgroundColor: BRAND.ink }}
          >
            <SheetHeader className="border-b border-white/10 px-6 py-5">
              <div className="flex items-center justify-between">
                <SheetTitle>
                  <Logo variant="inverted" shieldSize={30} />
                </SheetTitle>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md p-1.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </button>
              </div>
            </SheetHeader>

            <nav className="mt-4 flex flex-col gap-1 px-4">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-base text-white/90 transition-colors hover:bg-white/10 hover:text-[color:var(--brass)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 flex flex-col gap-2 px-4 pb-6">
              <ButtonLink
                href="/download-catalog"
                variant="outline"
                onClick={() => setOpen(false)}
                className="h-11 border-white/25 bg-transparent text-sm text-white hover:bg-white/10 hover:text-white"
              >
                Download Catalog
              </ButtonLink>
              <ButtonLink
                href="/request-quote"
                onClick={() => setOpen(false)}
                className="h-11 text-sm font-semibold"
              >
                Request a Quote
              </ButtonLink>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
