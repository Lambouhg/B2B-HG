"use client";

import { useMemo, useState } from "react";
import { Filter, X } from "lucide-react";
import {
  type Product,
  type ProductMaterial,
  type ProductStyle,
  type UseCase,
  allMaterials,
  allStyles,
  allUseCases,
} from "@/lib/content/products-data";
import { categories } from "@/lib/content/categories";
import { ProductCard } from "./product-card";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type Props = {
  products: Product[];
  /** Hide the category filter (used on /products/[category] pages). */
  fixedCategory?: string;
};

type Filters = {
  category: string | null;
  materials: Set<ProductMaterial>;
  styles: Set<ProductStyle>;
  useCases: Set<UseCase>;
};

const emptyFilters = (initialCategory: string | null = null): Filters => ({
  category: initialCategory,
  materials: new Set(),
  styles: new Set(),
  useCases: new Set(),
});

export function ProductsExplorer({ products, fixedCategory }: Props) {
  const [filters, setFilters] = useState<Filters>(emptyFilters(null));
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (!fixedCategory && filters.category && p.category !== filters.category) {
        return false;
      }
      if (
        filters.materials.size > 0 &&
        !p.materials.some((m) => filters.materials.has(m))
      ) {
        return false;
      }
      if (filters.styles.size > 0 && !filters.styles.has(p.style)) {
        return false;
      }
      if (
        filters.useCases.size > 0 &&
        !p.useCases.some((u) => filters.useCases.has(u))
      ) {
        return false;
      }
      return true;
    });
  }, [products, filters, fixedCategory]);

  const activeCount =
    (filters.category ? 1 : 0) +
    filters.materials.size +
    filters.styles.size +
    filters.useCases.size;

  function toggleInSet<T>(set: Set<T>, value: T) {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    return next;
  }

  const filterPanel = (
    <div className="space-y-8">
      {!fixedCategory && (
        <FilterGroup label="Collection">
          <button
            type="button"
            onClick={() =>
              setFilters((f) => ({ ...f, category: null }))
            }
            className={cn(
              "block w-full text-left text-sm py-1 transition-colors",
              filters.category === null
                ? "text-foreground font-medium"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            All collections
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() =>
                setFilters((f) => ({ ...f, category: c.slug }))
              }
              className={cn(
                "block w-full text-left text-sm py-1 transition-colors",
                filters.category === c.slug
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {c.name}
            </button>
          ))}
        </FilterGroup>
      )}

      <FilterGroup label="Material">
        {allMaterials.map((m) => (
          <Checkbox
            key={m}
            label={m}
            checked={filters.materials.has(m)}
            onChange={() =>
              setFilters((f) => ({
                ...f,
                materials: toggleInSet(f.materials, m),
              }))
            }
          />
        ))}
      </FilterGroup>

      <FilterGroup label="Style">
        {allStyles.map((s) => (
          <Checkbox
            key={s}
            label={s}
            checked={filters.styles.has(s)}
            onChange={() =>
              setFilters((f) => ({
                ...f,
                styles: toggleInSet(f.styles, s),
              }))
            }
          />
        ))}
      </FilterGroup>

      <FilterGroup label="Use case">
        {allUseCases.map((u) => (
          <Checkbox
            key={u}
            label={u}
            checked={filters.useCases.has(u)}
            onChange={() =>
              setFilters((f) => ({
                ...f,
                useCases: toggleInSet(f.useCases, u),
              }))
            }
          />
        ))}
      </FilterGroup>

      {activeCount > 0 && (
        <button
          type="button"
          onClick={() => setFilters(emptyFilters(null))}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="size-3.5" />
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="container-page py-12 md:py-16">
      <div className="flex items-center justify-between gap-4 md:hidden">
        <p className="text-sm text-muted-foreground">
          {filtered.length} of {products.length}
        </p>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button variant="outline" size="sm" className="h-9 gap-1.5 px-3">
                <Filter className="size-3.5" />
                Filters
                {activeCount > 0 && (
                  <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground px-1.5 text-[10px] text-background">
                    {activeCount}
                  </span>
                )}
              </Button>
            }
          />
          <SheetContent side="left" className="w-[88vw] max-w-sm overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="px-6 pb-10 pt-4">{filterPanel}</div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <aside className="hidden md:col-span-3 md:block">
          <div className="sticky top-28">
            <div className="mb-6 flex items-baseline justify-between">
              <p className="eyebrow">Filter</p>
              <p className="text-xs text-muted-foreground">
                {filtered.length} of {products.length}
              </p>
            </div>
            {filterPanel}
          </div>
        </aside>

        <div className="md:col-span-9">
          {activeCount > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Filtering
              </span>
              {!fixedCategory && filters.category && (
                <FilterChip
                  label={
                    categories.find((c) => c.slug === filters.category)?.name ??
                    filters.category
                  }
                  onRemove={() =>
                    setFilters((f) => ({ ...f, category: null }))
                  }
                />
              )}
              {Array.from(filters.materials).map((m) => (
                <FilterChip
                  key={`m-${m}`}
                  label={m}
                  onRemove={() =>
                    setFilters((f) => ({
                      ...f,
                      materials: toggleInSet(f.materials, m),
                    }))
                  }
                />
              ))}
              {Array.from(filters.styles).map((s) => (
                <FilterChip
                  key={`s-${s}`}
                  label={s}
                  onRemove={() =>
                    setFilters((f) => ({
                      ...f,
                      styles: toggleInSet(f.styles, s),
                    }))
                  }
                />
              ))}
              {Array.from(filters.useCases).map((u) => (
                <FilterChip
                  key={`u-${u}`}
                  label={u}
                  onRemove={() =>
                    setFilters((f) => ({
                      ...f,
                      useCases: toggleInSet(f.useCases, u),
                    }))
                  }
                />
              ))}
              {activeCount > 1 && (
                <button
                  type="button"
                  onClick={() => setFilters(emptyFilters(null))}
                  className="ml-1 text-xs font-medium text-foreground/70 underline-offset-2 transition-colors hover:text-foreground hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="rounded-md border border-border/70 bg-secondary/30 p-10 text-center">
              <p className="font-serif text-xl text-foreground">
                Nothing matches those filters.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try removing one or two — or request a custom development.
              </p>
            </div>
          ) : (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onRemove}
      className="group inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1 text-xs text-background transition-opacity hover:opacity-85"
      aria-label={`Remove ${label} filter`}
    >
      <span>{label}</span>
      <X className="size-3 opacity-70 group-hover:opacity-100" />
    </button>
  );
}

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </p>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-4 rounded border-border accent-[color:var(--brass)]"
      />
      <span
        className={cn(
          "transition-colors",
          checked ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {label}
      </span>
    </label>
  );
}
