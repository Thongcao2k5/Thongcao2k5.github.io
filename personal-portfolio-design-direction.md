# Design Direction – Cinematic Interactive Personal Portfolio

## 1. Mục tiêu

Xây dựng website Personal Portfolio dành cho sinh viên năm 4 ngành IT chuẩn bị ứng tuyển Intern/Fresher.

Định hướng không phải là một CV online nhiều chữ, mà là một trải nghiệm giới thiệu cá nhân hiện đại, giàu hình ảnh và chuyển động.

**Design direction:** Cinematic Interactive Portfolio

### Nguyên tắc thiết kế

- Ít chữ, nội dung ngắn gọn và có phân cấp rõ ràng.
- Ưu tiên hình ảnh, đồ họa, typography và chuyển động.
- Gây ấn tượng ngay tại màn hình đầu tiên.
- Mỗi section có chuyển động riêng nhưng không gây rối.
- Trải nghiệm phải tốt trên cả Desktop và Mobile.
- Hiệu ứng không được làm giảm khả năng đọc, điều hướng hoặc hiệu năng.
- Thông tin tuyển dụng quan trọng vẫn phải dễ tìm: tên, vị trí ứng tuyển, dự án, GitHub, CV và liên hệ.

Tỷ lệ định hướng tham khảo: khoảng **70% visual / 30% text**. Đây là nguyên tắc sáng tạo, không phải tỷ lệ nội dung cứng.

---

## 2. Design references

Dùng các website sau làm nguồn cảm hứng và phân tích. Không sao chép nguyên mẫu; cần kiểm tra trực tiếp website trước khi quyết định sử dụng một hiệu ứng cụ thể.

| Nguồn | Mục đích tham khảo | Link |
|---|---|---|
| Awwwards | Website có trải nghiệm thị giác và tương tác nổi bật | https://www.awwwards.com/ |
| Recent | Website hiện đại, motion và visual direction | https://recent.design/ |
| Codrops | Demo hiệu ứng frontend, WebGL, transition và tutorial | https://tympanus.net/codrops/ |
| SiteInspire | Layout, typography và portfolio tối giản | https://www.siteinspire.com/ |
| One Page Love | Portfolio một trang và cấu trúc nội dung | https://onepagelove.com/ |
| Dribbble | Ý tưởng UI, card, button, typography và màu sắc | https://dribbble.com/ |
| GSAP | Animation timeline và scroll interaction | https://gsap.com/ |
| Motion | Micro-interaction và animation cho React | https://motion.dev/ |
| Three.js | Đồ họa 3D và WebGL | https://threejs.org/ |
| Lenis | Smooth scrolling | https://lenis.dev/ |

### Website/case study tham khảo

- Angelo: https://onepagelove.com/angelo
- Rebeca Paula case study: https://www.mateuspaula.dev/work/rebeca-paula
- Albino Tonnina: https://albinotonnina.com/
- A1 Gallery – Animated Portfolio: https://www.a1.gallery/websites/animated-portfolio

Các link trên là điểm bắt đầu cho Design Research. Cần kiểm tra tình trạng hoạt động, trải nghiệm mobile và quyền sử dụng asset trước khi áp dụng.

---

## 3. Concept chính: THE PERSONAL SPACE

**Keywords:** Cinematic · Interactive · Minimal · Responsive

Một không gian cá nhân kỹ thuật số, nơi hình ảnh và chuyển động thay thế phần lớn văn bản. Giao diện có thể sử dụng nền tối, typography lớn, điểm nhấn màu có kiểm soát và một vật thể/đồ họa chủ đạo.

### Cấu trúc website

#### 01. Hero – First Impression

- Tên và vị trí ứng tuyển.
- Một câu giới thiệu ngắn.
- Nút xem dự án, tải CV hoặc liên hệ.
- Một visual chủ đạo: 3D object, abstract shape, particle hoặc typography animation.
- Animation xuất hiện có nhịp điệu, không trì hoãn việc đọc nội dung.

#### 02. About – Personal Identity

- Ảnh chân dung hoặc visual cá nhân.
- Giới thiệu tối đa vài câu.
- Trường học, chuyên ngành và định hướng nghề nghiệp.
- Có thể trình bày bằng timeline hoặc card ngắn.

#### 03. Works – Project Showcase

- Chọn 2–4 dự án tốt nhất.
- Mỗi dự án có ảnh/video preview nhẹ, tên, vai trò và tech stack.
- Có liên kết Demo và GitHub nếu phù hợp.
- Desktop: hover preview hoặc card interaction.
- Mobile: swipe carousel hoặc danh sách card dọc; không phụ thuộc hover.

#### 04. Contact – Get in Touch

- Email.
- GitHub.
- LinkedIn.
- CV download.
- Một lời mời liên hệ ngắn.

