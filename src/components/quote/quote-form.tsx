"use client";

import Image from "next/image";
import Link from "next/link";
import {
  type ChangeEvent,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Factory,
  Hotel,
  Loader2,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import {
  type ProjectType,
  submitQuoteRequest,
} from "@/lib/forms/actions";
import {
  getProductBySlug,
  products,
} from "@/lib/content/products-data";
import { categories } from "@/lib/content/categories";
import { useInquiry } from "@/lib/inquiry/inquiry-context";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

const TOTAL_STEPS = 4;
const STEP_LABELS = ["Project type", "Products", "Volume & timing", "Contact"];

type FormState = {
  projectType: ProjectType | "";
  productSlugs: string[];
  customRequirement: string;
  estimatedQuantity: string;
  targetTiming: string;
  shippingDestination: string;
  incoterms: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  website: string;
  message: string;
};

const initialState: FormState = {
  projectType: "",
  productSlugs: [],
  customRequirement: "",
  estimatedQuantity: "",
  targetTiming: "",
  shippingDestination: "",
  incoterms: "",
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  country: "",
  website: "",
  message: "",
};

const PROJECT_TYPES: {
  id: ProjectType;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "distributor",
    title: "Distributor",
    desc: "Building a private-label or co-branded outdoor program for retail.",
    icon: Building2,
  },
  {
    id: "hospitality",
    title: "Hospitality buyer",
    desc: "Procurement for hotels, resorts, restaurants, or vacation rentals.",
    icon: Hotel,
  },
  {
    id: "oem-brand",
    title: "OEM brand",
    desc: "Existing brand extending into outdoor, or sourcing for a new line.",
    icon: Factory,
  },
  {
    id: "end-buyer",
    title: "Large project / end buyer",
    desc: "One-off villa, estate, or institutional order at scale.",
    icon: Sparkles,
  },
];

const QUANTITY_OPTIONS = [
  { value: "<50", label: "Under 50 units" },
  { value: "50-200", label: "50 – 200 units" },
  { value: "200-1000", label: "200 – 1,000 units" },
  { value: "1000+", label: "1,000+ units" },
];

const TIMING_OPTIONS = [
  { value: "<3mo", label: "Within 3 months" },
  { value: "3-6mo", label: "3 – 6 months" },
  { value: "6-12mo", label: "6 – 12 months" },
  { value: "exploring", label: "Just exploring" },
];

const INCOTERMS_OPTIONS = [
  { value: "FOB", label: "FOB" },
  { value: "CIF", label: "CIF" },
  { value: "DDP", label: "DDP" },
  { value: "EXW", label: "EXW" },
  { value: "unsure", label: "Not sure yet" },
];

