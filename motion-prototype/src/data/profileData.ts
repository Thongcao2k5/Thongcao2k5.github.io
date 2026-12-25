export type Locale = 'vi' | 'en';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: LocalizedText;
  role: LocalizedText;
  year: string;
  previewImage: string;
  extraImages?: string[];
  summary: LocalizedText;
  architectureNote: LocalizedText;
  teamRole: LocalizedText;
  problemSolved: LocalizedText;
  outcome: LocalizedText;
  stack: string[];
  accent: string;
  repoUrl: string;
  demoUrl?: string;
  videoUrl?: string;
  metrics: { label: LocalizedText; value: string }[];
}

export const OWNER_PROFILE = {
  fullName: 'Cao Minh Thông',
  shortTag: 'CMT',
  role: 'Software Developer',
  focus: 'Mobile & Fullstack',
  location: {
    vi: 'TP. Hồ Chí Minh',
    en: 'Ho Chi Minh City',
  },
  email: 'minhthong0610.it@gmail.com',
  phone: '0345459907',
  githubUrl: 'https://github.com/Thongcao2k5',
  avatarUrl: '', // TODO: Gắn ảnh cá nhân (vd: './avatar.jpg' đặt trong public/)
  cvUrl: '', // TODO: Gắn đường dẫn CV PDF (vd: './Cao-Minh-Thong-CV.pdf' hoặc link Google Drive)
  linkedinUrl: '', // TODO: Gắn link LinkedIn (vd: 'https://www.linkedin.com/in/...')
  education: {
    schoolName: {
      vi: 'Đại học Công nghệ TP.HCM (HUTECH)',
      en: 'HUTECH University',
    },
    schoolUrl: 'https://www.hutech.edu.vn/',
    major: {
      vi: 'Công nghệ Phần mềm · Công nghệ Thông tin',
      en: 'Software Engineering · Information Technology',
    },
    gpa: '3.51 / 4.0',
    readiness: {
      vi: 'Sinh viên năm 4 · Sẵn sàng Intern / Fresher',
      en: 'Final-year Student · Open for Intern / Fresher',
    },
  },
  tagline: {
    vi: 'Mình là sinh viên năm 4 CNTT tại TP. Hồ Chí Minh, đam mê phát triển ứng dụng di động Flutter, nền tảng web full-stack và hệ thống backend tối ưu cho Cloud.',
    en: "I'm a final-year IT student based in Ho Chi Minh City, passionate about building Flutter mobile apps, full-stack web platforms, and cloud-ready backend APIs.",
  },
};

