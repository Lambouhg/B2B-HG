# Plan tỉ mỉ — Hoàn thiện nội dung và chi tiết các trang

> Audit từng trang hiện tại, liệt kê những gì cần polish để site sẵn sàng launch — chia thành "việc của code" (tôi làm) và "việc của khách" (cần cung cấp content/asset).

---

## 0. Tóm tắt 1 phút

**Hiện trạng:**
- ✅ Hệ thống thiết kế (canary + identity tokens + brand components) — **xong**
- ✅ 8 trang chính render được, build pass, type-check clean
- ⚠️ Content phần lớn là **placeholder** (Unsplash photos, ước lượng stats, tên client ẩn danh)
- ❌ 4 trang còn thiếu hoàn toàn: `/request-quote`, `/download-catalog`, `/blog`, `404`
- ❌ Global infra thiếu: sitemap, robots, OG images, favicon thật, structured data

**Để launch (production-ready) cần:**
- **Code:** 35-50 giờ (forms, missing pages, SEO infra, polish details)
- **Asset từ khách:** ảnh xưởng, ảnh sản phẩm, bio team, PDF catalog, stats xác nhận, logos đối tác
- **Tổng wall-clock:** 3-4 tuần nếu khách cung cấp asset đúng tiến độ

---

## 1. Audit hiện trạng

### Trang đã build (8 trang chính)

| Trang | Polished % | Còn thiếu |
|---|---|---|
| `/` Home | 70% | Real photos, real client names ở featured projects, verified stats |
| `/about` | 65% | Real team photos + bios, real factory photos, timeline có thể sâu hơn |
| `/products` | 70% | Real product photos, có thể thêm search + sort |
| `/products/[category]` | 75% | Real photos |
| `/products/[category]/[slug]` (14 products) | 60% | Tất cả 14 sản phẩm là **fictional data** — cần catalog thật |
| `/oem-odm` | 75% | Mini case studies, materials samples thật |
| `/projects` (6 case studies) | 50% | Tất cả 6 projects là **fictional** — cần real case studies |
| `/projects/[slug]` | 50% | Như trên |
| `/contact` | 80% | Có thể thêm FAQ, business hours |

### Trang chưa build (4 trang)

| Trang | Ưu tiên | Effort |
|---|---|---|
| `/request-quote` (multi-step form) | **Cao** | 8h |
| `/download-catalog` (gated PDF) | **Cao** | 4h |
| `/blog` listing + `/blog/[slug]` (MDX) | Trung | 6h |
| `404` not-found custom | Thấp | 1h |

### Global infrastructure thiếu

| Item | Ưu tiên | Effort |
|---|---|---|
| Real favicon + apple-touch-icon (32/192/512) | Cao | 1h |
| Open Graph image generator (per page) | Cao | 2h |
| `sitemap.ts` + `robots.ts` (App Router conventions) | Cao | 1h |
| JSON-LD structured data (Organization, Product, BreadcrumbList, Article) | Cao | 3h |
| Cookie consent banner (GDPR cho khách EU) | Trung | 2h |
| Newsletter signup form (footer) | Trung | 2h |
| Analytics (Vercel/Plausible) | Trung | 0.5h |
| i18n scaffolding (next-intl) | Thấp (phase 2) | 6h |

---

## 2. Khung polish — 5 dimensions

Mỗi trang khi audit chia theo 5 chiều này:

### 2.1 Copy quality
- **Tone:** Editorial premium, không sales-y, dài vừa phải, B2B authoritative
- **English fluency:** Native-grade. Tránh "Vietnamese English" phrases (vd "very high quality")
- **Specificity:** Số liệu cụ thể > formidable adjectives ("60-80 containers/month" > "high capacity")
- **CTA hierarchy:** Mỗi page có 1 primary CTA, 1 secondary, không quá

### 2.2 Asset readiness (Image / Media)
- **Photo authenticity:** Lifestyle thật của sản phẩm tại resort/villa thật → không Unsplash forever
- **Resolution:** Min 2400px wide cho hero, 1600px cho card, 1200px cho thumbnail
- **Compression:** Next/image tự handle nhưng asset gốc nên < 500KB
- **Alt text:** Mô tả ngắn gọn, không lặp tiêu đề
- **Aspect ratios** cố định để layout không jump

