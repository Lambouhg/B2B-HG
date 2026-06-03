# Canary Sync & Theme-Switch Plan

> Mục tiêu: (1) đảm bảo toàn site nhất quán canary identity, (2) tổ chức code sao cho **đổi palette = sửa 1 chỗ**, không phải hunt qua nhiều file.

---

## 1. Hiện trạng — đã canary

Các phần đã đồng bộ canary qua sweep token trước:

| Vùng | Cơ chế | Status |
|---|---|---|
| Header (dark + yellow hover + yellow CTA) | Hardcoded `#F4E13B`/`#111` | ✅ canary |
| Footer (dark + yellow accents + top strip) | Hardcoded `#F4E13B`/`#111` | ✅ canary |
| Logo HG shield | Hardcoded SVG vàng+đen | ✅ canary |
| BrandLoader (fill rise) | Hardcoded SVG vàng+đen | ✅ canary |
| Button primary toàn site | `--primary: #f4e13b` | ✅ auto-cascade |
| Hairlines (`.hairline`) | `--brass: #f4e13b` | ✅ auto-cascade |
| OEM step numbers + Why-us icons | `text-[color:var(--brass)]` | ✅ auto-cascade |
| Contact info icons | `text-[color:var(--brass)]` | ✅ auto-cascade |
| About timeline dots + cert codes | `bg-[color:var(--brass)]` | ✅ auto-cascade |
| Products filter checkbox accent | `accent-[color:var(--brass)]` | ✅ auto-cascade |
| Add-to-inquiry default state | `--primary` | ✅ auto-cascade |
| Inquiry floating button | `--primary` | ✅ auto-cascade |
| Focus ring color | `--ring: #e0cc1f` | ✅ auto-cascade |

→ **Hơn 90% site đã canary**. Phần còn lại là về **cách tổ chức code** chứ không phải visual.

---

## 2. Vấn đề hiện tại — color hardcoded ở 5 file

Chạy `grep '#F4E13B\|#111111\|BRAND_YELLOW\|BRAND_INK'` ra kết quả:

```
src/app/globals.css            ← OK (source of truth)
src/components/site/site-header.tsx
src/components/site/site-footer.tsx
src/components/site/logo.tsx
src/components/ui/brand-loader.tsx
src/app/loader-demo/page.tsx   ← chỉ là demo, không quan trọng
```

**Tại sao có vấn đề:** nếu mai muốn đổi sang xanh-đen (theme khác), phải edit 5 file. Mỗi file lại có nhiều chỗ — header có ~8 instances, footer ~6, loader 2, logo 2. Tổng cộng ~20 chỗ.

→ Cần gom về **1 source of truth** cho mỗi loại giá trị.

---

## 3. Đề xuất kiến trúc — 2 tầng

Phân biệt **2 loại** giá trị màu:

### Tầng A: Theme tokens (đổi được theo style)

Các màu **có thể đổi** khi đổi palette (premium taupe → canary → green-on-black, v.v.). Sống trong `globals.css`:

```css
:root {
  --primary: #f4e13b;          /* CTA button bg */
  --primary-foreground: #111;  /* CTA button text */
  --brass: #f4e13b;            /* hairlines, accent icons */
  --ring: #e0cc1f;             /* focus ring */
  /* ... */
}
```

Components dùng qua Tailwind utilities (`bg-primary`, `text-primary-foreground`, `bg-[color:var(--brass)]`) → đổi token = đổi toàn site.

### Tầng B: Brand identity constants (không đổi)

Logo HG shield, loader fill — đây là **brand mark cố định**, dù site đổi theme thì logo vẫn vàng+đen vì đó là pháp lý.

Tạo `src/lib/brand.ts`:

```ts
/**
 * Hoang Gia brand identity — IMMUTABLE.
 *
 * These colors are the registered brand mark. They appear on the logo,
 * loader, and any legal/identity surface. They do NOT change with theme.
 *
 * For theme-driven surfaces (buttons, hairlines, accent icons), use the
 * CSS tokens in globals.css (--primary, --brass, etc.) instead.
 */
export const BRAND = {
  yellow: "#F4E13B",        // primary brand color
  yellowDeep: "#E0CC1F",    // hover / pressed
  ink: "#111111",            // black-ink contrast partner
  cream: "#FAFAF7",          // brand off-white
} as const;
```