export function QuoteForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [pending, startTransition] = useTransition();
  const {
    slugs: inquirySlugs,
    hydrated,
    remove: removeFromInquiry,
  } = useInquiry();

  // Pre-fill products from inquiry list on hydration
  useEffect(() => {
    if (
      hydrated &&
      data.productSlugs.length === 0 &&
      inquirySlugs.length > 0
    ) {
      setData((d) => ({ ...d, productSlugs: [...inquirySlugs] }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  function patch(key: keyof FormState, value: string | string[]) {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) {
      setErrors((e) => {
        const { [key]: _omit, ...rest } = e;
        return rest;
      });
    }
  }

  function validateStep(s: number): Record<string, string> {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!data.projectType) e.projectType = "Choose a project type";
    } else if (s === 1) {
      if (
        data.productSlugs.length === 0 &&
        data.customRequirement.trim().length === 0
      )
        e.products =
          "Pick at least one product, or describe a custom requirement";
    } else if (s === 2) {
      if (!data.estimatedQuantity) e.estimatedQuantity = "Required";
      if (!data.targetTiming) e.targetTiming = "Required";
      if (!data.shippingDestination.trim())
        e.shippingDestination = "Required";
      if (!data.incoterms) e.incoterms = "Required";
    } else if (s === 3) {
      if (!data.companyName.trim()) e.companyName = "Required";
      if (!data.contactName.trim()) e.contactName = "Required";
      if (!data.email.trim()) e.email = "Required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        e.email = "Invalid email";
      if (!data.country.trim()) e.country = "Required";
    }
    return e;
  }

  function next() {
    const e = validateStep(step);
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    setErrors({});
    setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function back() {
    setErrors({});
    setStep((s) => Math.max(0, s - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submit() {
    const e = validateStep(3);
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    startTransition(async () => {
      const fd = new FormData();
      Object.entries(data).forEach(([k, v]) => {
        if (Array.isArray(v)) fd.append(k, v.join(","));
        else fd.append(k, String(v ?? ""));
      });
      const res = await submitQuoteRequest(null, fd);
      setResult(res);
      if (!res.ok && res.fieldErrors) {
        setErrors(res.fieldErrors);
        // jump to first invalid step
        const order: Record<string, number> = {
          projectType: 0,
          products: 1,
          estimatedQuantity: 2,
          targetTiming: 2,
          shippingDestination: 2,
          incoterms: 2,
          companyName: 3,
          contactName: 3,
          email: 3,
          country: 3,
        };
        const firstBad = Object.keys(res.fieldErrors)[0];
        if (firstBad in order) setStep(order[firstBad]);
      }
    });
  }

  if (result?.ok) {
    return <ThankYou message={result.message} />;
  }

  return (
    <div className="rounded-md border border-border/70 bg-background p-6 md:p-10">
      <StepProgress current={step} />

      <div className="mt-10">
        {step === 0 && (
          <StepType data={data} patch={patch} error={errors.projectType} />
        )}
        {step === 1 && (
          <StepProducts
            data={data}
            patch={patch}
            removeFromInquiry={removeFromInquiry}
            error={errors.products}
          />
        )}
        {step === 2 && (
          <StepVolume data={data} patch={patch} errors={errors} />
        )}
        {step === 3 && (
          <StepContact data={data} patch={patch} errors={errors} />
        )}
      </div>

      {result && !result.ok && (
        <p className="mt-6 text-sm text-destructive">{result.message}</p>
      )}

      <Nav
        step={step}
        pending={pending}
        onBack={back}
        onNext={next}
        onSubmit={submit}
      />
    </div>
  );
}

/* ---------- Step Progress ---------- */

function StepProgress({ current }: { current: number }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "h-1.5 w-full rounded-full transition-colors",
                i <= current ? "bg-primary" : "bg-border",
              )}
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground/70">
          Step {current + 1} of {TOTAL_STEPS}
        </p>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {STEP_LABELS[current]}
        </p>
      </div>
    </div>
  );
}

/* ---------- Step 1: Project type ---------- */

function StepType({
  data,
  patch,
  error,
}: {
  data: FormState;
  patch: (k: keyof FormState, v: string) => void;
  error?: string;
}) {
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl">
        What kind of project is this?
      </h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Helps us route your brief to the right team and tailor lead-time
        estimates.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {PROJECT_TYPES.map((p) => {
          const selected = data.projectType === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => patch("projectType", p.id)}
              className={cn(
                "group relative flex flex-col items-start gap-3 rounded-md border-2 p-5 text-left transition-all",
                selected
                  ? "bg-secondary/30"
                  : "border-border bg-background hover:border-foreground/30 hover:bg-secondary/20",
              )}
              style={selected ? { borderColor: BRAND.yellow } : undefined}
            >
              <div
                className="flex size-9 items-center justify-center rounded-md"
                style={{
                  backgroundColor: selected ? BRAND.yellow : "transparent",
                  border: selected
                    ? `1px solid ${BRAND.yellow}`
                    : "1px solid var(--border)",
                  color: selected ? BRAND.ink : "var(--foreground)",
                }}
              >
                <p.icon className="size-4" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-foreground">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </div>
              {selected && (
                <CheckCircle2
                  className="absolute right-4 top-4 size-5"
                  style={{ color: BRAND.ink, fill: BRAND.yellow }}
                />
              )}
            </button>
          );
        })}
      </div>

      {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
    </div>
  );
}

/* ---------- Step 2: Products ---------- */