Không bắt buộc phải có nhiều section như Skills, Certificates, Experience riêng biệt. Có thể tích hợp các thông tin này vào About hoặc Project để giữ trải nghiệm gọn.

---

## 4. Hiệu ứng animation cần nghiên cứu

| Hiệu ứng | Desktop | Mobile |
|---|---|---|
| Animated typography | Character/line reveal, stagger | Line reveal nhẹ |
| 3D floating object | Có thể phản hồi theo chuột | Chuyển động tự động hoặc theo scroll nhẹ |
| Parallax | Nhiều layer có chiều sâu | Giảm số layer và biên độ |
| Project showcase | Hover preview, tilt | Swipe, tap |
| Page transition | Mask, reveal hoặc morph | Fade/slide nhẹ |
| Cursor interaction | Custom cursor nếu thực sự hữu ích | Không dùng custom cursor; dùng touch feedback |
| Background particles | Có thể tương tác với chuột | Giảm mật độ hoặc dùng nền tĩnh |
| Image distortion | Chỉ dùng ở khu vực phù hợp | Tắt hoặc thay bằng transition nhẹ |

### Nguyên tắc sử dụng

- Chọn ít hiệu ứng nhưng làm thật tốt.
- Không để animation cản trở việc đọc hoặc điều hướng.
- Không dùng hover làm cách tương tác duy nhất.
- Không ép người dùng cuộn ngang trên mobile.
- Tôn trọng `prefers-reduced-motion`.
- Có fallback khi WebGL hoặc thiết bị không hỗ trợ.
- Tránh animation liên tục gây phân tâm.

---

## 5. Công nghệ đề xuất

| Công nghệ | Vai trò |
|---|---|
| GSAP + ScrollTrigger | Timeline, scroll animation, parallax và pin section |
| Motion | Hover, tap, spring, transition và micro-interaction |
| Three.js | 3D/WebGL khi visual thực sự cần |
| Rive hoặc SVG | Motion graphics nhẹ, có thể thay thế một số hiệu ứng 3D |
| Lenis | Smooth scrolling nếu không ảnh hưởng accessibility và native behavior |

### Nguyên tắc chọn công nghệ

- Không cần sử dụng tất cả thư viện cùng lúc.
- Ưu tiên CSS/SVG cho hiệu ứng đơn giản.
- Chỉ dùng Three.js khi cần tương tác 3D thực sự.
- Tránh tải thư viện lớn chỉ để tạo một hiệu ứng nhỏ.
- Nếu dùng React, Motion là lựa chọn thuận tiện cho micro-interaction.
- GSAP phù hợp với các timeline và scroll sequence phức tạp.

---

## 6. Tiêu chuẩn Desktop và Mobile

Mobile không phải phiên bản Desktop bị thu nhỏ. Cần thiết kế hành vi riêng theo thiết bị.

### Desktop

- Có thể sử dụng cursor interaction, hover preview và parallax nhiều lớp.
- Tận dụng không gian rộng cho typography và project showcase.
- Chuyển động cần mượt, không làm giật scroll.
- Không để hiệu ứng che nội dung hoặc nút thao tác.

### Mobile

- Ưu tiên thao tác chạm, vuốt và cuộn tự nhiên.
- Giảm số lượng particle, layer và độ phức tạp 3D.
- Không phụ thuộc hover.
- Không dùng custom cursor.
- Giảm hoặc bỏ các hiệu ứng gây nóng máy, hao pin.
- Nút bấm đủ lớn và dễ thao tác.
- Kiểm tra cả màn hình nhỏ và thiết bị cấu hình trung bình.

### Performance & accessibility

- Lazy-load hình ảnh và asset không nằm trong màn hình đầu.
- Dùng ảnh đúng kích thước, định dạng tối ưu và responsive images.
- Tối ưu model, texture và shader nếu sử dụng WebGL.
- Tránh autoplay video nền dung lượng lớn.
- Giữ nội dung chính hiển thị được khi JavaScript hoặc WebGL lỗi.
- Hỗ trợ bàn phím, focus state, contrast và reduced motion.
- Kiểm tra Lighthouse và hiệu năng thực tế trên điện thoại.

---

## 7. Design research workflow cho Coding Agent

### Giai đoạn 1 – Research

1. Mở và khảo sát các nguồn tham khảo.
2. Chọn 5–7 website/case study có chất lượng.
3. Ghi nhận URL, ảnh chụp, layout, typography, màu sắc và hiệu ứng.
4. Phân loại theo Hero, About, Project Showcase, Navigation và Transition.
5. Đánh giá trải nghiệm trên cả Desktop và Mobile.

### Giai đoạn 2 – Motion prototype

