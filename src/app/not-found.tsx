import Link from "next/link";
import { ArrowRight, MoveLeft } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { HgShield } from "@/components/site/logo";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata = {
  title: "Page not found",
  description: "This page wandered off the map.",
};

export default function NotFound() {
  return (
    <section
      className="relative isolate flex min-h-[80vh] items-center overflow-hidden"
      style={{ backgroundColor: BRAND.ink, color: "#fff" }}
    >
      <div
        className="absolute top-0 left-0 h-1 w-full"
        style={{ backgroundColor: BRAND.yellow }}
        aria-hidden="true"
      />

      <div className="container-page grid items-center gap-12 py-24 md:grid-cols-12 md:py-32">
        <div className="md:col-span-3 flex md:justify-start">
          <HgShield size={120} />
        </div>

        <div className="md:col-span-9 md:pl-4">
          <p
            className="text-xs font-semibold uppercase tracking-[0.22em]"
            style={{ color: BRAND.yellow }}
          >
            404 · Page not found
          </p>
          <h1 className="mt-5 font-serif text-white">
            This page wandered
            <br />
            off the map.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75">
            The link may have moved, or the page is no longer published. Head
            back to the collections, or talk to our sales team if you were
            looking for something specific.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/" className="h-12 px-7 text-sm font-semibold">
              <MoveLeft className="mr-1 size-4" />
              Back to home
            </ButtonLink>
            <ButtonLink
              href="/products"
              variant="outline"
              className="h-12 border-white/25 bg-transparent px-7 text-sm text-white hover:bg-white/10 hover:text-white"
            >
              Browse collections
              <ArrowRight className="ml-1 size-4" />
            </ButtonLink>
          </div>

          <p className="mt-10 text-xs text-white/55">
            Or reach out directly —{" "}
            <Link
              href="/contact"
              className="underline-offset-2 hover:text-white hover:underline"
            >
              contact our sales team
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
