import { Gauge, Leaf, ShieldCheck, Ship, Wrench } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Audited quality",
    body: "FSC, BSCI, ISO 9001 and TÜV-tested processes — every container loaded against a documented checklist.",
  },
  {
    icon: Leaf,
    title: "Responsibly sourced",
    body: "FSC chain-of-custody for our wood streams, with growing share of recycled aluminum and polyester resin.",
  },
  {
    icon: Wrench,
    title: "Custom by default",
    body: "In-house design, engineering and tooling teams. ODM-ready or co-developed with your studio.",
  },
  {
    icon: Gauge,
    title: "Value engineering",
    body: "Material substitutions, tooling optimizations, and packaging redesigns that hold quality while hitting your target retail price.",
  },
  {
    icon: Ship,
    title: "Global logistics",
    body: "60–80 containers per month, with documented experience shipping to forty countries.",
  },
];

export function WhyUs() {
  return (
    <section className="bg-secondary/40">
      <div className="container-page py-24 md:py-32">
        <div className="max-w-xl">
          <p className="eyebrow">Why Hoang Gia</p>
          <div className="hairline mt-3" />
          <h2 className="mt-6">A partner, not a supplier.</h2>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {pillars.map((p) => (
            <div key={p.title} className="border-t border-border/70 pt-6">
              <p.icon className="size-5 text-[color:var(--brass)]" />
              <h3 className="mt-5 font-serif text-xl text-foreground">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