Header/Footer/Logo/BrandLoader import từ `@/lib/brand` thay vì hardcode.

### Tầng C (optional): Theme variants để switch nhanh

Nếu muốn A/B test, thêm classes vào `globals.css`:

```css
.theme-premium {
  --primary: oklch(0.54 0.05 75);
  --primary-foreground: oklch(0.985 0.005 80);
  --brass: oklch(0.72 0.1 78);
}

.theme-warm {
  --primary: #c9a35e;
  --brass: #d4a544;
}

/* canary là default trong :root */
```

Cách dùng: `<html className="theme-premium">` → switch toàn site về premium. Có thể wire qua cookie + middleware (proxy) sau.

→ Khi đã token hóa đầy đủ, **switch theme = 1 dòng class**.

---

## 4. Refactor cần làm (theo thứ tự ưu tiên)

### Bước 1 — Tạo `src/lib/brand.ts`
Export `BRAND.yellow`, `BRAND.yellowDeep`, `BRAND.ink`, `BRAND.cream` từ một file duy nhất.

### Bước 2 — Refactor 4 file thay hardcode bằng import
```diff
- const BRAND_YELLOW = "#F4E13B";
- const BRAND_INK = "#111111";
+ import { BRAND } from "@/lib/brand";
```
Files: `site-header.tsx`, `site-footer.tsx`, `logo.tsx`, `brand-loader.tsx`.

### Bước 3 — Tokenize "theme moments" trong header/footer
Hiện header dùng `style={{ backgroundColor: BRAND.ink }}` cho toàn body. Có thể giữ vì ink là identity. Nhưng các accent (nav hover, CTA) nên qua `bg-primary text-primary-foreground` để khi đổi theme **chính CTA primary cũng đổi**:

```diff
- <ButtonLink style={{ backgroundColor: BRAND.yellow, color: BRAND.ink }}>
+ <ButtonLink className="bg-primary text-primary-foreground hover:bg-primary/90">
```

→ Đây là **insight quan trọng**: ink/yellow trong header là *brand identity* (immutable), nhưng CTA button trên header là *theme primary* (mutable). Khi đổi theme sang xanh, header vẫn ink + logo vẫn vàng+đen, nhưng "Request a Quote" button sẽ xanh.

### Bước 4 — Document hệ thống
Thêm section vào `CLAUDE.md`:
> ## Theme system
> - Brand identity colors → `src/lib/brand.ts` (immutable)
> - Theme tokens → `src/app/globals.css` `:root` block (mutable per-variant)
> - Để switch palette: edit 4-6 tokens trong `:root`
> - Để brand mới hoàn toàn: edit `BRAND` trong `lib/brand.ts`

### Bước 5 — (Optional) Wire theme switcher
Cookie `hg-theme` đọc trong proxy.ts, áp className vào `<html>`. Future-only nếu cần.

---

## 5. Visual audit checklist — verify từng trang

Sau khi sync xong, walk qua từng trang và đánh dấu nếu thấy lạc:

- [ ] **`/`** — Hero CTA vàng on dark ✓; trust strip stats neutral ✓; category cards với hover ✓; OEM teaser step numbers vàng ✓; featured projects neutral ✓; why-us icons vàng ✓; CTA strip dark + vàng button ✓
- [ ] **`/about`** — Hero ✓; story split ✓; stats band ✓; timeline dots vàng ✓; factory grid ✓; leadership cards ✓; cert grid ✓; CTA dark + vàng ✓
- [ ] **`/products`** — Hero ✓; filter sidebar (checkboxes accent vàng) ✓; cards với Add-to-inquiry icon vàng khi added ✓; floating Inquiry button vàng ✓
- [ ] **`/products/[category]`** — như products ✓
- [ ] **`/products/[category]/[slug]`** — breadcrumb ✓; gallery ✓; spec cards ✓; Add-to-inquiry wide vàng ✓; related products ✓
- [ ] **`/oem-odm`** — hero ✓; capabilities band ✓; 6-step grid (numbers vàng, icons vàng) ✓; material library cards ✓; mini projects ✓; OEM form submit vàng ✓
- [ ] **`/projects`** — hero ✓; filter pills (active state đen) ✓; cards ✓
- [ ] **`/projects/[slug]`** — hero ✓; scope band ✓; description ✓; gallery ✓; quote ✓; prev/next + CTA strip (button vàng) ✓
- [ ] **`/contact`** — hero info rail (icons vàng) ✓; sales cards ✓; map ✓; form submit vàng ✓
- [ ] **`/loader-demo`** — đã canary ✓

