# Rolly Project: Universal UI/UX Design System & Architectural Standards

Mọi tác vụ thiết kế, xây dựng, chỉnh sửa hoặc tối ưu hóa giao diện người dùng (UI/UX) trong dự án **Rolly Project** BẮT BUỘC phải tuân thủ và gọi đến bộ 3 công cụ cốt lõi:

---

## 1. Bộ 3 Công cụ Tiêu chuẩn Bắt buộc (Core UI/UX Tooling)

### 🌊 1. Lenis (Smooth Scroll - Cuộn trang êm ái như Apple)
- **Mục tiêu:** Mọi trang, modal, hoặc container cuộn dài phải sử dụng hệ thống cuộn mượt của Lenis qua `SmoothScrollProvider`.
- **Nguyên tắc:** 
  - Không để trang web dùng thanh cuộn mặc định giật khựng.
  - Luôn đảm bảo đồng bộ ticker giữa Lenis và GSAP ScrollTrigger để không bị lag hoặc lệch khung hình khi cuộn.
  - Provider toàn cục được đặt tại `@/components/providers/SmoothScrollProvider`.

### ⚡ 2. GSAP & @gsap/react (Chuyển động & Hiệu ứng Chuyên nghiệp)
- **Mục tiêu:** Tạo chuyển động có hồn, mượt mà chuẩn 60–120 FPS cho mọi màn hình.
- **Nguyên tắc ứng dụng:**
  - **Page & Section Reveals:** Sử dụng `useGSAP()` và `gsap.from()` cho tiêu đề, nội dung, banner khi xuất hiện trên màn hình (staggered entrance với easing `power3.out`).
  - **Micro-interactions:** Hiệu ứng tương tác mượt mà khi hover, active, mở drawer/modal.
  - **ScrollTrigger:** Kích hoạt chuyển động theo tầm mắt khi cuộn trang đến vị trí tương ứng.

### ✨ 3. React Bits (Thư viện Linh kiện Tương tác Đỉnh cao)
- **Vị trí thư viện:** `@/components/reactbits` (Import trực tiếp từ barrel `@/components/reactbits`).
- **Các linh kiện chủ lực:**
  - `SpotlightCard`: Dùng cho TẤT CẢ các thẻ danh sách (Courses, Scenarios, Features, Stat cards, Auth card). Con trỏ chuột đi đến đâu sẽ tạo quầng sáng radial lướt theo làm nổi bật viền kính và nội dung.
  - `ShinyText`: Dùng cho các dải huy hiệu (badges, pill tags, tiêu đề 5 sao) để tạo hiệu ứng quét ánh sáng chuyển động liên tục.
  - `DecryptedText`: Dùng cho các số liệu thống kê AI, chỉ số phần trăm %, hoặc tiêu đề công nghệ (hiệu ứng giải mã ma trận số liệu).
  - `Magnet`: Dùng bọc ngoài các nút bấm hành động chính (Primary CTA buttons, floating action icons) để tạo lực hút nam châm theo con trỏ chuột.
  - `BlurText`: Dùng cho các tiêu đề chính (Hero Headline) để hiển thị chữ từ độ mờ nét căng chuyển động nhịp nhàng.

---

## 2. Ngôn ngữ Thị giác (Visual Identity & Design Tokens)
- **Thương hiệu:** Monogram 'R' điêu khắc từ kính quang học lỏng (Liquid Chrome & Optical Glass).
- **Màu sắc chủ đạo:**
  - Nền tối: Deep Sapphire / Dark Slate (`#0B1120`, `#020617`, `#0F172A`).
  - Điểm nhấn ánh sáng: Champagne Gold (`#F5E6C8`, `#E5C07B`, `#FBBF24`) và Silver White.
  - Tránh các khối màu xanh dương/cyan chói gắt (`bg-blue-600` đặc cứng trên các tiêu đề).
- **Chất liệu:** Kính mờ cao cấp (`backdrop-blur-xl`), viền phản xạ ánh sáng (`border-white/10 dark:border-white/10`), đổ bóng có chiều sâu.

---

## 3. Quy trình Kiểm định UI/UX khi hoàn thành (Checklist)
Trước khi bàn giao bất kỳ trang hoặc component UI nào:
1. [ ] Đã có quầng sáng tương tác chuột (`SpotlightCard` hoặc `Magnet`)?
2. [ ] Đã có chuyển động xuất hiện tuần tự mượt mà (`GSAP` / `useGSAP`)?
3. [ ] Đã có điểm nhấn ánh sáng tinh tế (`ShinyText` hoặc `DecryptedText`)?
4. [ ] Thanh cuộn có hoạt động mượt mà với `Lenis` không?
5. [ ] Hoàn toàn tương thích và hiển thị hoàn hảo trên cả Mobile và Desktop?
