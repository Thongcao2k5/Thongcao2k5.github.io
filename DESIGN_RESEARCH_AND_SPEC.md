# Design Research Report, Direction & Animation Specification

**Project:** THE PERSONAL SPACE — Personal Portfolio  
**Owner:** Cao Minh Thông (`Software Developer`)  
**GitHub:** <https://github.com/Thongcao2k5>  
**Email:** `minhthong0610.it@gmail.com`  
**Target Deployment:** Static SPA (React + Vite + TypeScript) — deploy miễn phí với zero-config trên **Vercel**, **Cloudflare Pages**, **Netlify** hoặc **GitHub Pages**.

---

## 1. Design Research Report (Task 1)

Tất cả 8 URL dưới đây đã được kiểm tra trực tiếp trên trình duyệt Chrome ở cả hai kích thước màn hình **Desktop (`1920×889`)** và **Mobile Touch (`390×844`)**.

| # | Website / Case Study | URL chính xác | Điểm mạnh nổi bật | Hành vi Mobile (`390×844`) | Vấn đề / Rủi ro cần tránh |
|---|---|---|---|---|---|
| 1 | **Angelo** *(One Page Love)* | https://angelo.so/?ref=onepagelove | Hero 1 viewport nổi bật với 3D constellation; click vào dự án đưa các node xuống dock dưới và mở preview gọn. | Chuyển từ vòng tròn thành cột kim cương `1-2-1-2-1`, không tràn ngang (`390px`). | Nặng GPU (`10` canvas + video); button chuyển động liên tục khó bấm chuẩn xác; cảnh báo `aria-hidden` focus. |
| 2 | **Rebeca Paula** *(Mateus Paula Case Study)* | https://rebecapaula.vercel.app/ *(case study: https://www.mateuspaula.dev/work/rebeca-paula)* | Nền tối `#0A0A0A` với lưới 10 cột mảnh, typography lớn, 5 card đánh số `[01]–[05]`, click mở split modal chi tiết. | Strip 5 cột đổi sang carousel vuốt chạm (`1 / 5 SWIPE`) với card tiếp theo hé ở mép phải. | Font custom không tải được gây fallback hệ thống; modal tự động cuộn có thể gây khó đọc nếu không dừng khi tương tác. |
| 3 | **Albino Tonnina** | https://albinotonnina.com/ | Kể chuyện qua scroll mượt mà, dùng `SVG/DOM` (`0` canvas), có khu vực terminal `~/code/projects/$ ls /` rất hợp developer. | Text, icon hướng dẫn cuộn và thanh top bar co gọn trong `390px`. | Trang quá dài (`~17,800px`) không có menu nhảy nhanh tới phần dự án hoặc liên hệ. |
| 4 | **Trudy Painter** *(A1 Gallery)* | https://www.trudy.computer/?ref=a1.gallery | Cực kỳ dễ quét thông tin: strip preview ở trên + bảng archive gọn gàng theo năm ở dưới. | Strip ngang giữ 2 card + mép card thứ 3; bảng archive tự xuống dòng vừa `390px`. | Tải cùng lúc `24` `<video>` autoplay gây chậm khi chuyển viewport, tốn pin/băng thông trên điện thoại. |
| 5 | **Petar Zeman** *(A1 Gallery)* | https://zemanpetar.com/?ref=a1.gallery | Editorial dark kết hợp serif display lớn (`folio N° 04`) và card mockup sáng màu tương phản cao. | Lưới 2 cột xếp thành 1 cột dọc sạch sẽ. | **Lỗi UX thực tế:** Header sticky nền trong suốt không có blur/background nên đè thẳng lên chữ khi cuộn. |
| 6 | **Daniel Sun** *(A1 Gallery)* | https://danielsun.space/?ref=a1.gallery | Khung lưới blueprint với dấu `+` ở góc, top bar gọn (`Works / Story` + CTA `Let's chat`), Bento card gắn pill tag kỹ năng. | Bento 2 cột xếp 1 cột gọn gàng, header thu gọn hợp lý. | Payload hỗn hợp hơi nặng (`42` ảnh + `4` video + `2` canvas). |
| 7 | **Codrops: Atmospheric Depth Gallery** | https://tympanus.net/Tutorials/DepthGallery/ | Tương tác WebGL Z-depth tối giản (`IBM Plex Mono`), nền chuyển màu êm theo từng item. | Khung artwork thu gọn vào tâm, giữ metadata ở 2 đầu trên/dưới. | Scroll-jacking (`100vh`) thiếu thanh tiến trình; hướng dẫn phím `D` của desktop vẫn hiện trên mobile. |
| 8 | **Codrops: Text Character Animations** | https://tympanus.net/Demos/TextCharacterAnimations/ | Nền tối `#0B0B0B` sang trọng, hiệu ứng GSAP split-char & scramble rất mượt, có nút `Replay`. | Các nút `01–19` tự bọc dòng, chữ lớn tự thu phóng vừa `390px`. | Tách ký tự DOM cần `aria-label` chuẩn để screen reader không đọc rời từng chữ cái. |

