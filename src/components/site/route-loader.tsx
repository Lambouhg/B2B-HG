"use client";

import { useEffect, useRef, useState } from "react";
import { BrandLoader } from "@/components/ui/brand-loader";

/**
 * RouteLoader — bridges the visual gap on SSG navigations.
 *
 * Most pages are pre-rendered, so React Suspense resolves before the
 * BrandLoader from `loading.tsx` can paint. Without intervention the
 * brand moment flashes for ~50ms and the user never sees it.
 *
 * This client component listens for clicks on internal links and pops
 * the fullscreen BrandLoader for a minimum {@link MIN_VISIBLE_MS}. It
 * does NOT track navigation completion — it just guarantees a
 * consistent on-brand transition every time the user moves between
 * pages.
 *
 * Skipped: external links, hash anchors, mailto/tel, target=_blank,
 * modifier-key clicks (cmd/ctrl/shift), and same-page links.
 */
const MIN_VISIBLE_MS = 700;

export function RouteLoader() {
  const [visible, setVisible] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function isInternalNav(a: HTMLAnchorElement): boolean {
      const href = a.getAttribute("href");
      if (!href) return false;
      if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        return false;
      }
      if (a.target === "_blank") return false;
      if (a.hasAttribute("download")) return false;
      try {
        const url = new URL(a.href, window.location.href);
        if (url.origin !== window.location.origin) return false;
        if (
          url.pathname === window.location.pathname &&
          url.search === window.location.search
        ) {
          return false;
        }
        return true;
      } catch {
        return false;
      }
    }

    function onClick(e: MouseEvent) {
      // Skip modifier-key clicks (open in new tab / window / save)
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        e.button !== 0
      ) {
        return;
      }

      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>(
        "a[href]",
      );
      if (!link) return;
      if (!isInternalNav(link)) return;

      setVisible(true);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => {
        setVisible(false);
        hideTimer.current = null;
      }, MIN_VISIBLE_MS);
    }

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
        hideTimer.current = null;
      }
    };
  }, []);

  if (!visible) return null;
  return <BrandLoader variant="fullscreen" />;
}
