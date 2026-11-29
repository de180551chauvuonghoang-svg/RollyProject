<div align="center">

<img src="./frontend/public/logos/rolly-brand-logo.jpg" alt="Rolly LMS Brand Monogram" width="140" style="border-radius: 28px; box-shadow: 0 20px 40px rgba(0,0,0,0.4); margin-bottom: 16px;"/>

# Rolly LMS — Hệ Thống Đào Tạo & Đánh Giá F&B Bằng AI Voice
### *B2B SaaS Hospitality Excellence Suite • Realtime AI Voice Simulation • Michelin SOP Standard*

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6_Turbopack-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.14+-88CE02?style=for-the-badge&logo=greensock)](https://gsap.com/)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-blueviolet?style=for-the-badge)](https://lenis.darkroom.engineering/)
[![React Bits](https://img.shields.io/badge/React_Bits-UI_Kit-F59E0B?style=for-the-badge)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-1.5_Flash-8E75B2?style=for-the-badge&logo=google)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-Proprietary-gold?style=for-the-badge)](#)

*Giải pháp chuyển đổi số đào tạo nhân sự F&B & Hospitality 5 sao đạt chuẩn phong thái Michelin Guide thông qua đối thoại thời gian thực cùng AI Voice đa nhân vật.*

---

</div>

## 📋 Mục Lục

- [1. Giới thiệu & Bối cảnh](#1-giới-thiệu--bối-cảnh)
- [2. Bộ Nhận Diện Thương Hiệu (Brand Identity)](#2-bộ-nhận-diện-thương-hiệu-brand-identity)
- [3. Hệ Thống Thiết Kế UI/UX & Chuẩn Kiến Trúc Cốt Lõi](#3-hệ-thống-thiết-kế-uiux--chuẩn-kiến-trúc-cốt-lõi)
- [4. Tính năng cốt lõi & Hai Cổng Hệ Thống (Dual-Portal)](#4-tính-năng-cốt-lõi--hai-cổng-hệ-thống-dual-portal)
- [5. Mô phỏng Âm thanh WebGL Liquid Voice (Pin UI)](#5-mô-phỏng-âm-thanh-webgl-liquid-voice-pin-ui)
- [6. Kiến trúc hệ thống (System Architecture)](#6-kiến-trúc-hệ-thống-system-architecture)
- [7. Cấu trúc thư mục Monorepo](#7-cấu-trúc-thư-mục-monorepo)
- [8. Danh mục đường dẫn (Routes Directory)](#8-danh-mục-đường-dẫn-routes-directory)
- [9. Hướng dẫn cài đặt & Khởi chạy](#9-hướng-dẫn-cài-đặt--khởi-chạy)
- [10. Quy chuẩn phát triển (Team Conventions)](#10-quy-chuẩn-phát-triển-team-conventions)
- [11. Đội ngũ thực hiện](#11-đội-ngũ-thực-hiện)

---

## 1. Giới thiệu & Bối cảnh

### 🔴 Thực trạng ngành F&B (Hospitality Pain Points)
- **Tỷ lệ nghỉ việc cao:** Tỷ lệ biến động nhân sự F&B từ 30%–40%/năm, thời gian gắn bó trung bình chỉ 3–6 tháng.
- **Chi phí đào tạo thủ công đắt đỏ:** Quản lý và nhân sự kỳ cựu liên tục mất hàng chục giờ mỗi tuần để kèm cặp nhân sự mới.
- **Chất lượng dịch vụ không đồng nhất:** Thiếu công cụ đo lường khách quan về phản xạ ứng biến bàn tiệc, kiến thức rượu vang (Sommelier) và quy chuẩn SOP khi gặp tình huống khẩn cấp.

### 🟢 Giải pháp đột phá từ Rolly LMS
**Rolly LMS** là nền tảng SaaS B2B cung cấp giải pháp luyện tập nhập vai AI Voice thời gian thực (Role-play Simulation):
1. **AI Voice Persona:** Nhân viên đối thoại trực tiếp bằng giọng nói với các khách hàng ảo (khách sành sỏi nếm rượu vang, khách VIP khó tính, khách khiếu nại món, khách dị ứng đổi món đột xuất).
2. **Chấm điểm Rubric tự động:** Phân tích **Ngữ điệu giọng nói (Tone of Voice)**, **Độ chuẩn xác từ ngữ SOP** và **Thời gian phản xạ dưới 3 giây**.
3. **Phân quyền 2 cổng thông tin riêng biệt (Dual-Portal):** Cổng dành cho **Nhân sự/Học viên (Employee)** và Cổng dành cho **Chủ cơ sở/Quản lý (Client Enterprise)**.

---

## 2. Bộ Nhận Diện Thương Hiệu (Brand Identity)

- **Logo chính thức:** Biểu tượng **Kinetic Soundwave Monogram 'R'** — chữ cái 'R' được uốn lượn từ dải kính quang học trong suốt kết hợp sóng âm thanh đa tầng phát sáng ánh vàng champagne và xanh sapphire trên nền đá đen bóng.
- **Bảng màu chủ đạo (Color Palette):**
  - **Dark Slate / Obsidian:** `bg-slate-950` (`#020617`), `bg-slate-900` (`#0f172a`) — tạo chiều sâu không gian cao cấp.
  - **Champagne Gold (Điểm nhấn Hoàng gia):** `amber-400` / `amber-500` / `amber-600` — biểu trưng cho chuẩn mực Michelin 5 sao và danh giá ngành ẩm thực.
  - **Sapphire Ambient Glow:** `blue-600/10` đến `blue-900/20` — ánh sáng công nghệ tương lai của Voice AI Realtime.
- **Hệ thống Nút bấm Cao cấp (Universal Button System):**
  - **Light Mode:** Gradient Vàng Mật Ong / Cognac quý tộc (`from-amber-500 via-amber-600 to-amber-700`) với độ tương phản văn bản đạt chuẩn WCAG AAA.
  - **Dark Mode:** Gradient Vàng Sâm Panh phát sáng (`from-amber-400 via-amber-500 to-amber-600`), chữ màu đá đen (`text-slate-950 font-extrabold`) kèm viền vàng mảnh (`border-amber-300/40`) và ánh hào quang (`shadow-amber-500/25`).

---

## 3. Hệ Thống Thiết Kế UI/UX & Chuẩn Kiến Trúc Cốt Lõi

Mọi tác vụ giao diện trên toàn bộ hệ thống Rolly Project tuân thủ nghiêm ngặt **Bộ 3 Công Cụ Cốt Lõi**:

1. **Lenis (`@studio-freight/lenis`):**
   - Đảm bảo trải nghiệm cuộn quán tính 60fps mượt mà như các website công nghệ đỉnh cao của Apple và Stripe thông qua `@/components/providers/SmoothScrollProvider`.
2. **GSAP & @gsap/react:**
   - Kỹ thuật chuyển động chất lỏng (Fluid Motion), hoạt ảnh xuất hiện đồng bộ theo nhịp (`stagger`), hiệu ứng ScrollTrigger khi người dùng khám phá từng phân đoạn nội dung.
3. **React Bits:**
   - Thư viện thành phần tương tác cao:
     - `SpotlightCard`: Thẻ có tâm sáng rọi theo con trỏ chuột (`amber` / `blue`).
     - `ShinyText`: Chữ kim loại lấp lánh phản quang tự động.
     - `DecryptedText`: Ký tự giải mã số công nghệ cao khi xuất hiện.
     - `Magnet`: Nút bấm nam châm hút theo đầu ngón tay hoặc con trỏ chuột.
     - `BlurText`: Hoạt ảnh văn bản mờ ảo hội tụ sắc nét.

---

## 4. Tính năng cốt lõi & Hai Cổng Hệ Thống (Dual-Portal)

### 🧑‍💼 Cổng Học Viên / Nhân Sự (Employee Portal)
- **Kho tài liệu SOP đa phương tiện (`/courses`):** Danh mục 18 bài học chuẩn hóa (chiết vang Decanter, tiếp đón VVIP trễ hẹn, xử lý dị ứng thực phẩm, nghệ thuật Upsell tasting menu).
- **Phòng chọn kịch bản Role-play AI (`/roleplay`):** 16 kịch bản phân cấp độ (Cơ bản đến Master/VVIP), hiển thị kỷ lục điểm số và hộp mẹo phong thái Michelin.
- **Hệ thống Gamification & Cấp bậc:** Lộ trình thăng tiến trực quan (Ví dụ: Sommelier Level 2 - Advanced Specialist, tiến độ 68%, huy hiệu Cellar Master).

### 🏢 Cổng Quản Lý / Chủ Nhà Hàng (Client Enterprise Portal)
- **Bảng điều hành chi nhánh (`/client/dashboard`):** Đo lường tỷ lệ tuân thủ SOP (94.6%), tổng giờ luyện tập AI, và danh sách cảnh báo tình huống nhân sự còn yếu.
- **Quản lý danh sách nhân sự (`/client/employees`):** Quản lý hồ sơ, cấp bậc, tỷ lệ hoàn thành bài học và điểm đánh giá thực chiến của từng nhân viên.
- **Quản lý kho SOP độc quyền (`/client/sop-library`):** Upload tài liệu thực đơn Tasting Menu, Wine List và quy trình nội bộ riêng biệt của cơ sở.
- **Cấu hình Kịch bản & Prompt AI (`/client/scenarios`):** Tùy biến tính cách nhân vật ảo, độ khó và tiêu chí chấm điểm theo yêu cầu từng thương hiệu.
- **Báo cáo chuyên sâu & Radar năng lực (`/client/reports`):** Thống kê thời gian phản xạ (2.4s) và chỉ số gia tăng doanh thu bán kèm (+26.4%).
- **Cài đặt cơ sở & Bảo mật Multi-tenant (`/client/settings`):** Cách ly dữ liệu nhiều chi nhánh thông qua Row-Level Security (RLS).

### 🌟 Footer VIP Concierge Mới (`LandingFooter.tsx`)
- Thẻ rọi sáng `SpotlightCard` đăng ký nhận tư vấn và 20 kịch bản tình huống Michelin 2026.
- Chỉ số vận hành thời gian thực: `● 99.98% SLA • AI Voice Engine v2.4 Live`.
- Bố cục 4 cột đạt chuẩn quốc tế: Thương hiệu, Học viên & Luyện tập, Doanh nghiệp & Quản lý, Tiêu chuẩn chứng nhận Michelin SOP & ISO 27001.

---

## 5. Mô phỏng Âm thanh WebGL Liquid Voice (Pin UI)

Component `LiquidVoice.tsx` giả lập thu âm tương tác thời gian thực ứng dụng **WebGL 2 Shaders**:
- **Bề mặt kính lỏng (Liquid Glass Shader):** Khúc xạ ánh sáng thực qua Signed Distance Field (SDF), viền tán sắc cầu vồng (dispersion) và ánh sáng lóa hai chiều (glare).
- **Đồng bộ vị trí Sub-pixel:** Cơ chế theo dõi kích thước layout liên tục từng frame, đảm bảo nút micro HTML và giọt kính WebGL luôn đồng tâm tuyệt đối ($\Delta x < 0.1\text{px}$) bất chấp các hoạt ảnh CSS transform và responsive.

---

## 6. Kiến trúc hệ thống (System Architecture)

```
┌────────────────────────────────────────────────────────────────────────┐
│                          CLIENT APPLICATION                            │
│                  Next.js 16 (App Router + Turbopack)                   │
│        Tailwind CSS v4 • Lenis Smooth Scroll • GSAP Animations         │
│  ┌──────────────────────┐    ┌──────────────────────────────────────┐  │
│  │   Employee Portal    │    │       Client Enterprise Portal       │  │
│  │   (/courses, ...)    │    │          (/client/..., ...)          │  │
│  └──────────────────────┘    └──────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │   UI Components: React Bits, Pin UI LiquidVoice, Sakuga Button   │  │
│  └──────────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ HTTPS / WSS Streaming
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                           BACKEND API ENGINE                           │
│                    FastAPI (Python 3.11+ / AsyncIO)                    │
│  ┌───────────────────┬──────────────────────────────────────────────┐  │
│  │  Auth & RBAC      │  SOP Knowledge Manager (RAG / Vector)        │  │
│  ├───────────────────┼──────────────────────────────────────────────┤  │
│  │  AI Voice Engine  │  Scoring & Rubric Analytics (Tone & Speed)   │  │
│  └───────────────────┴──────────────────────────────────────────────┘  │
└───────────────┬────────────────────────────────┬───────────────────────┘
                │                                │
                ▼                                ▼
┌─────────────────────────────┐        ┌────────────────────────┐
│       SUPABASE / PGSQL      │        │    GOOGLE GEMINI AI    │
│  Multi-Tenant Isolation RLS │        │   Gemini 1.5 Flash     │
│  Tenant ID: Organization    │        │   Realtime Voice/Text  │
└─────────────────────────────┘        └────────────────────────┘
```

---

## 7. Cấu trúc thư mục Monorepo

```bash
RollyProject/
├── docs/                                    # Tài liệu kiến trúc & đặc tả kỹ thuật
│   └── technical.md                         # Đặc tả chi tiết 9 phần (RLS, API, Schema)
│
├── frontend/                                # Next.js 16 App Router
│   ├── public/
│   │   ├── logos/
│   │   │   └── rolly-brand-logo.jpg         # Monogram 'R' Brand Logo chính thức
│   │   ├── favicon.ico                      # Multi-res Favicon (16x16, 32x32, 48x48)
│   │   ├── icon.png                         # App Icon PNG
│   │   └── icon.svg                         # Vector Icon SVG
│   │
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx                   # Root Layout tích hợp Lenis Provider
│   │   │   ├── page.tsx                     # Landing Page chính với GSAP & React Bits
│   │   │   │
│   │   │   ├── (auth)/                      # Nhóm trang Đăng nhập / Đăng ký
│   │   │   │   ├── layout.tsx               # Ambient Glassmorphism Auth Layout
│   │   │   │   ├── login/page.tsx           # /login (SCR-EMP-01B)
│   │   │   │   └── register/page.tsx        # /register (SCR-EMP-01)
│   │   │   │
│   │   │   ├── (employee)/                  # 🟢 Portal Học viên / Nhân viên
│   │   │   │   ├── layout.tsx               # Layout Portal cá nhân
│   │   │   │   ├── courses/page.tsx         # /courses (SCR-EMP-02)
│   │   │   │   └── roleplay/page.tsx        # /roleplay (SCR-EMP-02B)
│   │   │   │
│   │   │   └── (client)/                    # 🔴 Portal Quản trị viên Doanh nghiệp
│   │   │       └── client/
│   │   │           ├── layout.tsx           # Layout Client Portal (Navy & Gold)
│   │   │           ├── dashboard/page.tsx   # /client/dashboard
│   │   │           ├── employees/page.tsx   # /client/employees
│   │   │           ├── sop-library/page.tsx # /client/sop-library
│   │   │           ├── scenarios/page.tsx   # /client/scenarios
│   │   │           ├── reports/page.tsx     # /client/reports
│   │   │           └── settings/page.tsx    # /client/settings
│   │   │
│   │   ├── components/
│   │   │   ├── common/                      # RollyLogo, Header, Footer, LandingFooter, ThemeToggle
│   │   │   ├── layout/                      # Sub-layouts riêng: employee/ & client/
│   │   │   ├── modules/                     # Modules nghiệp vụ: auth/, employee/, client/
│   │   │   ├── pinui/                       # WebGL Liquid Voice & Liquid Tabs
│   │   │   ├── providers/                   # SmoothScrollProvider (Lenis)
│   │   │   ├── reactbits/                   # SpotlightCard, ShinyText, DecryptedText, Magnet, BlurText
│   │   │   └── sakuga/                      # SakugaButton, SakugaRating, SakugaToggle
│   │   │
│   │   ├── constants/                       # APP_ROUTES tập trung
│   │   └── context/                         # SidebarContext (Quản lý Drawer Mobile)
│   │
│   └── package.json
│
└── backend/                                 # FastAPI Backend Service
    ├── app/
    │   ├── api/v1/endpoints/                # API Endpoints: auth, courses, scenarios, reports
    │   ├── core/                            # Cấu hình config.py, JWT, Security
    │   └── main.py                          # Entry point ứng dụng FastAPI
    └── requirements.txt
```

---

## 8. Danh mục đường dẫn (Routes Directory)

| Cổng | Vai trò | Mục đích | Đường dẫn URL |
| :--- | :--- | :--- | :--- |
| **Landing** | Tất cả | Trang giới thiệu nền tảng & Trải nghiệm Voice AI | `/` |
| **Auth** | Khách | Đăng nhập tài khoản | `/login` |
| **Auth** | Khách | Đăng ký tài khoản nhân sự | `/register` |
| **Employee** | Học viên | Kho tài liệu SOP & Dashboard cá nhân | `/courses` |
| **Employee** | Học viên | Chọn kịch bản Role-play AI Voice | `/roleplay` |
| **Client** | Quản lý | Bảng điều hành tổng quan chi nhánh | `/client/dashboard` |
| **Client** | Quản lý | Quản lý danh sách 24 nhân sự | `/client/employees` |
| **Client** | Quản lý | Kho tài liệu & Upload SOP nhà hàng | `/client/sop-library` |
| **Client** | Quản lý | Cấu hình kịch bản & AI Voice Persona | `/client/scenarios` |
| **Client** | Quản lý | Báo cáo phân tích hiệu suất đào tạo | `/client/reports` |
| **Client** | Quản lý | Cài đặt cơ sở & Phân quyền RLS Key | `/client/settings` |

---

## 9. Hướng dẫn cài đặt & Khởi chạy

### 📦 Yêu cầu môi trường
- **Node.js:** phiên bản `18.18+` hoặc `20+`
- **Python:** phiên bản `3.11+`
- **Git**

### 💻 1. Khởi chạy Frontend (Next.js 16 Turbopack)
```bash
# Di chuyển vào thư mục frontend
cd frontend

# Cài đặt dependencies
npm install

# Khởi chạy server phát triển (Port 3000)
npm run dev

# Kiểm tra build production tối ưu hóa
npm run build
```
Truy cập giao diện tại: [http://localhost:3000](http://localhost:3000)

### ⚙️ 2. Khởi chạy Backend (FastAPI)
```bash
# Di chuyển vào thư mục backend
cd backend

# Khởi tạo môi trường ảo Python
python -m venv .venv

# Kích hoạt môi trường ảo (Windows PowerShell)
.\.venv\Scripts\Activate.ps1

# Cài đặt thư viện
pip install -r requirements.txt

# Thiết lập file cấu hình môi trường
copy .env.example .env

# Chạy server FastAPI (Port 8000)
uvicorn app.main:app --reload
```
Truy cập tài liệu API tự động tại Swagger: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 10. Quy chuẩn phát triển (Team Conventions)

- **Quy tắc đặt tên nhánh (Branch Naming):**
  - Frontend: `frontend/<ten-chuc-nang>/<ten-thanh-vien>`
  - Backend: `backend/<ten-chuc-nang>/<ten-thanh-vien>`
- **Chuẩn Commit (Conventional Commits):**
  - `feat(...)`: Thêm tính năng hoặc màn hình mới
  - `fix(...)`: Sửa lỗi giao diện hoặc logic
  - `refactor(...)`: Tái cấu trúc thư mục, tối ưu hóa code
  - `docs(...)`: Cập nhật tài liệu
- **Chuẩn Responsive Mobile-First:**
  - Mọi giao diện phải hiển thị hoàn hảo từ màn hình nhỏ nhất **320px** đến Desktop **1440px+**.
  - Tuyệt đối không để xảy ra lỗi tràn chiều ngang (Horizontal Scrollbar).
  - Vùng chạm cảm ứng đạt tối thiểu **44px** (`min-h-[44px]`).

---

## 11. Đội ngũ thực hiện

| Vai trò | Thành viên | Nhiệm vụ chính |
| :--- | :--- | :--- |
| **Team Lead** | Khánh Huyền | Quản lý tiến độ, điều phối dự án |
| **Engineering IC** | Hoàng Châu | Kiến trúc hệ thống, Frontend Next.js, UI/UX Standards, AI Integration |
| **Engineering Member** | Đạt Đinh | Backend FastAPI, Database Schema, Testing |
| **Marketing IC** | Ngọc Hân | Nghiên cứu thị trường F&B, định vị sản phẩm B2B |
| **Marketing Member** | Vân An | Truyền thông & Nội dung giáo trình SOP |
| **Finance IC** | Cát Tiên | Mô hình doanh thu SaaS, tài chính & chi phí hạ tầng |

---

<div align="center">
  <sub>© 2026 Rolly Academy &amp; LMS Portal • Tiêu chuẩn đào tạo F&amp;B 5 sao quốc tế</sub>
</div>
