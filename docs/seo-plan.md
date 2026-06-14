# SEO Optimization Plan — Hoang Gia Furniture

> Audit hiện trạng + roadmap 6 phases để site SEO-ready cho thị trường outdoor furniture B2B quốc tế.

---

## 0. Tóm tắt 1 phút

**Đã có (Phase 0 — foundations):**
- ✅ Per-page metadata (title + description) via Next.js metadata API
- ✅ `sitemap.xml` auto-generated từ data (`/app/sitemap.ts`)
- ✅ `robots.txt` (`/app/robots.ts`)
- ✅ Dynamic OG image 1200×630 (Satori-built)
- ✅ Favicon set (icon.svg + apple-icon PNG)
- ✅ Semantic HTML (h1/h2/h3 hierarchy, article tags, address tag, etc.)
- ✅ Server-rendered HTML (Next.js SSG) → crawler-friendly

**Còn thiếu:**
- ❌ Structured data JSON-LD (Organization, Product, BreadcrumbList, LocalBusiness)
- ❌ Per-page OG images (hiện chỉ 1 OG default cho cả site)
- ❌ Canonical URLs explicit
- ❌ Twitter Card meta
- ❌ Hreflang (sẽ cần khi i18n)
- ❌ Alt text audit (một số ảnh missing/generic)
- ❌ Internal linking strategy
- ❌ Performance: Lighthouse audit, Core Web Vitals tracking
- ❌ Google Search Console + Bing Webmaster
- ❌ Google Business Profile registration
- ❌ Analytics + conversion tracking

**Tổng effort code:** ~20-25h
**Tổng effort marketing setup:** ~8-10h (khách + tôi)

---

## 1. Target keywords (research initial)

### Primary B2B intent (cao value, transactional)
- "outdoor furniture manufacturer Vietnam"
- "OEM outdoor furniture Vietnam"
- "ODM outdoor furniture manufacturer"
- "aluminum outdoor furniture wholesale"
- "wicker outdoor furniture Vietnam"
- "outdoor furniture supplier Vietnam"

### Secondary (long-tail, informational + commercial)
- "FSC certified outdoor furniture manufacturer"
- "outdoor furniture for resorts wholesale"
- "hospitality outdoor furniture Vietnam"
- "private label outdoor furniture manufacturer"
- "outdoor sofa set OEM"
- "poolside furniture manufacturer"

### Material/product specific
- "aluminum sun lounger manufacturer"
- "PE wicker dining set Vietnam"
- "teak outdoor furniture manufacturer Vietnam"
- "polywood outdoor table OEM"

### Brand defensive
- "Hoang Gia Furniture"
- "Hoang Gia Co Ltd outdoor"
- "Hoang Gia OEM"

### Đề xuất verify
Sau khi site live 2 tuần, dùng **Google Search Console** xem queries thực tế Google đang index → tinh chỉnh keyword list theo data.

---

## 2. Roadmap 6 phases

### Phase 1 — Structured data (priority CAO, effort 4h)

JSON-LD schemas cho 5 entity types. Inject vào từng page qua `<script type="application/ld+json">`.

#### 1.1 Organization (sitewide, trong root layout)
```ts
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Hoang Gia Furniture",
  "legalName": "Hoang Gia Co., Ltd.",
  "alternateName": "Công Ty TNHH SX-TM Hoàng Gia",
  "url": "https://hoanggiafurniture.com",
  "logo": "https://hoanggiafurniture.com/icon.svg",
  "foundingDate": "2008",
  "founders": [...],
  "address": { "@type": "PostalAddress", ... },
  "contactPoint": { "@type": "ContactPoint", ... },
  "sameAs": ["whatsapp", "youtube", ...]
}
```

#### 1.2 LocalBusiness (trên Contact page)
Bao gồm `geo` (lat/lng), `openingHours`, `priceRange`, `paymentAccepted` — cải thiện local SEO + Google Maps appearance.

