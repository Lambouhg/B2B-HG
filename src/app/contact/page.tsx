import type { Metadata } from "next";
import Image from "next/image";
import {
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { site } from "@/lib/content/site";
import { ContactForm } from "@/components/contact/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import { localBusinessSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Hoang Gia · Outdoor Furniture OEM Vietnam",
  },
  description:
    "Contact Hoang Gia Co., Ltd. — outdoor furniture manufacturer in Gia Lai, Vietnam. Sales engineers respond within one business day. WhatsApp, Zalo, email.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Hoang Gia · Outdoor Furniture OEM Vietnam",
    description:
      "Talk to our sales engineers. Office in Gia Lai, Vietnam. Responses within one business day.",
    url: "/contact",
  },
};

const salesContacts = [
  {
    name: "Dien Nguyen",
    role: "Co-founder · Sales (Europe)",
    email: "dien@hoanggia.de",
    phone: "+84 973 224 895",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Hoang Tran",
    role: "Co-founder · Sales (Americas & APAC)",
    email: "sales@hoanggia.de",
    phone: "+84 906 660 059",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
  },
];


export default function ContactPage() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />

      {/* Hero */}
      <section className="border-b border-border/60 bg-background">
        <div className="container-page grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <p className="eyebrow">Contact</p>
            <div className="hairline mt-3" />
            <h1 className="mt-6">
              Talk to a person
              <br />
              who builds furniture.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              For quotes, samples, factory visits, or design conversations —
              reach our co-founders directly. Responses within one business day.
            </p>
          </div>

          <div className="md:col-span-5 md:border-l md:border-border/70 md:pl-10">
            <ul className="space-y-5">
              <ContactRow
                icon={MapPin}
                label="Factory"
                value={
                  <>
                    <span className="block">{site.legalName}</span>
                    <span className="mt-1 block text-foreground/75">
                      {site.address.line}
                      <br />
                      {site.address.city}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {site.address.lineVi}, {site.address.cityVi}
                    </span>
                  </>
                }
              />
              <ContactRow
                icon={Mail}
                label="Sales"
                value={
                  <a
                    href={`mailto:${site.email}`}
                    className="underline-offset-2 hover:underline"
                  >
                    {site.email}
                  </a>
                }
              />
              <ContactRow
                icon={Phone}
                label="Phone"
                value={
                  <span className="space-x-3">
                    {site.phones.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p.replace(/\s/g, "")}`}
                        className="underline-offset-2 hover:underline"
                      >
                        {p}
                      </a>
                    ))}
                  </span>
                }
              />
              <ContactRow
                icon={MessageCircle}
                label="Chat"
                value={
                  <span className="space-x-3">
                    <a
                      href={site.socials.whatsapp}
                      className="underline-offset-2 hover:underline"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={site.socials.zalo}
                      className="underline-offset-2 hover:underline"
                    >
                      Zalo
                    </a>
                  </span>
                }
              />
              <ContactRow
                icon={Clock}
                label="Hours"
                value={
                  <>
                    Mon – Sat, 8:00 – 17:00 ICT
                    <span className="block text-xs text-muted-foreground">
                      (UTC+7) · Sundays by appointment
                    </span>
                  </>
                }
              />
              <ContactRow
                icon={Globe}
                label="Languages"
                value="Vietnamese · English · German · basic French"
              />
            </ul>
          </div>
        </div>
      </section>

      {/* Sales cards */}
      <section className="bg-background">
        <div className="container-page py-20 md:py-24">
          <p className="eyebrow">Sales team</p>
          <div className="hairline mt-3" />
          <h2 className="mt-6 font-serif text-3xl md:text-4xl">
            Who you will talk to.
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {salesContacts.map((c) => (
              <div
                key={c.name}
                className="flex items-start gap-5 rounded-md border border-border/70 bg-secondary/30 p-6 md:p-8"
              >
                <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-secondary">
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-xl text-foreground">
                    {c.name}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {c.role}
                  </p>
                  <p className="mt-4 text-sm">
                    <a
                      href={`mailto:${c.email}`}
                      className="text-foreground/85 underline-offset-2 hover:underline"
                    >
                      {c.email}
                    </a>
                  </p>
                  <p className="mt-1 text-sm">
                    <a
                      href={`tel:${c.phone.replace(/\s/g, "")}`}
                      className="text-foreground/85 underline-offset-2 hover:underline"
                    >
                      {c.phone}
                    </a>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-secondary/40">
        <div className="container-page py-20 md:py-24">
          <div className="grid gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <p className="eyebrow">Visit us</p>
              <div className="hairline mt-3" />
              <h2 className="mt-6 font-serif text-3xl">
                Gia Lai, Vietnam.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                Our facility sits in the Xuan An industrial cluster. Let us
                know your dates and we will arrange airport transport and a
                working lunch with the team.
              </p>
            </div>
            <div className="md:col-span-8">
              <div className="aspect-[16/9] overflow-hidden rounded-md border border-border/60 bg-background">
                <iframe
                  src={site.address.mapEmbed}
                  title="Hoang Gia Furniture — factory location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="size-full"
                  allowFullScreen
                />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                <a
                  href={site.address.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 underline-offset-2 hover:text-foreground hover:underline"
                >
                  Open on Google Maps
                </a>
                {" · "}
                <a
                  href={site.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 underline-offset-2 hover:text-foreground hover:underline"
                >
                  Get directions
                </a>
                {" · "}
                <span>
                  Plus Code{" "}
                  <span className="font-mono text-foreground/70">
                    {site.address.plusCode}
                  </span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-background">
        <div className="container-page grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5">
            <p className="eyebrow">Send a message</p>
            <div className="hairline mt-3" />
            <h2 className="mt-6 font-serif text-3xl">
              Not sure where to start?
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">
              Send the basics and we will figure out the right next step —
              quote, sample, design call, or factory visit.
            </p>
          </div>
          <div className="md:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <Icon className="mt-1 size-4 text-[color:var(--brass)]" />
      <div>
        <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {label}
        </p>
        <p className="mt-1 text-sm text-foreground/90">{value}</p>
      </div>
    </li>
  );
}
