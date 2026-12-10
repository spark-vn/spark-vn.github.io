# Website Spark (spark-website)

Website công ty Spark, đối tác chính thức của Lark tại Đông Nam Á. Nội dung lấy từ site cũ **sparktech.top**, giao diện theo phong cách **beside.com**.

- Công nghệ: [Astro](https://astro.build) (trang tĩnh) + Tailwind CSS
- 3 ngôn ngữ: **English** (mặc định, `/`), **Tiếng Việt** (`/vi/`), **中文** (`/zh/`)
- Gồm 17 trang mỗi ngôn ngữ: Trang chủ, Lark, Chuyển đổi số doanh nghiệp, Sản phẩm (danh sách + 9 sản phẩm), Công ty, Đối tác, Bài viết (blog)

## 1. Chạy trên máy

Yêu cầu: Node.js 22 trở lên.

```powershell
cd C:\Users\Admin\Projects\spark-website
npm install
npm run dev
```

Mở http://localhost:4321. Sửa file nào thì trình duyệt tự tải lại.

Build bản chạy thật (thư mục `dist/`): `npm run build`. Xem thử bản build: `npm run preview`.

## 2. Cấu trúc thư mục

```
src/
  data/content.ts          ← TOÀN BỘ nội dung tiếng Anh của các trang
  data/jobs.json           ← tin tuyển dụng (3 ngôn ngữ, sinh tự động)
  i18n/dict.json           ← bảng dịch EN → VI/ZH lấy từ site cũ (sinh tự động)
  i18n/ui.ts               ← các câu mới viết cho site này, kèm bản dịch VI/ZH
  i18n/index.ts            ← hàm t() để dịch
  content/insights/<lang>/ ← bài viết blog (Markdown)
  layouts/Layout.astro     ← header, menu, chọn ngôn ngữ, footer, SEO
  pages/[...lang]/         ← các trang (mỗi file tự sinh đủ 3 ngôn ngữ)
  styles/global.css        ← màu, chữ, khoảng cách
public/images/             ← logo, ảnh, mã QR
scripts/build-dict.mjs     ← tạo lại dict.json + jobs.json từ scripts/lang-source.json
DESIGN.md                  ← quy chuẩn giao diện
```

## 3. Sửa nội dung

**Cách dịch hoạt động:** mọi câu trên trang được viết bằng tiếng Anh trong `src/data/content.ts`. Khi hiển thị tiếng Việt hay tiếng Trung, hàm `t()` tìm bản dịch theo thứ tự:
1. `src/i18n/ui.ts`: câu mới viết cho site này;
2. `src/i18n/dict.json`: bảng dịch có sẵn của site cũ (khoảng 500 câu);
3. nếu không tìm thấy thì giữ tiếng Anh, và lệnh `npm run build` in cảnh báo `[i18n] missing translation: …`.

**Sửa một câu đã có:**
- Tiếng Anh: sửa trong `content.ts`. Sau khi đổi câu tiếng Anh, bản dịch cũ sẽ không còn khớp. Thêm bản dịch mới cho câu đó vào `ui.ts`.
- Tiếng Việt hoặc Trung: thêm hoặc sửa một dòng trong `ui.ts`. Khóa là câu tiếng Anh viết thường, ví dụ:
  ```ts
  'contact us': { vi: 'Liên hệ', zh: '联系我们' },
  ```
  Dòng trong `ui.ts` được ưu tiên hơn `dict.json`.

**Thông tin liên hệ, mã QR:** nằm trong `contact` ở đầu `content.ts`. Ảnh QR ở `public/images/qr-*.png`.

> ⚠ **Cần duyệt:** các bản dịch trong `src/i18n/ui.ts` là câu mới viết cho site này, không lấy từ site cũ (menu, nút, tên quốc gia, tiêu đề phụ…). Nhờ người bản ngữ đọc lại.

## 4. Đăng bài viết mới

1. Tạo file Markdown trong `src/content/insights/<ngôn ngữ>/`, ví dụ `src/content/insights/vi/trien-khai-lark-cho-chuoi-ban-le.md`. Tên file sẽ thành đường dẫn bài viết.
2. Đầu file:
   ```md
   ---
   title: Tiêu đề bài viết
   description: Một câu tóm tắt (hiện ở danh sách và trên Google)
   date: 2026-12-15
   lang: vi
   cover: /images/ten-anh.png
   ---

   Nội dung bài viết, dùng ## cho tiêu đề phụ…
   ```
3. Bỏ ảnh bìa vào `public/images/`.
4. Muốn có bài ở cả 3 ngôn ngữ thì tạo 3 file trong 3 thư mục `en`, `vi`, `zh`.

Hiện có 1 bài mẫu (`sample: true`, có nhãn "Bài mẫu") ở mỗi ngôn ngữ. Xóa khi đã có bài thật.

## 5. Sau này: đưa lên GitHub, deploy, gắn tên miền

1. **Đẩy lên GitHub:** tạo repo trống trên GitHub, rồi chạy:
   ```powershell
   git remote add origin https://github.com/<tai-khoan>/spark-website.git
   git push -u origin main
   ```
2. **Deploy** (miễn phí). Chọn một trong hai:
   - **Vercel:** vercel.com → Add New Project → chọn repo. Vercel tự nhận Astro (Build: `npm run build`, Output: `dist`).
   - **Cloudflare Pages:** dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git. Framework preset chọn Astro.
3. **Gắn tên miền:** trong Vercel/Cloudflare vào Settings → Domains → thêm tên miền, rồi tạo bản ghi DNS (A/CNAME) đúng như trang đó hướng dẫn, ở nơi bạn mua tên miền. HTTPS được cấp tự động.
4. **Đổi `site`** trong `astro.config.mjs` thành tên miền thật (đang tạm để `https://sparktech.top`). Giá trị này dùng cho canonical, hreflang và sitemap.

Từ đó, mỗi lần `git push` thì site tự build và cập nhật.

## 6. Ghi chú

- **Form liên hệ:** hiện site chưa có form gửi đi, chỉ hiện số điện thoại, email, WeChat, địa chỉ và mã QR. Muốn có form, có thể nối với Lark Base form hoặc Formspree.
- **Phần không chuyển sang:** trên site cũ còn 2 trang ẩn, không có trong menu: "飞书业务" (đại lý Feishu Vân Nam của 彩创) và "社交平台" (一见星球). 2 trang này thuộc công ty khác trong tập đoàn nên không chuyển sang. Mục tin tức cũ có 3 bài tiếng Trung, trong đó 1 bài đăng lại từ 国际商报. Các bài này chưa chuyển sang; nếu muốn đăng thì thêm theo mục 4.
- **Chế độ màu:** site đang cố định giao diện sáng. Muốn bật giao diện tối thì sửa `color-scheme: light` thành `light dark` trong `src/styles/global.css` (bảng màu tối đã có sẵn).

## 7. Hình ảnh và bản dịch
- Ảnh gốc tải từ sparktech.top nằm ở `../_spark-src/site-originals/<nhóm>/`. Chạy `node scripts/optimize-images.mjs` để chuyển sang WebP vào `public/images/site/<nhóm>/` (≈69MB → ≈4.8MB). Trong code dùng `img('nhóm','tên')` (src/data/content.ts).
- Bản dịch: `t()` tra theo thứ tự `src/i18n/fixes.ts` (các câu đã sửa tay) → `ui.ts` → `dict.json` (bảng dịch của web cũ). Muốn sửa một câu dịch, thêm vào `fixes.ts`, khóa là câu tiếng Anh.
- Rà soát toàn bộ câu dịch: `I18N_DUMP=1 npm run build` sẽ ghi `i18n-review.json` (EN/VI/ZH + nguồn của từng câu).
- Ảnh theo ngôn ngữ: web gốc có bản `_vn` cho một số ảnh có chữ (ảnh Lark, sơ đồ dịch vụ, thẻ case, sơ đồ HR/tài sản), lưu ở `public/images/site/vn/`. Trong code dùng `limg('nhóm','tên', lang)` và `caseCard(n, lang)` để tự chọn đúng bản cho EN/VI/ZH.
- Ảnh chính thức của Lark (lấy từ larksuite.com) ở `public/images/site/lark-official/`.