### 2.3 SEO & metadata
- **Per-page meta** đã có khung. Cần đánh giá quality copy
- **Structured data:** JSON-LD Organization, Product, Article
- **OG image** dynamic per page (không phải 1 ảnh duy nhất)
- **Sitemap** + robots.txt
- **Canonical URL** tránh duplicate content
- **Hreflang** khi thêm VN/DE (phase 2)

### 2.4 UX micro-details
- **Loading states** ✅ đã có BrandLoader
- **Empty states** ✅ products explorer "Nothing matches"; cần check inquiry empty, search empty
- **Error states** chưa có cho form submit fail
- **Hover states** ✅ image zoom, link underlines, button states
- **Focus rings** ✅ canary yellow via `--ring`
- **Scroll behavior** chưa có smooth-scroll cho in-page anchor
- **Form validation** ✅ basic; cần inline real-time validation
- **Sticky elements** ✅ header, mobile detail bottom bar còn thiếu

### 2.5 Accessibility + Performance
- **WCAG AA contrast** ✅ chính (canary trên đen = 14:1)
- **Keyboard nav** ⚠️ chưa test thorough
- **ARIA labels** ⚠️ một số chỗ thiếu (filter pills, sort buttons)
- **`prefers-reduced-motion`** chưa respect (BrandLoader animation, fade-up)
- **Lighthouse target** chưa chạy
- **Font subsetting** ⚠️ Cormorant nặng — cần preload + subset Latin

---

## 3. Per-page deep audit (8 trang)

Ưu tiên: 🔴 High · 🟡 Medium · 🟢 Low

### 3.1 Home `/`

#### Hero
- 🔴 **Photo:** Đổi từ Unsplash sang ảnh resort/villa thật có sản phẩm Hoàng Gia ở foreground. Golden hour. Resolution 3000px+
- 🟡 **Tagline tinh chỉnh:** "Crafted outdoor living, built for global brands" → có thể thử variant "Vietnam's premier outdoor furniture manufacturer" hoặc "Outdoor collections, ready for OEM partnership". A/B test giúp xác định
- 🟢 Eyebrow pill "Outdoor Furniture · Manufactured in Vietnam" — solid

#### TrustStrip (stats yellow + cert acknowledgment)
- 🔴 **Verify stats:** "17+ Years" "18,000 m²" "60-80 containers/month" "40+ countries" — khách cần xác nhận chính xác hoặc cập nhật
- 🟡 **Cert codes (FSC · BSCI · ISO 9001 · TÜV)** — đảm bảo Hoang Gia vẫn còn valid với 4 cert này, có audit cert dates không (mặc dù không hiển thị nhưng nội bộ cần)

#### CategoryGrid (5 collections)
- 🔴 **Ảnh category:** Hiện đang dùng Unsplash. Cần shoot ảnh lifestyle cho mỗi category (Sofa, Chairs, Tables, Dining, Relax). 5 ảnh × 1 buổi shoot 2-3h
- 🟡 **Blurb mỗi category:** Đã viết English. Khách review, tinh chỉnh nếu cần

#### OemTeaser
- 🟢 Copy 6 steps + image solid

#### FeaturedProjects (3 projects)
- 🔴 **Real client names:** Hiện "Confidential — Mediterranean group". Nếu có khách OK public name → đổi. Nếu không, ít nhất đổi sang "Five-star resort group, Mediterranean coast" (specific hơn nhưng vẫn ẩn danh)
- 🔴 **Real project photos:** Phải có ảnh thật của installations
- 🟡 Cover photos quality

#### WhyUs
- 🟢 4 pillars copy ok. Icon yellow ok

#### CtaStrip
- 🟢 Solid

---

### 3.2 About `/about`

#### Hero
- 🔴 Real factory hero photo (không Unsplash)
- 🟢 Pill + heading ok

#### Story intro
- 🟡 **Founder voice:** 3 paragraphs hiện viết theo PR tone. Có thể thêm 1 dòng quote trực tiếp từ founder Dien Nguyen ("We built this for partners who can't accept a return shipment.")
- 🟢 Tone ok

