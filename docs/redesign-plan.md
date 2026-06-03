# Redesign Plan — Hoang Gia Furniture B2B

> Tài liệu thiết kế cho phiên bản mới của hoanggiafurniture.com.
> Stack: Next.js 16 + Tailwind v4 + shadcn/ui + Supabase. MVP 4–6 tuần.

---

## 1. Định vị (positioning)

**Một câu tagline đề xuất:**
> "Crafted outdoor living, manufactured in Vietnam — OEM/ODM partner for premium global brands."

**Chuyển dịch so với site cũ:**
| | Site cũ | Site mới |
|---|---|---|
| Tone | Catalog-style, dày chữ | Editorial, hero-driven, kể chuyện |
| Visual | Mixed, hơi cũ | Premium/luxury (RH, West Elm reference) |
| CTA chính | "Liên hệ" rời rạc | "Request a Quote" / "Download Catalog" xuyên suốt |
| Trust | Chữ kể | Cert badges, stats counter, project photos |
| Khách | B2B chung chung | Phân khúc rõ: Distributor / Hospitality / OEM brand |

---

## 2. Mục tiêu kinh doanh (KPI)

1. **Lead capture** — quote/sample request submissions / tháng
2. **Catalog download** (gated email) — list email build pipeline
3. **Time on product page** — chỉ báo chất lượng catalog
4. **Bounce rate** từ traffic Google quốc tế
5. **Conversion**: visit → request quote

---

## 3. Information Architecture

```
/                              Home
/about                         Câu chuyện công ty + factory + team
  /about/certifications        TUV, FSC, ISO, BSCI (detail page)
  /about/sustainability        Story bền vững (FSC, recycled materials)
/products                      Listing với filter
  /products/[category]         5 category: sofa-sets, chairs, tables, dining, relax
  /products/[category]/[slug]  Product detail
/oem-odm                       Service page: process, capability
/projects                      Case studies / project gallery (MỚI)
  /projects/[slug]             Project detail
/blog                          News & insights
  /blog/[slug]                 Article
/contact                       Contact + factory map
/request-quote                 Multi-step quote form (TRANG CONVERSION CHÍNH)
/download-catalog              Gated PDF download
```

Phase 2 (nếu mở rộng portal): `/login`, `/account`, `/account/inquiries`, `/account/price-list`.

---

## 4. Thiết kế từng trang

### Home — Hero-driven brand story
- **Hero**: full-bleed photo lifestyle ngoài trời (golden hour), tagline ngắn + 2 CTA (Primary: Request Quote, Secondary: Download Catalog)
- **Trust strip**: row hiển thị logos chứng chỉ (TUV, FSC, ISO, BSCI) + stats counter (`17+ Years`, `18,000 m² Factory`, `60–80 Containers/Month`, `40+ Countries`)
- **Product categories**: 5 cards có hover zoom, link sang `/products/[category]`
- **OEM/ODM teaser**: 1 section ngang với process diagram đơn giản (6 bước) + CTA "Start an OEM project"
- **Featured projects**: 3 case studies (hotel/restaurant/distributor), full-bleed images
- **Why us**: 4 cột (Quality control, Sustainable sourcing, Custom design, Global logistics)
- **Partner logos**: carousel logos đối tác lớn (nếu có quyền hiển thị)
- **Footer CTA strip**: "Ready to source? Talk to our sales team" + form ngắn (email + country)

### About
- Hero: ảnh xưởng đẹp + 1 câu
- Timeline 17 năm (2008 → nay) với cột mốc
- Factory tour: grid 6 ảnh + nút mở lightbox/video
- Leadership: 3–6 cards (ảnh, tên, chức danh, 1 câu quote)
- Certifications grid (link sang `/about/certifications`)

### Products listing — Filterable catalog
- Layout: sidebar trái (filters) + grid 3 cột bên phải, responsive
- **Filters**: Category, Material (Aluminum / Wicker / Wood / Polywood / Iron / Mixed), Style (Modern / Classic / Tropical), Use case (Poolside / Garden / Balcony / Restaurant)
- **Card**: lifestyle image (ratio 4:5), name, material badges, hover overlay với "Quick view" + "Add to inquiry"
- **Inquiry list** (sticky bottom-right hoặc top-right): chip count, mở sheet xem danh sách đã chọn → 1 click sang `/request-quote` đã pre-fill