Tạo một trang thử nghiệm riêng với 5–7 hiệu ứng:

1. Text reveal.
2. Scroll reveal/parallax.
3. Interactive project card.
4. Page/section transition.
5. 3D hoặc abstract visual.
6. Hover/tap micro-interaction.
7. Mobile-specific motion.

Mỗi hiệu ứng cần có bản Desktop và Mobile, hoặc giải thích rõ vì sao mobile dùng biến thể khác.

### Giai đoạn 3 – Review

- Chạy thử trên Desktop và điện thoại thật.
- Kiểm tra scroll, touch, animation và khả năng đọc.
- Đo hiệu năng, kiểm tra thiết bị cấu hình trung bình.
- Loại bỏ hiệu ứng đẹp nhưng gây lag hoặc khó sử dụng.

### Giai đoạn 4 – Implementation

Chỉ sau khi duyệt motion prototype mới triển khai website hoàn chỉnh theo concept THE PERSONAL SPACE.

---

## 8. Prompt giao cho Coding Agent

```text
TASK: DESIGN RESEARCH & MOTION PROTOTYPE
PROJECT: THE PERSONAL SPACE – PERSONAL PORTFOLIO

ROLE
Act as a Senior Creative Developer, Motion Designer and UI/UX Designer.

OBJECTIVE
Research and create a cinematic, interactive and minimal personal portfolio
for a final-year IT student applying for Intern/Fresher positions.

CORE DESIGN PRINCIPLES
- Minimal text; visual-first presentation.
- Strong first impression in the hero section.
- Premium typography and carefully selected colors.
- Smooth, purposeful animation.
- Excellent experience on Desktop and Mobile.
- Professional and easy to navigate.
- Performance and accessibility are mandatory.

REFERENCE SOURCES
https://www.awwwards.com/
https://recent.design/
https://tympanus.net/codrops/
https://www.siteinspire.com/
https://onepagelove.com/
https://gsap.com/
https://motion.dev/
https://threejs.org/
https://lenis.dev/

TASK 1 – RESEARCH
- Inspect relevant live websites and demos.
- Select 5–7 high-quality references.
- Record the exact URL and relevant design/animation details.
- Analyze hero, typography, project showcase, transitions and mobile behavior.
- Do not copy complete websites or assets.

TASK 2 – DESIGN DIRECTION
- Propose 2–3 visual directions.
- Prefer a cinematic dark visual direction, but keep content readable.
- Keep the website concise and avoid long paragraphs.
- Select one direction and explain why it fits a recruitment portfolio.

TASK 3 – MOTION PROTOTYPE
Build a separate prototype demonstrating:
1. Animated typography.
2. Scroll reveal or parallax.
3. Interactive project cards.
4. Section/page transition.
5. A lightweight 3D or abstract visual.
6. Hover/tap micro-interactions.
7. Mobile-specific animation behavior.

TASK 4 – RESPONSIVE & PERFORMANCE
- Desktop and Mobile must have appropriate motion behavior.
- Do not rely on hover on touch devices.
- Reduce particle count and 3D complexity on mobile.
- Respect prefers-reduced-motion.
- Provide fallbacks for unsupported WebGL or weak devices.
- Avoid heavy autoplay background videos.
- Test touch, scroll, readability and performance.

DELIVERABLES
- Design Research Report with reference URLs.
- Selected Design Direction.
- Animation Specification.
- Working Motion Prototype.
- Desktop and Mobile review notes.
- Performance and accessibility checklist.

IMPORTANT
Do not build the full portfolio before the motion prototype is reviewed.
Do not sacrifice usability or performance for visual effects.
Do not invent reference URLs or claim an effect was tested if it was not.
```

---

## 9. Definition of Done

Portfolio chỉ được xem là hoàn thành khi:

- [ ] Giao diện có dấu ấn riêng, không giống template CV đại trà.
- [ ] Nội dung ngắn gọn, thông tin quan trọng dễ tìm.
- [ ] Có Hero, About, Projects và Contact.
- [ ] Animation hoạt động tốt trên Desktop.
- [ ] Animation có phương án riêng cho Mobile.
- [ ] Không phụ thuộc hover trên màn hình cảm ứng.
- [ ] Không có lỗi layout hoặc scroll trên các kích thước màn hình phổ biến.
- [ ] Có fallback và Reduced Motion.
- [ ] Các link GitHub, Demo, CV và Contact hoạt động.
- [ ] Hiệu năng được kiểm tra trên thiết bị thật.

**Kết quả mong muốn:** Một Portfolio ít chữ, giàu hình ảnh, chuyển động ấn tượng nhưng vẫn chuyên nghiệp, dễ sử dụng và đủ nhẹ để chạy tốt trên cả PC lẫn điện thoại.