#### Stats band yellow
- 🔴 **Verify stats** như Home

#### Timeline (5 milestones)
- 🟡 **Verify dates** 2008 · 2014 · 2018 · 2022 · 2025 — khách xác nhận đúng năm
- 🟢 Visual treatment với yellow dot + border ok

#### Factory grid (6 ảnh)
- 🔴 **Replace stock với 6-8 ảnh thật:** sản xuất, QC, sampling, shipping prep, leadership tour. Cần chuyên nghiệp (high-res, well-lit)

#### Leadership (3 cards)
- 🔴 **Real people:** Hiện đang "Dien Nguyen", "Hoang Tran", "Linh Pham" với Unsplash photos. Nếu Linh Pham không có thật → bỏ. Real photos cho 2 co-founders bắt buộc
- 🟡 **Bio:** Thêm 1 câu about mỗi người ("20 years in outdoor furniture engineering before founding Hoang Gia")

#### Certifications grid (dark cards)
- 🟢 Visual ok
- 🟡 **Verify descriptions** mỗi cert có nội dung chính xác (FSC chain-of-custody, BSCI audit scope, ISO 9001 scope, TÜV testing scope)
- 🟡 Thêm link "Download cert PDF" cho mỗi cert nếu có

#### CTA "Book a tour"
- 🟢 Solid

---

### 3.3 Products listing `/products`

#### Hero
- 🟡 **Hero photo** generic. Cần ảnh lifestyle nguyên catalog/showroom
- 🟢 BrandPill + heading + intro ok

#### Filter sidebar
- 🟢 Category / Material / Style / Use case ok
- 🟡 **Thêm Sort:** "Featured / Newest / MOQ low-to-high" — B2B buyer scan nhanh
- 🟡 **Active filter chips** ở trên grid (vd "Wicker × | Modern × | Clear all") để user thấy đang lọc gì

#### Cards
- 🔴 **Real product photos**: 14 sản phẩm fictional cần thay bằng catalog thật
- 🟡 **"NEW" / "BESTSELLER" badges** trên một số cards (cần data flag)

#### Empty state
- 🟢 "Nothing matches those filters" + suggestion ok

#### Missing
- 🟡 **Search box** (lọc theo name) — useful khi catalog vượt 30 SKUs
- 🟢 **Pagination** chưa cần với 14 items, nhưng kiến trúc sẵn (useMemo filter)

---

### 3.4 Category `/products/[category]`

#### Hero per-category
- 🔴 **Per-category hero photo** thật (5 ảnh: sofa, chairs, tables, dining, relax)
- 🟡 **Per-category intro paragraph** sâu hơn — hiện chỉ tagline ngắn

#### Grid + filters
- Như products listing

#### Missing
- 🟡 **"Care guide" cho category** (vd "Wicker care", "Teak weathering") — useful B2B content + SEO
- 🟡 **Cross-link section** dưới: "Explore other collections" với 4 category còn lại

---

### 3.5 Product detail `/products/[category]/[slug]`

#### Breadcrumb
- 🟢 Solid

#### Gallery
- 🟢 Multi-angle + thumbnail switching ok
- 🟡 **Lightbox/zoom on click** — mong muốn B2B buyer xem chi tiết finish/weave
- 🟡 **Gallery: thêm "in context" lifestyle photo** bên cạnh product-on-white

#### Spec cards (MOQ / Lead time / Packaging)
- 🟢 Yellow border-md, layout ok

#### Add to inquiry + Request a quote
- 🟢 CTA pair clean

#### Specs section (Dimensions / Finishes / Colors / Use cases / Logistics)
- 🟢 dl/dt/dd treatment ok
- 🟡 **Download spec sheet PDF** button (per product) — B2B procurement workflow standard
- 🟡 **CAD files / 3D models** for OEM partners (advanced — phase 3)

#### Related products
- 🟢 3-6 cards ok

#### Missing
- 🟡 **Care & installation guide** accordion
- 🟡 **Cert badges per product** (FSC nếu wood, etc.)
- 🟡 **Warranty info** section

---

### 3.6 OEM `/oem-odm`

#### Hero
- 🔴 Real production floor photo
- 🟢 Pill + copy ok