### Product detail
- Gallery multi-angle + zoom
- Specs table: dimensions, material, finish, weight, color options, MOQ, lead time, packaging
- Care instructions (accordion)
- Related products (3–6 cards)
- Sticky bottom bar (mobile) hoặc sidebar (desktop): "Request Quote" + "Add to Inquiry"

### OEM/ODM service page
- Hero: lifestyle ảnh xưởng sản xuất
- **Process timeline** ngang (6 bước): Brief → Design → Prototype → Tooling → Production → QC + Shipping
- **Capabilities**: grid icons — In-house design team, 18,000m² factory, Wide material library, MOQ as low as X, Sample within Y days, Container handling
- **Material library**: grid samples (alu finishes, wicker weaves, wood types)
- **Mini case studies** OEM trước đây (2–3 cái, NDA-friendly nếu cần ẩn tên)
- Form CTA: "Start your OEM project" (collect: brand name, country, product type, target launch date)

### Projects / Case studies
- Listing: card grid filter theo region (EU / US / AU / Asia) và type (Hotel / Restaurant / Residential / Distributor)
- Card: cover image + client (hoặc "Confidential" nếu NDA) + region + year
- Detail: full image gallery, scope summary, materials used, timeline achieved, quote từ client nếu có

### Request a Quote — **Trang conversion chính**
- Multi-step form (progress bar):
  1. **Type**: Distributor / Hospitality buyer / OEM brand / End buyer (large project)
  2. **Products**: pre-fill từ inquiry list, có thể add từ list
  3. **Volume & timing**: ước lượng số lượng + lead time mong muốn + cảng đến
  4. **Contact**: company name, contact name, email, phone, country, website
- Bên cạnh form: trust strip (certs + "Response within 24h" SLA + sample contact của sales rep)
- Submit → Supabase `quote_requests` table + email tới `sales@hoanggia.de` qua Resend
- Thank-you page với expected next steps + link Download Catalog

### Download Catalog
- 1 form ngắn (name, email, company, country) → unlock PDF download
- Lưu lead vào `catalog_downloads` table

### Contact
- Factory map embed (Google Maps Bình Định)
- 2–3 sales contact cards (ảnh, tên, region phụ trách, email, phone, WhatsApp link)
- Quick form (subject + message)
- Chat widget (Tawk.to hoặc Crisp) nếu muốn

### Blog
- Standard listing với categories tags (Industry, Manufacturing, Sustainability, Trends)
- Detail: article body MDX + author + date + share + related

---

## 5. Visual direction — Premium / Luxury

### Color palette
- **Primary** (CTA, links): `#8a7a5c` — warm taupe
- **Secondary**: `#2a3a2a` — deep forest
- **Background**: `#f5f1ea` — cream/ivory
- **Surface** (cards): `#ffffff`
- **Accent**: `#b8945a` — brass
- **Text**: `#1f1f1c` charcoal, `#5a564f` muted

→ Map sang `src/app/globals.css` qua Tailwind v4 theme tokens.

### Typography
- **Display** (h1–h2, hero): `Cormorant Garamond` hoặc `Playfair Display` — serif elegant
- **Body** (paragraph, UI): `Inter` (đã có via shadcn defaults là Geist, có thể thay)
- **Scale**: 1.250 (major third) — sang trọng, breathable

### Layout & motion
- Generous whitespace, max-w-7xl container, padding tay 6–8 rem
- Asymmetric layouts cho editorial feel (image left 60% / text right 40%)
- Subtle parallax trên hero
- Fade-up on scroll (Intersection Observer, không dùng framer-motion nặng)
- Image hover zoom 1.05 trong 600ms

### Imagery rules
- Lifestyle > product-on-white
- Golden hour, ngoài trời, có người sử dụng
- Tone hơi warm, consistent grading
- Mỗi product có tối thiểu 1 ảnh lifestyle + 3 ảnh detail

---

## 6. Tech architecture

### Trang & rendering
| Page | Rendering | Lý do |
|---|---|---|
| Home, About, OEM, Contact | Static (SSG) | Ít đổi |
| Product listing + detail | SSG + ISR (revalidate 1h) | Nhiều page, đổi không thường xuyên |
| Blog, Projects | SSG + ISR | Có thể thêm bài |
| Request quote | Dynamic (Server Action) | Form submission |