function StepProducts({
  data,
  patch,
  removeFromInquiry,
  error,
}: {
  data: FormState;
  patch: (k: keyof FormState, v: string | string[]) => void;
  removeFromInquiry: (slug: string) => void;
  error?: string;
}) {
  const selectedProducts = useMemo(
    () =>
      data.productSlugs
        .map((s) => getProductBySlug(s))
        .filter((p): p is NonNullable<ReturnType<typeof getProductBySlug>> =>
          Boolean(p),
        ),
    [data.productSlugs],
  );

  function onSelectAdd(e: ChangeEvent<HTMLSelectElement>) {
    const slug = e.target.value;
    if (!slug) return;
    if (!data.productSlugs.includes(slug)) {
      patch("productSlugs", [...data.productSlugs, slug]);
    }
    e.target.value = "";
  }

  function removeProduct(slug: string) {
    patch(
      "productSlugs",
      data.productSlugs.filter((s) => s !== slug),
    );
    removeFromInquiry(slug);
  }

  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl">
        Which products are you interested in?
      </h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Pre-filled from your inquiry list. Add more from the catalog, or
        describe a custom requirement below.
      </p>

      {selectedProducts.length > 0 ? (
        <ul className="mt-8 divide-y divide-border/70 overflow-hidden rounded-md border border-border/70">
          {selectedProducts.map((p) => (
            <li
              key={p.slug}
              className="flex items-center gap-4 bg-background px-4 py-3"
            >
              <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-secondary">
                <Image
                  src={p.cover}
                  alt={p.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-serif text-base text-foreground">
                  {p.name}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                  {p.materials.join(" · ")} · MOQ {p.moq} · {p.leadTimeWeeks}{" "}
                  wks
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeProduct(p.slug)}
                className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label={`Remove ${p.name}`}
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-md border border-dashed border-border bg-secondary/20 p-6 text-center">
          <p className="text-sm text-muted-foreground">
            No products selected yet.
          </p>
          <Link
            href="/products"
            className="mt-2 inline-block text-sm font-medium text-foreground underline-offset-2 hover:underline"
          >
            Browse the catalog →
          </Link>
        </div>
      )}

      <div className="mt-6">
        <Label htmlFor="add-product">Add another product</Label>
        <select
          id="add-product"
          onChange={onSelectAdd}
          defaultValue=""
          className="mt-2 block h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
        >
          <option value="" disabled>
            Select a product…
          </option>
          {categories.map((c) => (
            <optgroup key={c.slug} label={c.name}>
              {products
                .filter((p) => p.category === c.slug)
                .map((p) => (
                  <option
                    key={p.slug}
                    value={p.slug}
                    disabled={data.productSlugs.includes(p.slug)}
                  >
                    {p.name}
                    {data.productSlugs.includes(p.slug) ? " · added" : ""}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="mt-6">
        <Label htmlFor="customRequirement">
          Custom requirement{" "}
          <span className="text-muted-foreground">(optional)</span>
        </Label>
        <Textarea
          id="customRequirement"
          name="customRequirement"
          rows={4}
          value={data.customRequirement}
          onChange={(e) => patch("customRequirement", e.target.value)}
          placeholder="If you need something not in the catalog, describe it here — materials, dimensions, finish, references…"
          className="mt-2"
        />
      </div>

      {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
    </div>
  );
}

/* ---------- Step 3: Volume & timing ---------- */

function StepVolume({
  data,
  patch,
  errors,
}: {
  data: FormState;
  patch: (k: keyof FormState, v: string) => void;
  errors: Record<string, string>;
}) {
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl">Volume and timing.</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Even rough numbers help — these scope our quote and indicative lead
        time.
      </p>

      <div className="mt-8 space-y-8">
        <PillGroup
          label="Estimated quantity"
          options={QUANTITY_OPTIONS}
          value={data.estimatedQuantity}
          onChange={(v) => patch("estimatedQuantity", v)}
          error={errors.estimatedQuantity}
        />
        <PillGroup
          label="Target timing"
          options={TIMING_OPTIONS}
          value={data.targetTiming}
          onChange={(v) => patch("targetTiming", v)}
          error={errors.targetTiming}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="shippingDestination">
              Shipping destination{" "}
              <span className="text-muted-foreground">*</span>
            </Label>
            <Input
              id="shippingDestination"
              value={data.shippingDestination}
              onChange={(e) => patch("shippingDestination", e.target.value)}
              placeholder="Port, city, or country"
              aria-invalid={errors.shippingDestination ? "true" : undefined}
              className={cn(
                "mt-2",
                errors.shippingDestination && "border-destructive",
              )}
            />
            {errors.shippingDestination && (
              <p className="mt-1 text-xs text-destructive">
                {errors.shippingDestination}
              </p>
            )}
          </div>

          <PillGroup
            label="Incoterms"
            options={INCOTERMS_OPTIONS}
            value={data.incoterms}
            onChange={(v) => patch("incoterms", v)}
            error={errors.incoterms}
            inline
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- Step 4: Contact ---------- */

function StepContact({
  data,
  patch,
  errors,
}: {
  data: FormState;
  patch: (k: keyof FormState, v: string) => void;
  errors: Record<string, string>;
}) {
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl">Your details.</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        We respond within one business day. No retention, no resale of contact
        details.
      </p>

      <div className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FieldText
            id="companyName"
            label="Company"
            value={data.companyName}
            onChange={(v) => patch("companyName", v)}
            required
            error={errors.companyName}
          />
          <FieldText
            id="country"
            label="Country"
            value={data.country}
            onChange={(v) => patch("country", v)}
            required
            error={errors.country}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <FieldText
            id="contactName"
            label="Contact name"
            value={data.contactName}
            onChange={(v) => patch("contactName", v)}
            required
            error={errors.contactName}
          />
          <FieldText
            id="email"
            label="Email"
            type="email"
            value={data.email}
            onChange={(v) => patch("email", v)}
            required
            error={errors.email}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <FieldText
            id="phone"
            label="Phone"
            value={data.phone}
            onChange={(v) => patch("phone", v)}
          />
          <FieldText
            id="website"
            label="Website"
            value={data.website}
            onChange={(v) => patch("website", v)}
            placeholder="https://"
          />
        </div>
        <div>
          <Label htmlFor="message">
            Additional notes{" "}
            <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Textarea
            id="message"
            rows={4}
            value={data.message}
            onChange={(e) => patch("message", e.target.value)}
            placeholder="References, brand fit, technical constraints, anything else useful…"
            className="mt-2"
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- Reusable bits ---------- */

function FieldText({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  error,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <Label htmlFor={id}>
        {label}
        {required && <span className="ml-0.5 text-muted-foreground">*</span>}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={error ? "true" : undefined}
        className={cn("mt-2", error && "border-destructive")}
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function PillGroup({
  label,
  options,
  value,
  onChange,
  error,
  inline = false,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  inline?: boolean;
}) {
  return (
    <div>
      <Label>
        {label} <span className="text-muted-foreground">*</span>
      </Label>
      <div
        className={cn(
          "mt-3 flex flex-wrap gap-2",
          inline ? "" : "sm:grid sm:grid-cols-2 sm:gap-2 lg:grid-cols-4",
        )}
      >
        {options.map((opt) => {
          const selected = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={cn(
                "flex items-center gap-2 rounded-md border px-4 py-2 text-sm transition-colors",
                selected
                  ? "bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground/85 hover:border-foreground/30",
              )}
              style={
                selected ? { borderColor: BRAND.yellow } : undefined
              }
            >
              {selected && <Check className="size-3.5" />}
              {opt.label}
            </button>
          );
        })}
      </div>
      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function Nav({
  step,
  pending,
  onBack,
  onNext,
  onSubmit,
}: {
  step: number;
  pending: boolean;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
}) {
  const isLast = step === TOTAL_STEPS - 1;
  return (
    <div className="mt-10 flex items-center justify-between gap-3 border-t border-border/60 pt-6">
      {step > 0 ? (
        <Button
          type="button"
          variant="ghost"
          onClick={onBack}
          disabled={pending}
          className="h-10 px-3 text-sm"
        >
          <ArrowLeft className="mr-1 size-4" />
          Back
        </Button>
      ) : (
        <span />
      )}

      {isLast ? (
        <Button
          type="button"
          onClick={onSubmit}
          disabled={pending}
          className="h-11 px-6 text-sm font-semibold"
        >
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send my brief
              <ArrowRight className="ml-1 size-4" />
            </>
          )}
        </Button>
      ) : (
        <Button
          type="button"
          onClick={onNext}
          className="h-11 px-6 text-sm font-semibold"
        >
          Continue
          <ArrowRight className="ml-1 size-4" />
        </Button>
      )}
    </div>
  );
}

function ThankYou({ message }: { message: string }) {
  return (
    <div
      className="rounded-md p-10 text-center md:p-14"
      style={{ backgroundColor: BRAND.ink, color: "#fff" }}
    >
      <div
        className="mx-auto flex size-16 items-center justify-center rounded-md"
        style={{ backgroundColor: BRAND.yellow, color: BRAND.ink }}
      >
        <Plus className="size-6 rotate-45" />
      </div>
      <h2
        className="mt-8 font-serif text-3xl text-white md:text-4xl"
        style={{ letterSpacing: "-0.01em" }}
      >
        Brief received.
      </h2>
      <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/75">
        {message}
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <ButtonLink
          href="/projects"
          variant="outline"
          className="h-11 border-white/25 bg-transparent px-6 text-sm text-white hover:bg-white/10 hover:text-white"
        >
          Browse projects
        </ButtonLink>
        <ButtonLink
          href="/"
          className="h-11 px-6 text-sm font-semibold"
        >
          Back to home
          <ArrowRight className="ml-1 size-4" />
        </ButtonLink>
      </div>
    </div>
  );
}