#### Capabilities band yellow
- 🔴 **Verify stats** ("30+ Tooling engineers" etc.) cần real numbers

#### 6-step process
- 🟢 Excellent — clear, B2B-correct
- 🟡 **Step icons hover state** có thể thêm tiny detail (vd icon pulse khi hover)

#### Material library (4 cards)
- 🟡 **Real swatch photos** — hiện dùng generic Unsplash; ideal là close-up của swatches thật
- 🟡 **"Order material samples" CTA** cuối section — B2B buyer cần request samples

#### Mini case studies (filtered từ projects)
- Như projects detail — cần real

#### OEM form "Start a project"
- 🟢 Multi-field form ok, validation ok, pending state ok
- 🟡 **Add field "Target retail price range"** — qualifies leads sớm
- 🟡 **Add field "Target market(s)"** — checklist EU/US/AU/Asia

---

### 3.7 Projects `/projects`

#### Hero
- 🔴 Real installation hero

#### Filter pills (Region + Type)
- 🟢 Yellow active state ok

#### Cards (6 projects)
- 🔴 **6 PROJECTS HIỆN TẠI HOÀN TOÀN FICTIONAL** — đây là điểm cần ưu tiên nhất. B2B buyer scan projects để verify trust → mock projects bị phát hiện sẽ ảnh hưởng credibility nghiêm trọng
- 🟡 **Filter year + scale** thêm (cùng region/type)

#### Missing
- 🟡 **Client logos carousel** ở cuối page — partners đã ship cho ai (nếu có quyền display)
- 🟡 **Testimonials** dedicated section

---

### 3.8 Project detail `/projects/[slug]`

#### Hero meta + heading
- 🟢 Solid

#### Scope band (4 stats)
- 🟢 Solid layout

#### Description (2 paragraphs)
- 🟡 Cần case study writer chuyên nghiệp viết lại với client voice + ROI angle

#### Materials list
- 🟢 Ok

#### Gallery mosaic
- 🔴 Real photos

#### Quote
- 🔴 Real client quotes — currently fictional

#### Prev/next + CTA
- 🟢 Solid

#### Missing
- 🟡 **Project deliverables list** (containers, lead time, design rounds, etc.)
- 🟡 **Tech specs** section (materials grade, finish type, hardware)

---

### 3.9 Contact `/contact`

#### Hero + contact rail
- 🟢 Layout ok
- 🟡 **Business hours** thêm vào rail (vd "Mon-Sat 8:00-17:00 ICT (UTC+7)")
- 🟡 **Language support** ("Vietnamese, English, German, basic French")

#### Sales cards
- 🔴 **Real photos** của Dien + Hoang
- 🟡 Bio 1-câu mỗi người

#### Map
- ✅ Đã fix (search bằng tên công ty)
- 🟢 Plus Code link dưới ok

#### Form
- 🟢 Solid

#### Missing
- 🟡 **FAQ section** trước form: "Common buyer questions" (MOQ, lead time, payment terms, sample policy, shipping incoterms) — giảm support load
- 🟡 **Visit guide** ("Phu Cat Airport 35min · Quy Nhon city center 1h · Hotel suggestions: ...")

---

## 4. Missing global elements (chưa nói ở trên)

### 4.1 404 not-found page
- Custom page nền `BRAND.ink` + HG shield + "This page wandered off the map" + link về Home
- File: `src/app/not-found.tsx`
- Effort: 1h

### 4.2 Newsletter signup
- Footer hoặc CTA strip section
- Email-only form → Supabase `newsletter_subscribers` table
- Effort: 2h

### 4.3 Cookie consent (EU buyer)
- Banner ở góc dưới với "Accept all / Reject / Customize"
- Lưu choice qua cookie
- Dùng vanilla JS, không cần framework
- Effort: 2h

### 4.4 Favicons
- Hiện đang dùng default Next.js favicon → cần HG shield SVG export làm favicon
- Cần 16×16, 32×32, 180×180 (Apple touch), 192×192 + 512×512 (Android), 256×256 (Windows)
- Effort: 1h tools + 30min setup