### Tổng kết rút kinh nghiệm cho Portfolio
1. **Giữ kiến trúc 1–2 canvas tối đa** (tuyệt đối tránh `10` canvas như Angelo hay `24` video autoplay như Trudy Painter).
2. **Header sticky phải có nền mờ (`backdrop-blur` + background bán trong suốt)** để không bị lỗi đè chữ như Petar Zeman.
3. **Typography tiếng Việt chuẩn xác:** Chọn font hỗ trợ đầy đủ dấu tiếng Việt (`Plus Jakarta Sans`, `Space Grotesk`, `JetBrains Mono`) qua Google Fonts / self-host để tránh fallback font như Rebeca Paula.
4. **Cân bằng Visual & Khả năng tuyển dụng:** Lấy cảm hứng từ bố cục editorial của *Rebeca Paula*, độ gọn Bento của *Daniel Sun* và chất developer của *Albino Tonnina* để nhà tuyển dụng thấy **Tên + Vị trí + Dự án + GitHub + CV + Liên hệ** ngay trong vài giây đầu.

---

## 2. Design Direction Proposals (Task 2)

### Phương án 1 (Đề xuất chọn): **Obsidian Telemetry Grid** *(Cinematic Dark Editorial)*
- **Cảm hứng:** Kết hợp lưới editorial tối của *Rebeca Paula*, Bento tags của *Daniel Sun* và chiều sâu 3D tiết chế của *Depth Gallery / Angelo*.
- **Bảng màu:**
  - Background chính: `#08090C` (Obsidian)
  - Surface / Card: `#10131A` với viền mảnh `rgba(255, 255, 255, 0.08)`
  - Text chính: `#F3F5F8` | Text phụ: `#8D96A8`
  - Accent chính: `#22D3EE` (Electric Cyan) · Accent phụ: `#34D399` (Emerald Signal)
- **Typography:**
  - Display: `Space Grotesk` (700) — hiện đại, hình khối kỹ thuật, hỗ trợ tốt tiếng Việt.
  - Body / UI: `Plus Jakarta Sans` (400, 500, 600).
  - Metadata / Code / Index (`[01]`): `JetBrains Mono` (400, 500).
- **Vì sao phù hợp cho Recruitment Portfolio:**
  - Tạo cảm giác cao cấp, có kỹ thuật frontend/motion ngay từ Hero (`70% visual / 30% text`) nhưng cấu trúc rõ ràng, dễ quét thông tin ứng tuyển cho vị trí **Software Developer**.
  - Các dự án của Cao Minh Thông (`MetaGym`, `Sân & Cầu`, `MotoShop`) đều mang tính hệ thống & sản phẩm thực tế — nền tối giúp mockup, kiến trúc và badge công nghệ nổi bật.

### Phương án 2: **Swiss Daylight Blueprint** *(Minimal Light)*
- **Cảm hứng:** *Daniel Sun* + *Trudy Painter*. Nền sáng `#F9FAFB`, lưới kỹ thuật mờ, điểm nhấn xanh cobalt `#2563EB` và đen `#111827`.
- **Ưu/Nhược:** Dễ đọc tuyệt đối nhưng tính "cinematic" và chiều sâu ánh sáng yếu hơn nền tối.

