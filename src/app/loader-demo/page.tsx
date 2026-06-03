import type { Metadata } from "next";
import { BrandLoader } from "@/components/ui/brand-loader";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Loader demo",
  description: "Internal preview of the BrandLoader variants.",
};

export default function LoaderDemoPage() {
  return (
    <>
      <section className="bg-background">
        <div className="container-page py-16">
          <p className="eyebrow">Internal</p>
          <h1 className="mt-4 font-serif">BrandLoader variants</h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground">
            Three sizes of the shared HG-shield loader. The yellow fill rises
            from the bottom and drains back, while the ink &ldquo;HG&rdquo;
            wordmark sits on top.
          </p>
        </div>
      </section>

      {/* Fullscreen — shown inline here as a panel for preview */}
      <section className="bg-background">
        <div className="container-page py-10">
          <Header
            title="Fullscreen"
            note="Used by app/loading.tsx as the global Suspense fallback. Covers the viewport on a #111 ink background."
          />
          <div
            className="relative mt-6 h-[60vh] overflow-hidden rounded-md"
            style={{ backgroundColor: BRAND.ink }}
          >
            {/*
             * BrandLoader is normally `fixed inset-0`. Here we override
             * with a containing block so we can preview it inline.
             */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-7 text-white">
              <Preview size={96} dark />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40">
        <div className="container-page py-16">
          <Header
            title="Section"
            note="Used by per-route loading.tsx files (e.g. app/products/loading.tsx). Lives in the page flow on a light background."
          />
          <div className="mt-6 rounded-md border border-border/70 bg-background">
            <BrandLoader variant="section" label="Loading catalog" />
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-page py-16">
          <Header
            title="Compact"
            note="Inline glyph next to text. Suitable for status lines, dropdowns updating, etc."
          />
          <div className="mt-6 flex flex-col gap-3 rounded-md border border-border/70 bg-secondary/30 p-6 text-sm">
            <p className="inline-flex items-center gap-3">
              <BrandLoader variant="compact" /> Updating MOQ for selected SKUs…
            </p>
            <p className="inline-flex items-center gap-3">
              <BrandLoader variant="compact" /> Fetching latest lead times…
            </p>
            <p className="inline-flex items-center gap-3">
              <BrandLoader variant="compact" /> Recalculating shipping options…
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function Header({ title, note }: { title: string; note: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{title}</p>
      <div className="hairline mt-3" />
      <p className="mt-4 text-sm text-muted-foreground">{note}</p>
    </div>
  );
}

function Preview({ size, dark }: { size: number; dark?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-7">
      <BrandLoader variant="compact" className={dark ? "text-white" : ""} />
      <div style={{ width: size, height: (size * 56) / 60 }}>
        {/* Re-render at requested size via a wrapping BrandLoader section */}
        <BrandLoader variant="compact" />
      </div>
      <p
        className={`text-[11px] uppercase tracking-[0.32em] ${
          dark ? "text-white/70" : "text-muted-foreground"
        }`}
      >
        Fullscreen variant
      </p>
    </div>
  );
}