### 4.5 Open Graph images
- Dynamic OG image generator dùng `opengraph-image.tsx` convention của Next.js 16
- Mỗi page có OG riêng với title + HG shield + brand band
- Effort: 2h

### 4.6 Sitemap + robots
- `src/app/sitemap.ts` exports all routes
- `src/app/robots.ts` blocks staging, allows production
- Effort: 1h

### 4.7 Structured data (JSON-LD)
- `Organization` schema sitewide (logo, address, contact, certifications, founding date)
- `Product` schema mỗi product detail
- `BreadcrumbList` mỗi page
- `Article` blog posts
- Effort: 3h

### 4.8 Analytics + error tracking
- Vercel Analytics (built-in) hoặc Plausible (privacy-friendly)
- Sentry hoặc tương tự cho error tracking
- Effort: 1h

---

## 5. Asset readiness checklist (khách cung cấp)

### 5.1 Photos (high resolution, well-lit, professional)

| Type | Số lượng | Use |
|---|---|---|
| **Hero — factory exterior + interior** | 3-4 ảnh 3000px+ | Home hero alt, About hero, OEM hero |
| **Hero — lifestyle resort/villa với products** | 3-4 ảnh | Home hero, Products listing hero, Project detail covers |
| **Per-category lifestyle** | 5 ảnh (1/category) | Category page heroes |
| **Product photos** | 14 products × (1 cover + 3-5 details) = 60-80 ảnh | Product cards + detail galleries |
| **Factory tour** | 6-10 ảnh | About factory grid |
| **Leadership portraits** | 2-3 ảnh (Dien, Hoang, +1 nếu có Linh) | About leadership |
| **Sales team portraits** | 2 ảnh (Dien, Hoang) | Contact sales cards |
| **Project installation** | 6 projects × 4-6 ảnh = ~30 ảnh | Projects detail galleries |
| **Material swatches** | 4 close-ups (aluminum finish, teak, wicker weave, polywood) | OEM material library |

**Tổng:** ~120-140 photos. Effort shoot: 3-4 ngày của 1 photographer pro.

### 5.2 Documents (PDF)

| Document | Use |
|---|---|
| **Master catalog PDF** | Download Catalog page (gated lead) |
| **Company profile PDF** | About page download |
| **Certification PDFs** (FSC, BSCI, ISO, TÜV) | About cert detail page |
| **Per-product spec sheet PDFs** (sau khi catalog hoàn thiện) | Product detail downloads |

### 5.3 Copy verification

| Item | Owner |
|---|---|
| Verified stats: 17+ years, 18,000m², 60-80 containers, 40+ countries | Khách |
| Real client names cho 3 featured projects | Khách + legal |
| Real client quotes / testimonials | Khách + outreach |
| 6 real case study briefs (client, scope, materials, timeline, outcome, optional quote) | Khách |
| Founder bios (1-2 sentences each) | Khách |
| Office hours, language support | Khách |

### 5.4 Marketing / SEO

| Item | Owner |
|---|---|
| Brand do-don't guidelines (tone of voice) | Khách (hoặc tôi viết draft) |
| Target keywords (English-priority cho B2B export) | Tôi đề xuất, khách approve |
| Sitemap priority hints | Tôi config |

---

## 6. Roadmap đề xuất (priority + dependency)

### Phase A — Code completion (2 tuần, ~25h)

> Có thể làm SONG SONG với việc khách chuẩn bị asset. Code này không cần asset thật.

| Tuần | Task | Effort |
|---|---|---|
| 1 | `/request-quote` multi-step form + Supabase + Resend | 8h |
| 1 | `/download-catalog` gated lead | 4h |
| 1 | `404 not-found` custom page | 1h |
| 1 | Newsletter signup + Supabase table | 2h |
| 2 | Sitemap + robots + structured data (Organization, Product, Breadcrumb) | 4h |
| 2 | OG image generator (`opengraph-image.tsx`) | 2h |
| 2 | Favicon set + apple-touch + manifest | 1h |
| 2 | Cookie consent banner | 2h |
| 2 | Analytics wire (Vercel Analytics) | 0.5h |

### Phase B — Content polish (1-2 tuần, ~15h)

> Cần asset từ Phase 5 (5.1-5.3 trên). Sau khi khách giao asset.