### Phương án 3: **Terminal Narrative Scroll** *(Storytelling)*
- **Cảm hứng:** *Albino Tonnina*. Dẫn dắt theo dòng thời gian và câu lệnh terminal khi cuộn.
- **Ưu/Nhược:** Rất cá tính với lập trình viên, nhưng dễ làm chậm thao tác xem nhanh dự án và tải CV của HR.

---

## 3. Animation Specification (7 Hiệu ứng cho Motion Prototype)

| # | Hiệu ứng | Công nghệ | Hành vi Desktop (`hover` + `pointer: fine`) | Hành vi Mobile (`touch` + `≤ 768px`) | Accessibility & Fallback |
|---|---|---|---|---|---|
| **01** | **Animated Typography** | GSAP + custom scramble | Stagger reveal theo từ/dòng khi load; hover vào role badge kích hoạt hiệu ứng scramble chữ kỹ thuật + nút **Replay**. | Line-mask reveal gọn (1 nhịp, không stagger từng ký tự); chạm nút **Replay** để chạy lại. | Giữ nguyên `aria-label` đầy đủ trên heading; khi `prefers-reduced-motion` bật, hiển thị ngay lập tức. |
| **02** | **Scroll Reveal & Parallax** | GSAP `ScrollTrigger` + Lenis *(tùy chọn)* | Parallax đa lớp (grid crosshairs `0.6x`, visual `1.15x`, card reveal theo `ScrollTrigger`); hỗ trợ Lenis smooth scroll mượt. | Native scroll (tắt Lenis), giảm biên độ dịch chuyển ~70%, chỉ fade + translateY nhẹ `16px`. | Nếu bật Reduced Motion: tắt toàn bộ parallax/scrub, section hiện ở `opacity: 1`. |
| **03** | **Interactive Project Cards** | Motion (`motion/react`) | Lưới ngang 3 card (`MetaGym`, `Sân & Cầu`, `MotoShop`) có 3D pointer tilt nhẹ (`±6deg`), spotlight theo chuột, click mở chi tiết. | **Touch-swipe carousel** ngang có snap (`1 / 3 · SWIPE`) + tap trực tiếp vào card, **không phụ thuộc hover**. | Nút bấm rõ ràng trên cả 2 nền tảng; focus ring bàn phím đầy đủ (`Tab` + `Enter`). |
| **04** | **Section / Drawer Transition** | Motion `AnimatePresence` + `clipPath` | Chuyển đổi chế độ xem (`Lab` / `Case Study Drawer`) bằng curtain `clip-path` wipe + trượt mượt. | Bottom sheet / slide-up transition nhanh (`240ms`, ease-out) phù hợp ngón tay. | Đóng drawer bằng `Esc` hoặc nút `×` lớn, trap/restore focus đúng chuẩn. |
| **05** | **Lightweight 3D / Abstract Visual** | Three.js *(1 canvas)* + SVG Fallback | Khối wireframe icosahedron + hạt orbital ít điểm (`120` particles), phản hồi mượt theo vị trí chuột, `dpr <= 1.5`. | Giảm hạt còn `40` điểm, xoay tự động nhẹ không theo chuột, `dpr = 1`, tự pause khi cuộn ra khỏi màn hình (`IntersectionObserver`). | Tự động chuyển sang **SVG Orbital Core** (0 WebGL) nếu thiết bị không hỗ trợ WebGL hoặc người dùng bật chế độ tiết kiệm / Reduced Motion. |
| **06** | **Hover / Tap Micro-interactions** | Motion + CSS media query | Magnetic pull nhẹ trên nút CTA (`(hover: hover) and (pointer: fine)`), viền sáng dịch chuyển. | Tắt hoàn toàn magnetic/hover; dùng `whileTap` spring (`scale: 0.96`) và touch target tối thiểu `44×44px`. | Không ẩn nội dung quan trọng sau trạng thái hover. |
| **07** | **Mobile & Performance Guard** | Native APIs + Custom Hook | Đọc `matchMedia('(prefers-reduced-motion: reduce)')`, `pointer: coarse`, `IntersectionObserver`. | Tự giảm phức tạp 3D, tắt custom cursor, không scroll ngang toàn trang (`overflow-x: clip`). | Tích hợp **Prototype Control Bar** để test trực tiếp chuyển đổi Desktop/Mobile/Reduced Motion/WebGL Fallback. |