Hầu hết đã ✓ via token cascade. Cần check trên browser:
- Contrast vàng+đen có WCAG AA không (vàng `#F4E13B` trên đen `#111` = ratio ~14:1 → AAA, OK)
- Button hover state có lóa không (yellow on yellow hover)
- Focus ring vàng đậm (`#E0CC1F`) có visible trên cả nền trắng lẫn đen không

---

## 6. Phần code dễ chuyển đổi style (tóm tắt)

Sau refactor, để đổi từ canary sang style khác cần:

1. **Đổi 1 palette trong `globals.css`** → đổi tất cả button primary, hairlines, accents, focus rings toàn site
2. **Hoặc đổi 1 vài constant trong `brand.ts`** → đổi logo + loader + header/footer body identity
3. **Hoặc cả 2** nếu muốn rebrand toàn diện

**Phép thử thực tế:** "Đổi từ canary vàng sang Bottega green (xanh ô-liu nhạt + đen)":
1. `globals.css`: đổi `--primary`, `--primary-foreground`, `--brass`, `--ring` từ vàng sang xanh
2. `brand.ts`: đổi `BRAND.yellow` sang `BRAND.green`, đổi key name trong type cho rõ
3. Logo SVG: vẫn dùng `BRAND.green` (đã import) — tự đổi theo
4. Test trên các trang chính → expect zero lạc.

Tổng effort: **~5 phút edit + 10 phút QA**.

---

## 7. Quyết định cần làm

Trước khi tôi triển khai refactor, bạn cần chọn:

### Câu hỏi 1: Header background — identity hay theme?
- **Identity** (luôn ink đen): tốt cho brand recognition, header luôn nhận diện được dù đổi theme. Caterpillar luôn dùng đen+vàng.
- **Theme** (đổi theo palette): nếu sau này muốn premium variant với header cream, cần thế này.
- **Đề xuất:** Identity. Header đen là DNA Hoang Gia mới.

### Câu hỏi 2: CTA button trên header — identity hay theme?
- **Identity** (luôn vàng+đen): button "Request a Quote" trên header LUÔN vàng dù đổi theme.
- **Theme** (đổi theo `--primary`): nếu đổi theme sang xanh, CTA cũng xanh.
- **Đề xuất:** Theme. Để designer có thể test variants nhanh mà không phải sửa code.

### Câu hỏi 3: Có cần wire theme-switcher (cookie + className) ngay không?
- Nếu chỉ có 1 theme (canary) sống lâu → KHÔNG cần. Chỉ refactor để code clean.
- Nếu sẽ A/B test → cần. Effort thêm ~30 phút (proxy + cookie + theme select UI).
- **Đề xuất:** Không cần ngay. Refactor xong để sẵn sàng, wire khi cần.

---

## 8. Bước hành động sau khi approve

Nếu duyệt plan:

1. **(15 min)** Tạo `src/lib/brand.ts`, refactor 4 file (header/footer/logo/loader) → import constants thay vì hardcode
2. **(10 min)** Header CTA — convert sang token (theo Câu hỏi 2)
3. **(5 min)** Update `CLAUDE.md` với section Theme system
4. **(5 min)** Quick visual sweep từng trang → ok
5. **(Optional, ~30 min)** Wire theme switcher: cookie + proxy + 3 sample themes (canary, premium, warm) — chỉ làm nếu Câu hỏi 3 = có

**Tổng:** 35 phút cho refactor core, +30 min nếu có theme switcher.

Sau bước này, code base sẵn sàng đổi style trong 5 phút bất kỳ lúc nào sau này.