| Task | Effort |
|---|---|
| Replace 14 product photos + data | 6h |
| Replace 6 project case studies với real | 4h |
| Real factory + leadership + sales photos | 2h |
| Real material swatch photos | 1h |
| Copy review pass với native English editor | 2h |

### Phase C — Polish details (1 tuần, ~10h)

| Task | Effort |
|---|---|
| Sort + active filter chips ở products listing | 2h |
| Search box products | 1h |
| FAQ section contact | 1.5h |
| Gallery lightbox/zoom | 2h |
| Download spec sheet PDFs per product | 1.5h |
| `prefers-reduced-motion` respect | 0.5h |
| Lighthouse audit + fixes | 1.5h |

### Phase D — Blog (optional, 1 tuần, ~8h)

| Task | Effort |
|---|---|
| `/blog` listing với MDX + categories | 3h |
| `/blog/[slug]` detail + reading time + share | 2h |
| 5 starter articles draft (Industry · Manufacturing · Sustainability · Trends · Case) | 3h (writing) |

### Phase E — i18n (phase 2, ~6h)

| Task | Effort |
|---|---|
| `next-intl` scaffolding | 2h |
| Extract strings VN + DE | 4h |

**Tổng:** Phase A+B+C = ~50h code + ~3-4 ngày photographer + ~1 tuần copywriting

---

## 7. Quick wins (làm hôm nay, < 2h mỗi cái)

Nếu bạn muốn ship visible improvements ngay:

### 7.1 Custom 404 (30 phút)
HG shield giữa trang đen + "This page wandered off the map" + button về Home.

### 7.2 Favicon swap (30 phút)
Export HG shield SVG ra 32×32, 192×192, 512×512 PNG. Replace `src/app/favicon.ico` + add `apple-icon.png`, `icon-192.png`, `icon-512.png` in `app/` folder.

### 7.3 OG image static (45 phút)
Tạo 1 ảnh OG 1200×630 với HG shield + tagline + brand band. Hardcode trong root layout metadata. (Dynamic per-page sẽ làm sau ở Phase A)

### 7.4 Sitemap + robots (30 phút)
`src/app/sitemap.ts` enumerate routes, `src/app/robots.ts` allow all.

### 7.5 Business hours + language note vào Contact rail (15 phút)
Thêm 2 row trong contact rail.

### 7.6 Cross-link "Explore other collections" cuối category page (30 phút)
4 cards các collection còn lại bên dưới grid.

### 7.7 Active filter chips trên products (45 phút)
Chip hiển thị "Wicker × | Modern × | Clear all" trên đầu grid sau khi user filter.

**Tổng quick wins: ~3.5h cho 7 cải thiện thấy được ngay.**

---

## 8. Đề xuất thứ tự thực hiện

Nếu bạn cho tôi quyết định, tôi đi theo thứ tự:

1. **Quick wins (3.5h)** — ngay hôm nay, để site cảm thấy "có chuyển động"
2. **Phase A — Code completion (2 tuần)** — `/request-quote` + `/download-catalog` quan trọng nhất cho lead capture
3. **Khách giao asset đợt 1** (factory photos + leadership photos + verified stats) — apply ngay
4. **Phase C — Polish details (1 tuần)** — search/sort/FAQ
5. **Khách giao asset đợt 2** (product photos + project case studies) — apply
6. **Phase D — Blog** — optional, có cũng tốt cho SEO
7. **Phase B finalize** — copy review native English editor
8. **Lighthouse audit + soft launch on staging URL**
9. **Khách final review**
10. **Production launch**

---

## 9. Quyết định cần khách

1. **Asset timeline**: bao giờ có photographer pro shoot factory + products?
2. **Real case studies**: client nào OK public name? Cần outreach legal?
3. **Domain**: launch trên `hoanggiafurniture.com` hay subdomain mới?
4. **CMS cho non-tech editor sau launch?** Hiện MDX trong repo — OK với editor không?
5. **Resend hay SMTP** cho form notifications?
6. **Phase D Blog**: cần ngay hay phase 2?
7. **i18n (VN/DE)** launch v1 hay phase 2?

Trả lời 7 câu này tôi có thể lock kế hoạch cụ thể.