#### 1.3 Product (mỗi product detail page)
```ts
{
  "@type": "Product",
  "name": "Marseille Modular Sofa",
  "image": [cover, ...gallery],
  "description": "...",
  "brand": { "@type": "Brand", "name": "Hoang Gia Furniture" },
  "manufacturer": { "@type": "Organization", "name": "Hoang Gia Co., Ltd." },
  "category": "Outdoor Sofa",
  "material": ["Aluminum", "Rope"],
  // No price (B2B quote-based) — omit Offer/AggregateOffer
}
```

#### 1.4 BreadcrumbList (mỗi page sâu)
Product detail, project detail, category pages.

#### 1.5 Article (cho blog khi build)
Schema cho từng blog post.

**Implementation pattern:**
```tsx
// src/components/seo/json-ld.tsx
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

Test bằng [Google Rich Results Test](https://search.google.com/test/rich-results) sau khi deploy.

---

### Phase 2 — Per-page OG images (priority CAO, effort 3h)

Hiện tại `app/opengraph-image.tsx` là OG default duy nhất cho cả site. Tốt nhất:

- **Product detail OG**: HG shield + product name + category + key spec (MOQ, lead time)
- **Project detail OG**: HG shield + project name + region/type/year
- **Category landing OG**: category name + product count
- **Blog post OG**: title + author + reading time

Cách làm: tạo `opengraph-image.tsx` ở từng route segment dùng `params` để render dynamic content.

```tsx
// app/products/[category]/[slug]/opengraph-image.tsx
export default async function OG({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return new ImageResponse(...);
}
```

Effect: khi share link product trên LinkedIn/Facebook/Slack, OG card show đúng product info → CTR cao hơn.

---

### Phase 3 — Metadata polish (priority TRUNG, effort 3h)

#### 3.1 Canonical URLs
Set `metadata.alternates.canonical` cho mọi page để avoid duplicate content (đặc biệt khi có ?utm_source params).

#### 3.2 Twitter Card meta
```tsx
metadata.twitter = {
  card: "summary_large_image",
  title: ...,
  description: ...,
  images: [...],
}
```

#### 3.3 Per-page title optimization
Title format hiện: `"<Page>: · Hoang Gia Furniture"`. Đề xuất:

| Page | Current | SEO-optimized |
|---|---|---|
| Home | "Hoang Gia Furniture — Premium..." | "Outdoor Furniture Manufacturer Vietnam · OEM ODM · Hoang Gia" |
| Products | "Outdoor Furniture Collections" | "Outdoor Furniture Catalog · 5 Collections · Hoang Gia Vietnam" |
| Product detail | "Marseille Modular Sofa" | "Marseille Modular Sofa · Aluminum + Rope · OEM Outdoor · Hoang Gia" |
| Category | "Sofa Sets" | "Outdoor Sofa Sets · Wholesale OEM · Hoang Gia Furniture Vietnam" |
| About | "About" | "About Hoang Gia Co., Ltd. · 17 Years Outdoor Furniture Vietnam" |
| OEM | "OEM & ODM" | "OEM & ODM Outdoor Furniture Manufacturing · Vietnam · Hoang Gia" |

→ Mỗi title ≤ 60 chars (Google cuts beyond), packs primary keyword đầu.

#### 3.4 Meta description optimization
Hiện một số descriptions chung chung. Mỗi description nên:
- 140-160 chars
- Chứa primary keyword
- Có CTA implicit ("Request a quote", "FSC certified", etc.)

---

### Phase 4 — Content & internal linking (priority TRUNG, effort 6h)

#### 4.1 Alt text audit
Scan tất cả `<Image>` components — đảm bảo:
- Decorative images: `alt=""` (currently absent in places)
- Content images: descriptive alt with keyword if natural

#### 4.2 Heading hierarchy audit
- Mỗi page chỉ 1 `<h1>` ✓ (đã ok)
- H2 sections semantic, không skip levels
- Tránh use h1-h3 cho visual styling không phải structure

#### 4.3 Internal linking strategy
**Hub-spoke pattern:**
- Hub: category page (`/products/sofa-sets`) — links to all sofa products
- Spoke: product detail — links back to category + related products
- Both: link to Request Quote + OEM page

**Cross-link audit:**
- Product detail → category + 3 related ✓ (done)
- Project detail → all projects + related products (NOT done — add)
- Category → other categories ✓ (done in Phase 7 quick win)
- Blog (future) → related products + projects

#### 4.4 Footer linking
Footer hiện có nav links. Thêm:
- "Popular collections" with 5 category links
- "Featured projects" with 3 latest

→ Mỗi page có internal links rich trong footer = stronger interconnect graph.

#### 4.5 Anchor text optimization
Replace generic anchors như "Read more" / "Browse all" với descriptive:
- "Browse all" → "All outdoor furniture collections"
- "Learn more" → "OEM outdoor furniture process"
- "Read more" → "View [project name] case study"

---

### Phase 5 — Performance & Core Web Vitals (priority CAO, effort 4h)

Google ranks performance trong Core Web Vitals.

#### 5.1 Lighthouse audit (baseline)
Chạy Lighthouse trên production build:
```bash
npm run build
npm run start
# Open Chrome DevTools → Lighthouse → Analyze
```
Mục tiêu: ≥ 90 cho tất cả 4 categories (Performance, Accessibility, Best Practices, SEO).

#### 5.2 Core Web Vitals targets
- **LCP** (Largest Contentful Paint): < 2.5s — currently hero image LCP, cần verify
- **INP** (Interaction to Next Paint): < 200ms — should be fine với SSG + minimal JS
- **CLS** (Cumulative Layout Shift): < 0.1 — đảm bảo `<Image>` có width/height hoặc fill với explicit container

#### 5.3 Image optimization
- **next/image** auto-handles AVIF/WebP, lazy load, responsive sizes
- Currently: 100+ Unsplash URLs với `?auto=format&fit=crop&w=2400&q=80`
- **Tối ưu:** sau khi khách shoot real photos, host trên Supabase Storage hoặc Cloudflare R2 → control output size

#### 5.4 Font subsetting
- Cormorant Garamond hiện load tất cả Latin chars
- Nếu chỉ EN: subset Latin core (~30KB savings)
- Already using `next/font/google` → auto preload + zero CLS

#### 5.5 JS bundle audit
```bash
npm run build
# Look at .next/build output for largest chunks
```
- Inquiry context = small ✓
- Quote form (multi-step) = ~50KB nén ✓
- Tránh thêm runtime libraries lớn nếu không cần

#### 5.6 Critical CSS
Tailwind + Next.js auto-extracts critical CSS. Verify no FOUC on slow connections.

---

### Phase 6 — Off-site & monitoring (priority CAO, effort 6h)

#### 6.1 Google Search Console setup
1. Verify domain ownership (DNS TXT hoặc HTML meta)
2. Submit `sitemap.xml`
3. Monitor coverage, queries, CTR weekly
4. Setup email alerts cho crawl errors

#### 6.2 Bing Webmaster Tools
- Similar to GSC
- ~15% market share, đáng setup

#### 6.3 Google Business Profile (CRITICAL cho local + map SEO)
Theo note đã có trong `site.ts`:
> "Once registered on Google Business Profile, swap to a place_id URL for a richer listing."

Register Hoang Gia Co., Ltd. trên https://business.google.com/:
- Address, hours, phone, website
- Photos (factory, products, team)
- Categories: "Furniture Manufacturer", "Outdoor Furniture Store"
- Service area: 40+ countries (set explicitly)

→ Khi register xong, map embed sẽ pin chính xác + show rich card với hours, reviews, etc.

#### 6.4 Analytics
**Option A — Vercel Analytics** (privacy-friendly, built-in nếu host Vercel)
```bash
npm install @vercel/analytics
```
```tsx
// layout.tsx
import { Analytics } from "@vercel/analytics/next";
<Analytics />
```

**Option B — Plausible** (privacy-friendly, $9/month, GDPR-compliant)

**Option C — Google Analytics 4** (free, robust nhưng heavier + cookie consent required)

Đề xuất: **Vercel Analytics** + Plausible song song. GA4 nếu khách yêu cầu standardize với Google ecosystem.

#### 6.5 Conversion tracking
Track key events:
- Quote form submission
- Catalog download (when added)
- Contact form submission
- Inquiry list "Add to inquiry" click

#### 6.6 Backlink strategy (long-term)
- **Industry directories**: ThomasNet, Alibaba (B2B marketplace listing), GlobalSources, Made-in-Vietnam.com
- **Trade publications**: Hospitality Design, Hotel Designs, Interior Design magazine
- **Design portfolios**: Behance project posts, ArchDaily project submissions cho landmark builds
- **Vietnam export trade**: VCCI (Vietnam Chamber of Commerce), VEFAS (Vietnam Furniture Association) listings
- **Press**: gửi case studies cho industry publications khi có signature projects

---

## 3. Per-page SEO checklist

### Home `/`
- [ ] Title: "Outdoor Furniture Manufacturer Vietnam · OEM ODM · Hoang Gia" (≤ 60 chars)
- [ ] Description: 150 chars mention OEM/ODM + materials + certs
- [ ] H1: keyword-rich (current "Outdoor furniture, crafted in Vietnam" ✓)
- [ ] Per-page OG image
- [ ] Organization JSON-LD
- [ ] Image alt: all descriptive
- [ ] Internal links: outbound to Products, OEM, Projects, Contact (good)
- [ ] No duplicate content vs other pages

### About `/about`
- [ ] Title: "About Hoang Gia Co., Ltd. · 17 Years Outdoor Furniture Vietnam"
- [ ] Description includes year founded + location + cert
- [ ] H1: company name + value prop
- [ ] Per-page OG image
- [ ] Organization JSON-LD with `foundingDate`, `founders`
- [ ] All factory/team images alt descriptive

### Products listing `/products`
- [ ] Title: "Outdoor Furniture Catalog · 5 Collections · Hoang Gia Vietnam"
- [ ] Description mentions catalog size + categories
- [ ] H1: keyword-rich
- [ ] ItemList JSON-LD listing all products
- [ ] No `?filter=` params in canonical (use base URL)

### Category `/products/[category]`
- [ ] Title per category: "Outdoor [Category] · Wholesale OEM · Hoang Gia"
- [ ] CategoryName + descriptive intro paragraph (current: 1 blurb only — expand to 2-3 sentences with materials/use cases)
- [ ] Per-category OG image
- [ ] BreadcrumbList JSON-LD
- [ ] ItemList JSON-LD listing products trong category
- [ ] Cross-link 4 other categories ✓

### Product detail `/products/[cat]/[slug]`
- [ ] Title: product name + category + brand
- [ ] Description: blurb + materials + MOQ
- [ ] H1 = product name ✓
- [ ] Product JSON-LD (full)
- [ ] BreadcrumbList JSON-LD
- [ ] All gallery images alt descriptive (e.g., "Marseille Modular Sofa — rope back detail")
- [ ] Related products section ✓
- [ ] OEM/quote CTA visible above fold ✓

### OEM `/oem-odm`
- [ ] Title: "OEM & ODM Outdoor Furniture Manufacturing · Vietnam"
- [ ] H1 keyword-rich ✓
- [ ] Process timeline có schema markup nếu possible (HowTo)
- [ ] Material library cards: alt + descriptive content

### Projects `/projects`
- [ ] Title: "Outdoor Furniture Projects · Hospitality Resort Cases · Hoang Gia"
- [ ] ItemList JSON-LD

### Project detail `/projects/[slug]`
- [ ] Title: project name + type + region
- [ ] Description with client (if disclosed) + year + scope
- [ ] CreativeWork JSON-LD
- [ ] BreadcrumbList
- [ ] Gallery alt descriptive

### Contact `/contact`
- [ ] Title: "Contact Hoang Gia · Outdoor Furniture Vietnam · OEM Quote"
- [ ] LocalBusiness JSON-LD with address, hours, geo
- [ ] Map embed alt: descriptive
- [ ] Form: server action có ratelimit để tránh spam → also xếp hạng tốt với "user-friendly" signals

### Request a Quote `/request-quote`
- [ ] Title: "Request a Quote · Outdoor Furniture OEM · Hoang Gia"
- [ ] noindex? — đề xuất KHÔNG noindex (đây là conversion page, ranking organic giúp)
- [ ] FAQPage JSON-LD nếu sau này add FAQ section

### Custom 404 `/not-found`
- [ ] Title: "Page not found · Hoang Gia Furniture"
- [ ] noindex ✓ (auto via Next.js)

---

## 4. Implementation order (suggested)

| Tuần | Việc | Effort |
|---|---|---|
| **1** | Phase 1 (JSON-LD structured data) — Organization sitewide + Product + Breadcrumb | 4h |
| **1** | Phase 3.3 (title polish per page) | 1h |
| **2** | Phase 2 (per-page OG images) | 3h |
| **2** | Phase 3.1-3.2 (canonical + Twitter Card) | 1.5h |
| **3** | Phase 5.1-5.2 (Lighthouse audit + fix) | 3h |
| **3** | Phase 4.1-4.2 (alt text + heading audit) | 2h |
| **4** | Phase 6.1-6.4 (Search Console + Analytics setup) | 2h |
| **5** | Khách: Google Business Profile registration | 2h khách |
| **Ongoing** | Phase 6.6 (backlink outreach) | — |

**Tổng code work:** ~17h trong 4 tuần
**Khách work:** ~2-4h (setup accounts, verify)

---

## 5. Tools & monitoring (recommended stack)

| Tool | Use | Cost |
|---|---|---|
| **Google Search Console** | Index coverage, queries, CTR | Free |
| **Bing Webmaster Tools** | Bing index | Free |
| **Google Rich Results Test** | Validate structured data | Free |
| **PageSpeed Insights** | Core Web Vitals + Lighthouse | Free |
| **Schema.org Validator** | JSON-LD syntax check | Free |
| **Vercel Analytics** | Real-user perf metrics | Free (Vercel hosting) |
| **Plausible / GA4** | Visitor analytics | $9/mo / Free |
| **Ahrefs / SEMrush** | Keyword research + backlink monitor | $99-129/mo (optional) |
| **Screaming Frog SEO** | On-site crawl audit | Free <500 URLs |

---

## 6. Out of scope (làm sau v1)

- **i18n SEO** (hreflang) — chờ khi launch VN/DE versions
- **AMP pages** — không cần cho B2B brochure
- **Mobile-first audit dedicated** — Next.js + responsive Tailwind đã handle baseline
- **Voice search optimization** — low priority cho B2B
- **AI-generated content** — không áp dụng cho thông tin sản phẩm thật

---

## 7. KPI targets (3-6 tháng sau launch)

| Metric | 3 tháng | 6 tháng |
|---|---|---|
| Organic clicks/month (GSC) | 200 | 1,000 |
| Branded queries ("Hoang Gia") | 50/mo | 200/mo |
| Non-brand impressions | 5K | 30K |
| Lighthouse SEO score | 95+ | 95+ |
| Core Web Vitals — passing pages | 90% | 100% |
| Backlinks (root domains) | 10 | 30 |
| Indexed pages | 30 (all) | 30 (all) |
| Quote form submissions/mo | 5 | 20 |

---

## 8. Câu hỏi cần khách trả lời

1. **Hosting**: Vercel (rec for Vercel Analytics + edge functions) hay VPS riêng?
2. **Analytics**: Vercel Analytics + Plausible? Hay khách muốn GA4 cho compatibility?
3. **Cookie consent**: cần banner GDPR ngay không (khách EU)?
4. **Google Business Profile**: khách tự register hay outsource?
5. **Backlink budget**: có thuê SEO agency hay tự outreach?
6. **Multi-language**: launch EN-only trước, hay VN/DE simultaneous? (Ảnh hưởng đến hreflang setup)
7. **Press kit**: có sẵn case studies + photo bank cho industry pubs không?

Trả lời → tôi lock plan và start execute Phase 1 ngay.