### Content storage — Hybrid approach (đề xuất)
- **MDX trong repo** cho: blog posts, projects, OEM case studies → version-controlled, không cần CMS cho phase 1
- **Supabase tables** chỉ cho:
  - `quote_requests` (form submissions)
  - `catalog_downloads` (lead capture)
  - `newsletter_subscribers`
- Sản phẩm: bắt đầu bằng JSON/MDX trong repo. Khi catalog lớn (>50 sản phẩm) hoặc cần non-tech editor, migrate sang Supabase hoặc Sanity.

### Components shadcn cần thêm
```
dialog, sheet, table, tabs, accordion, badge, separator,
navigation-menu, carousel, form, select, textarea, checkbox,
radio-group, toast (sonner đã có)
```

### Integrations
- **Email**: Resend (đơn giản, free tier ổn) cho transactional + form notifications
- **Analytics**: Vercel Analytics + Plausible (privacy-friendly)
- **Maps**: Google Maps embed (free tier đủ)
- **Images**: bắt đầu với `public/` + `next/image`. Khi catalog lớn → Supabase Storage hoặc Cloudflare R2 + Images
- **Search** (phase 2): pagefind (static) hoặc Algolia

### SEO
- Per-page metadata trong Next.js 16 metadata API
- `sitemap.ts` + `robots.ts` (App Router conventions)
- Structured data: `Organization`, `Product`, `BreadcrumbList`, `Article` qua JSON-LD
- OpenGraph images động qua `opengraph-image.tsx`
- Hreflang khi thêm DE/VN ở phase 2

### Accessibility & performance
- Target Lighthouse 95+ ở mọi trang
- WCAG AA contrast
- Keyboard nav cho menu, form, gallery
- Images responsive, `priority` cho LCP, lazy phần dưới
- Font subset latin-ext nếu chỉ EN

---

## 7. Roadmap 6 tuần

| Tuần | Mục tiêu | Deliverable |
|---|---|---|
| 1 | Design system + Home + About | Theme tokens trong globals.css, header/footer, Home + About chạy được với content thật |
| 2 | Product catalog | Listing với filter, 10–20 product detail pages từ data hardcoded |
| 3 | OEM/ODM + Projects + Contact | 3 pages xong, ảnh placeholder ok |
| 4 | Request Quote + Catalog download + email | Supabase tables, Server Actions, Resend integration, thank-you page |
| 5 | Blog (MDX), SEO, perf, a11y pass | Lighthouse ≥ 95, sitemap, structured data |
| 6 | Content QA + bug fixes + launch prep | Deploy Vercel preview, UAT với khách, go-live |

i18n (VN, DE) → phase 1.5 hoặc phase 2, dùng `next-intl`.

---

## 8. Open questions (cần khách trả lời trước khi code)

1. **Domain**: Giữ `hoanggiafurniture.com` hay launch domain tạm `new.hoanggiafurniture.com` trước? Redirect plan từ URL cũ?
2. **Email sending**: Dùng Resend (rec) hay SMTP công ty? Cần địa chỉ FROM verify được.
3. **CMS**: MDX trong repo OK với editor không? Nếu non-tech editor cần update blog/sản phẩm → cần Sanity/Payload (thêm 1 tuần).
4. **Hosting**: Vercel (rec — Next.js native) hay VPS riêng?
5. **Assets**: Có thư mục ảnh chất lượng cao chưa? Cần shoot mới không?
6. **Partner logos / testimonials**: đã có quyền hiển thị?
7. **PDF catalog**: upload tĩnh (đơn giản) hay generate dynamic từ data (phức tạp hơn)?
8. **Chat**: cần widget chat (Tawk/Crisp) không?
9. **Số sản phẩm thực tế** cần lên website? Để quyết MDX vs DB.
10. **GDPR / cookie banner**: cần không (vì có khách EU)?

---

## 9. Bước tiếp theo

Sau khi bạn duyệt plan này:

1. Trả lời 10 câu hỏi ở section 8
2. Tôi cài thêm shadcn components còn thiếu + setup Resend + theme tokens
3. Bắt đầu tuần 1: design system + Home + About
4. Mỗi tuần demo trên preview URL Vercel

Khi sẵn sàng, nói "OK, bắt đầu tuần 1" và tôi triển khai.
