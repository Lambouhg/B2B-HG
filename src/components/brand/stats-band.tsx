import { BRAND } from "@/lib/brand";

export type Stat = {
  value: string;
  label: string;
};

/**
 * StatsBand — full-width yellow panel with black serif numbers.
 *
 * The "brand moment" of a page: a single bold yellow strip in the page
 * flow, hard-cut against the cream body. Use sparingly (max once per
 * page) — its impact comes from being a singular interruption.
 *
 * Pattern: Lufthansa / Caterpillar / DHL.
 */
export function StatsBand({
  stats,
  caption,
}: {
  stats: readonly Stat[];
  caption?: string;
}) {
  return (
    <section style={{ backgroundColor: BRAND.yellow, color: BRAND.ink }}>
      <div className="container-page py-16 md:py-20">
        {caption && (
          <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.22em]">
            {caption}
          </p>
        )}
        <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={
                i > 0
                  ? "text-center md:border-l md:pl-8 md:text-left"
                  : "text-center md:text-left"
              }
              style={{ borderColor: "rgba(17,17,17,0.18)" }}
            >
              <div className="font-serif text-5xl font-semibold leading-none md:text-6xl">
                {s.value}
              </div>
              <div className="mt-3 text-xs font-semibold uppercase tracking-[0.2em]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