---

## 4. Tech Stack lựa chọn cho Prototype & Triển khai Cloud Free

- **Core:** `React 19` + `Vite` + `TypeScript` (build thành static bundle `dist/` cực nhẹ).
- **Animation:** `motion` (micro-interactions, layout & drawer transition), `gsap` + `ScrollTrigger` (typography reveal, scroll choreography), `three` (1 WebGL scene duy nhất, tree-shaken), `lenis` (chỉ bật trên desktop non-reduced-motion).
- **Cloud Free Deploy:**
  - **Vercel:** Connect repo GitHub → tự nhận diện Vite (`npm run build`, output `dist`), preview URL cho từng commit/PR.
  - **Cloudflare Pages / Netlify / GitHub Pages:** Miễn phí 100%, băng thông rộng, HTTPS tự động, không cold-start.

---

## 5. Desktop & Mobile Review Notes (Verified in Chrome)

Kiểm thử trên bản build production (`npm run build`, Vite preview tại `http://localhost:4173/`):

- **Console & Network:** `0` console errors, `15/15` requests trả về `200 OK` (đã thêm inline SVG favicon để tránh lỗi 404 `/favicon.ico`).
- **Bundle Splitting:** `index` ~`496.54 kB` (`169.64 kB` gzip) và Three.js được lazy-load thành chunk riêng `three.module` (`130.65 kB` gzip), chỉ tải khi WebGL bật.
- **Desktop (`1440×900`):**
  - `scrollWidth: 1425 <= 1440` (không tràn ngang).
  - Hero hiển thị rõ `Cao Minh Thông`, `Software Developer // Mobile & Fullstack Systems`, nút `Replay [01]`, các CTA và `OrbitalCoreVisual` (`PTS: 120`, `POINTER-TRACK`).
  - Sticky header (`rgba(8, 9, 12, 0.94)`) giữ chữ rõ ràng khi cuộn qua các section bên dưới.
  - Drawer chi tiết dự án (`createPortal` vào `document.body`) hiển thị đè lên trên header và Lab Dock, không bị cắt mép phải, đóng sạch bằng nút `×` hoặc phím `Esc`.
- **Mobile Touch (`390×844`):**
  - `scrollWidth: 390 <= 390` (không tràn ngang trang).
  - `OrbitalCoreVisual` tự giảm ngân sách hạt xuống `40` (`AUTO-ORBIT`), không phụ thuộc hover.
  - Mục Works chuyển sang **horizontal touch-swipe snap carousel** (`1 / 3 FEATURED WORK (SWIPE)`).
  - Drawer mở dạng bottom-sheet nằm trên Lab Dock, các nút `GitHub Repository` và `Live Demo` không bị che khuất.

---

## 6. Performance & Accessibility Checklist

- [x] Không dựng full portfolio trước khi duyệt Motion Prototype.
- [x] Tối đa 1 `<canvas>` WebGL, tự tạm dừng khi cuộn ra khỏi khung nhìn (`IntersectionObserver`).
- [x] Lazy-load Three.js qua dynamic `import('three')` và có sẵn **SVG Orbital Fallback** khi WebGL không hỗ trợ hoặc tắt.
- [x] Hỗ trợ `prefers-reduced-motion: reduce` (cùng nút test `Motion: FULL / REDUCED` trong Lab Dock).
- [x] Heading tách dòng vẫn giữ nguyên `aria-label` đầy đủ cho screen reader; vùng tách dòng gắn `aria-hidden="true"`.
- [x] Desktop và Mobile có hành vi khác biệt (3D tilt + magnetic CTA trên mouse vs touch-swipe carousel + tap spring trên mobile).
- [x] Không dùng autoplay video nền nặng.
- [x] Đã kiểm tra thực tế trên trình duyệt Chrome ở cả `1440×900` và `390×844`.