export const UI_COPY = {
  nav: {
    about: { vi: 'Giới thiệu', en: 'About' },
    works: { vi: 'Dự án', en: 'Works' },
    contact: { vi: 'Liên hệ', en: 'Contact' },
  },
  hero: {
    badgeStatus: {
      vi: 'SẴN SÀNG INTERN / FRESHER',
      en: 'OPEN FOR INTERN / FRESHER',
    },
    viewWorks: { vi: 'Xem dự án', en: 'View Projects' },
    viewCv: { vi: 'Xem CV', en: 'View CV' },
    linkedin: 'LinkedIn',
    linkedinPending: {
      vi: 'LinkedIn (gắn link sau)',
      en: 'LinkedIn (coming soon)',
    },
    copyEmail: { vi: 'Copy Email', en: 'Copy Email' },
    copiedEmail: { vi: 'Đã chép Email', en: 'Email Copied' },
  },
  aboutSection: {
    kicker: { vi: '02 / GIỚI THIỆU', en: '02 / ABOUT' },
    title: {
      vi: 'Công nghệ Phần mềm — HUTECH',
      en: 'Software Engineering at HUTECH',
    },
    note: {
      vi: 'Sinh năm 2005 tại TP. Hồ Chí Minh · GPA 3.51/4.0. Định hướng phát triển phần mềm từ giao diện người dùng di động đến API và cơ sở dữ liệu.',
      en: 'Born in 2005 in Ho Chi Minh City · GPA 3.51/4.0. Focused on end-to-end software development from mobile interfaces to APIs and databases.',
    },
    educationKicker: {
      vi: 'HỌC VẤN · CHUYÊN NGÀNH · GPA',
      en: 'EDUCATION · MAJOR · GPA',
    },
    majorLabel: { vi: 'Chuyên ngành', en: 'Major' },
    gpaLabel: 'GPA',
    cards: [
      {
        label: { vi: 'MOBILE DEVELOPMENT', en: 'MOBILE DEVELOPMENT' },
        title: 'Flutter & Dart',
        desc: {
          vi: 'Phát triển ứng dụng đa nền tảng cho Android, Windows và Web với kiến trúc rõ ràng và UI/UX mượt mà.',
          en: 'Cross-platform apps for Android, Windows, and Web with structured state management and responsive UI.',
        },
      },
      {
        label: { vi: 'BACKEND & API', en: 'BACKEND & API' },
        title: 'Node.js · ASP.NET Core 9',
        desc: {
          vi: 'Xây dựng REST API, phân quyền RBAC, xử lý dữ liệu thời gian thực và tích hợp thanh toán, OAuth.',
          en: 'REST APIs, role-based access control, real-time communication, payment gateways, and OAuth integration.',
        },
      },
      {
        label: { vi: 'DATABASE & SYSTEM', en: 'DATABASE & SYSTEM' },
        title: 'PostgreSQL · SQL Server',
        desc: {
          vi: 'Thiết kế schema chuẩn hóa, quản lý migration và tối ưu truy vấn cho hệ thống vận hành thực tế.',
          en: 'Normalized schema design, structured migrations, and query reliability for production-style systems.',
        },
      },
      {
        label: { vi: 'WORKFLOW & DESIGN', en: 'WORKFLOW & DESIGN' },
        title: 'Scrum · Jira · Figma · GitHub',
        desc: {
          vi: 'Vận hành dự án theo Sprint Scrum/Agile, quản lý task & bug trên Jira, thiết kế UI với Figma và quản lý mã nguồn chuẩn GitHub Flow.',
          en: 'Sprint-based Scrum/Agile delivery, task & bug tracking in Jira, UI design in Figma, and structured GitHub Flow.',
        },
      },
    ],
  },
  worksSection: {
    kicker: { vi: '03 / DỰ ÁN', en: '03 / WORKS' },
    title: { vi: 'Dự án tiêu biểu', en: 'Selected Projects' },
    note: {
      vi: 'Các hệ thống thực tế mình trực tiếp thiết kế và phát triển từ Mobile App, Web Admin đến Backend API.',
      en: 'Real-world systems I designed and built end-to-end across Mobile Apps, Web Dashboards, and Backend APIs.',
    },
    swipeLabel: { vi: 'DỰ ÁN', en: 'PROJECTS' },
    swipeHint: { vi: 'VUỐT ĐỂ XEM ↔', en: 'SWIPE ↔' },
    inspectCta: {
      vi: 'Xem chi tiết',
      en: 'View Case Study',
    },
    drawerCaseLabel: { vi: 'DỰ ÁN', en: 'PROJECT' },
    drawerRoleHeading: {
      vi: '01 · TEAM SIZE & VAI TRÒ CHÍNH',
      en: '01 · TEAM SIZE & PRIMARY ROLE',
    },
    drawerProblemHeading: {
      vi: '02 · BÀI TOÁN KỸ THUẬT ĐÃ GIẢI',
      en: '02 · TECHNICAL CHALLENGE & SOLUTION',
    },
    drawerOutcomeHeading: {
      vi: '03 · KẾT QUẢ & TRIỂN KHAI',
      en: '03 · OUTCOME & DELIVERY',
    },
    drawerArchHeading: {
      vi: 'ĐIỂM NỔI BẬT',
      en: 'HIGHLIGHTS',
    },
    drawerTechHeading: { vi: 'CÔNG NGHỆ', en: 'TECH STACK' },
    drawerRepoBtn: { vi: 'Xem trên GitHub', en: 'GitHub Repository' },
    drawerDemoBtn: { vi: 'Xem Live Demo', en: 'Live Demo' },
    drawerVideoBtn: { vi: 'Xem Video Demo', en: 'Video Demo' },
    drawerDemoSoon: {
      vi: 'Live Demo (Cập nhật sau)',
      en: 'Live Demo (Coming soon)',
    },
    drawerVideoSoon: {
      vi: 'Video Demo (Cập nhật sau)',
      en: 'Video Demo (Coming soon)',
    },
    drawerCloseAria: { vi: 'Đóng chi tiết dự án', en: 'Close project details' },
  },
  contact: {
    kicker: { vi: '04 / LIÊN HỆ', en: '04 / CONTACT' },
    headline: {
      vi: 'Sẵn sàng đồng hành cùng đội ngũ của bạn.',
      en: "Let's build something meaningful together.",
    },
    subtitle: {
      vi: 'Sẵn sàng trao đổi cho vị trí Thực tập sinh hoặc Fresher Software Developer tại TP. Hồ Chí Minh.',
      en: 'Open to Software Developer Intern or Fresher opportunities in Ho Chi Minh City & remote.',
    },
    sendEmail: { vi: 'Gửi Email', en: 'Send Email' },
    navHeading: { vi: 'ĐIỀU HƯỚNG', en: 'NAVIGATION' },
    connectHeading: { vi: 'KẾT NỐI', en: 'CONNECT' },
    homeLink: { vi: 'Trang chủ', en: 'Home' },
    backToTop: { vi: 'Lên đầu trang', en: 'Back to top' },
    timezone: {
      vi: 'TP. Hồ Chí Minh, Việt Nam · GMT+7',
      en: 'Ho Chi Minh City, Vietnam · GMT+7',
    },
    rights: {
      vi: 'Bảo lưu mọi quyền.',
      en: 'All rights reserved.',
    },
    builtNote: {
      vi: 'Thiết kế & phát triển với React + TypeScript',
      en: 'Designed & built with React + TypeScript',
    },
  },
  cvModal: {
    badge: { vi: 'XEM NHANH CV', en: 'CURRICULUM VITAE' },
    downloadPdf: { vi: 'Tải file PDF', en: 'Download PDF' },
    printSavePdf: { vi: 'Lưu / In PDF', en: 'Save / Print PDF' },
    openNewTab: { vi: 'Mở trong tab mới', en: 'Open in new tab' },
    closeAria: { vi: 'Đóng xem nhanh CV', en: 'Close CV preview' },
    quickPreviewNote: {
      vi: 'Bản tóm tắt CV xem nhanh — bạn có thể lưu/in trực tiếp ra PDF hoặc tải bản PDF đầy đủ khi được đính kèm.',
      en: 'Quick-view resume summary — save/print directly as PDF, or attach a dedicated PDF file in profileData.ts.',
    },
    summaryTitle: { vi: 'GIỚI THIỆU', en: 'SUMMARY' },
    educationTitle: { vi: 'HỌC VẤN', en: 'EDUCATION' },
    skillsTitle: { vi: 'KỸ NĂNG CHÍNH', en: 'CORE SKILLS' },
    projectsTitle: { vi: 'DỰ ÁN TIÊU BIỂU', en: 'SELECTED PROJECTS' },
  },
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'metagym',
    index: '01',
    title: 'MetaGym',
    subtitle: {
      vi: 'Hệ sinh thái Phòng tập & Huấn luyện cá nhân',
      en: 'Gym & Personal Coaching Ecosystem',
    },
    role: {
      vi: 'Fullstack & Mobile',
      en: 'Fullstack & Mobile',
    },
    year: '2026',
    previewImage: './projects/metagym-preview.jpg',
    extraImages: ['./projects/metagym-light.jpg', './projects/metagym-admin.jpg'],
    summary: {
      vi: 'Hệ thống đa nền tảng quản lý phòng tập & huấn luyện cá nhân gồm Flutter App cho Member/Coach, Admin Web, Landing Web và Express 5 API + PostgreSQL.',
      en: 'Multi-platform gym & coaching system featuring a Flutter App for Members/Coaches, Admin Web, Landing Web, and Express 5 API + PostgreSQL.',
    },
    architectureNote: {
      vi: 'Phân quyền RBAC đa vai trò, gọi thoại/video qua LiveKit, check-in mã QR, 33 file migration PostgreSQL và Design System riêng.',
      en: 'Multi-role RBAC, LiveKit voice/video calls, QR check-in, 33 PostgreSQL migrations, and a dedicated Design System.',
    },
    teamRole: {
      // TODO: Cập nhật số thành viên thực tế (vd: Team 4 thành viên · Backend & Flutter Lead)
      vi: 'Fullstack & Mobile Developer — Phụ trách kiến trúc hệ thống, luồng Flutter App cho Member/Coach, Admin Web và Express 5 + PostgreSQL API.',
      en: 'Fullstack & Mobile Developer — Owned system architecture, Flutter Member/Coach flows, Admin Web dashboard, and Express 5 + PostgreSQL API.',
    },
    problemSolved: {
      vi: 'Đồng bộ phân quyền RBAC đa vai trò trên 4 ứng dụng, tích hợp gọi thoại/video LiveKit, check-in mã QR và quản lý 33 PostgreSQL migrations nhất quán.',
      en: 'Unified multi-role RBAC across 4 apps, integrated LiveKit voice/video calls, built QR check-in validation, and maintained 33 PostgreSQL migrations.',
    },
    outcome: {
      vi: 'Hoàn thiện hệ sinh thái 4 module sẵn sàng vận hành cùng Design System được triển khai live trên Vercel.',
      en: 'Delivered a cohesive 4-module fitness ecosystem alongside a live Design System hosted on Vercel.',
    },
    stack: ['Flutter', 'Node.js', 'Express 5', 'PostgreSQL', 'Vite', 'LiveKit'],
    accent: '#22D3EE',
    repoUrl: 'https://github.com/Thongcao2k5/MetaGym',
    demoUrl: 'https://metagym-design-system.vercel.app',
    videoUrl: '', // TODO: Gắn link Video Demo (YouTube / Google Drive)
    metrics: [
      { label: { vi: 'Ứng dụng', en: 'Modules' }, value: '4 Apps' },
      { label: { vi: 'Migrations', en: 'Migrations' }, value: '33 SQL' },
      { label: { vi: 'Triển khai', en: 'Hosting' }, value: 'Vercel + Cloud' },
    ],
  },
  {
    id: 'san-va-cau',
    index: '02',
    title: 'Sân & Cầu',
    subtitle: {
      vi: 'Đặt sân cầu lông & Cửa hàng thể thao',
      en: 'Badminton Booking & Sport Store',
    },
    role: {
      vi: 'Mobile & Backend',
      en: 'Mobile & Backend',
    },
    year: '2026',
    previewImage: './projects/sanvacau-screens.png',
    summary: {
      vi: 'Ứng dụng di động đặt sân cầu lông & cửa hàng dụng cụ thể thao viết bằng Flutter, kết nối REST API Express TypeScript & Prisma.',
      en: 'Mobile badminton court booking & sports gear store app built with Flutter, connected to an Express TypeScript & Prisma REST API.',
    },
    architectureNote: {
      vi: 'Schema chuẩn hóa với Prisma ORM, dữ liệu mẫu tự động, thanh toán VNPAY/MoMo và luồng đặt sân theo khung giờ 30 phút.',
      en: 'Normalized schema via Prisma ORM, idempotent seed pipeline, VNPAY/MoMo payments, and 30-minute slot court booking workflow.',
    },
    teamRole: {
      // TODO: Cập nhật số thành viên thực tế (vd: Team 3 thành viên · Mobile & Backend)
      vi: 'Mobile & Backend Developer — Phát triển các màn hình Flutter và thiết kế REST API Express TypeScript + Prisma ORM.',
      en: 'Mobile & Backend Developer — Built Flutter client screens and designed the Express TypeScript + Prisma REST API.',
    },
    problemSolved: {
      vi: 'Giải bài toán đặt sân theo khung giờ 30 phút tránh trùng lịch, đồng bộ giỏ hàng dụng cụ thể thao và tích hợp thanh toán VNPAY / MoMo.',
      en: 'Solved 30-minute court slot scheduling to avoid overlapping bookings while integrating gear checkout and VNPAY / MoMo flows.',
    },
    outcome: {
      vi: 'Hoàn chỉnh luồng đặt sân, mua sắm và theo dõi đơn hàng trên di động kèm dữ liệu Prisma seed tái lập tự động.',
      en: 'Completed end-to-end mobile court booking, gear shopping, and order tracking backed by reproducible Prisma seed scripts.',
    },
    stack: ['Flutter', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'],
    accent: '#34D399',
    repoUrl: 'https://github.com/Thongcao2k5/Lap-trinh-tren-thiet-bi-di-dong',
    demoUrl: '', // TODO: Gắn link Demo / APK nếu có
    videoUrl: '', // TODO: Gắn link Video Demo (YouTube / Google Drive)
    metrics: [
      { label: { vi: 'Nền tảng', en: 'Platform' }, value: 'Mobile App' },
      { label: { vi: 'ORM', en: 'ORM' }, value: 'Prisma TS' },
      { label: { vi: 'Cơ sở dữ liệu', en: 'Database' }, value: 'PostgreSQL' },
    ],
  },
  {
    id: 'motoshop',
    index: '03',
    title: 'MotoShop',
    subtitle: {
      vi: 'Thương mại điện tử & Đặt lịch dịch vụ',
      en: 'E-Commerce & Service Booking',
    },
    role: {
      vi: 'Backend & System',
      en: 'Backend & System',
    },
    year: '2026',
    previewImage: './projects/motoshop-preview.jpg',
    extraImages: ['./projects/motoshop-admin.jpg'],
    summary: {
      vi: 'Nền tảng thương mại điện tử phụ tùng và đặt lịch sửa chữa xe máy xây dựng trên ASP.NET Core 9.0 MVC với mô hình Repository + UnitOfWork.',
      en: 'Motorcycle parts e-commerce & service booking platform built on ASP.NET Core 9.0 MVC with Repository + UnitOfWork architecture.',
    },
    architectureNote: {
      vi: 'Quản lý biến thể sản phẩm theo SKU, thanh toán VNPay, đăng nhập Google/Facebook OAuth, Serilog và xuất báo cáo Excel.',
      en: 'SKU-based product variant management, VNPay gateway, Google/Facebook OAuth, Serilog rolling logs, and Excel report export.',
    },
    teamRole: {
      // TODO: Cập nhật số thành viên thực tế (vd: Đồ án cá nhân hoặc Team 2 thành viên)
      vi: 'Backend & System Developer — Xây dựng hệ thống ASP.NET Core 9 MVC theo mô hình Repository + UnitOfWork và giao diện quản trị.',
      en: 'Backend & System Developer — Built the ASP.NET Core 9 MVC architecture using Repository + UnitOfWork and Admin dashboard.',
    },
    problemSolved: {
      vi: 'Thiết kế quản lý biến thể phụ tùng theo SKU, tích hợp xác thực OAuth (Google/Facebook), xử lý thanh toán VNPay và ghi log Serilog.',
      en: 'Modeled SKU-level parts variants, integrated Google/Facebook OAuth authentication, handled VNPay payments, and configured Serilog.',
    },
    outcome: {
      vi: 'Hoàn thiện cổng thương mại điện tử và trang quản trị tích hợp đặt lịch sửa xe cùng tính năng xuất báo cáo Excel.',
      en: 'Delivered a full e-commerce storefront, service appointment booking, and admin portal with automated Excel reporting.',
    },
    stack: ['ASP.NET Core 9', 'EF Core 9', 'SQL Server', 'VNPay', 'OAuth'],
    accent: '#A78BFA',
    repoUrl: 'https://github.com/Thongcao2k5/DACS',
    demoUrl: '', // TODO: Gắn link Live Demo nếu có
    videoUrl: '', // TODO: Gắn link Video Demo (YouTube / Google Drive)
    metrics: [
      { label: { vi: 'Kiến trúc', en: 'Pattern' }, value: 'Repo + UoW' },
      { label: { vi: 'Thanh toán', en: 'Payment' }, value: 'VNPay' },
      { label: { vi: 'Cơ sở dữ liệu', en: 'Database' }, value: 'SQL Server' },
    ],
  },
];
