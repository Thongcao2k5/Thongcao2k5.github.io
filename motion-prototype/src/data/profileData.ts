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
  stack: string[];
  accent: string;
  repoUrl: string;
  demoUrl?: string;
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
    copyEmail: { vi: 'Copy Email', en: 'Copy Email' },
    copiedEmail: { vi: 'Đã chép Email', en: 'Email Copied' },
  },
  aboutSection: {
    kicker: { vi: '02 / GIỚI THIỆU', en: '02 / ABOUT' },
    title: {
      vi: 'Sinh viên năm 4 Công nghệ Thông tin',
      en: 'Final-year IT Student',
    },
    note: {
      vi: 'Sinh năm 2005 tại TP. Hồ Chí Minh. Định hướng phát triển phần mềm từ giao diện người dùng di động đến API và cơ sở dữ liệu.',
      en: 'Born in 2005 in Ho Chi Minh City. Focused on end-to-end software development from mobile interfaces to APIs and databases.',
    },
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
    drawerArchHeading: {
      vi: 'ĐIỂM NỔI BẬT',
      en: 'HIGHLIGHTS',
    },
    drawerTechHeading: { vi: 'CÔNG NGHỆ', en: 'TECH STACK' },
    drawerRepoBtn: { vi: 'Xem trên GitHub', en: 'GitHub Repository' },
    drawerDemoBtn: { vi: 'Xem Live Demo', en: 'Live Demo' },
    drawerCloseAria: { vi: 'Đóng chi tiết dự án', en: 'Close project details' },
  },
  contact: {
    kicker: { vi: '04 / LIÊN HỆ', en: '04 / CONTACT' },
    subtitle: {
      vi: 'Sẵn sàng trao đổi cho cơ hội thực tập hoặc Fresher Software Developer.',
      en: 'Available to connect for Software Developer Intern or Fresher opportunities.',
    },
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
    stack: ['Flutter', 'Node.js', 'Express 5', 'PostgreSQL', 'Vite', 'LiveKit'],
    accent: '#22D3EE',
    repoUrl: 'https://github.com/Thongcao2k5/MetaGym',
    demoUrl: 'https://metagym-design-system.vercel.app',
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
    stack: ['Flutter', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'],
    accent: '#34D399',
    repoUrl: 'https://github.com/Thongcao2k5/Lap-trinh-tren-thiet-bi-di-dong',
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
    previewImage: './projects/motoshop-preview.png',
    extraImages: ['./projects/motoshop-admin.png'],
    summary: {
      vi: 'Nền tảng thương mại điện tử phụ tùng và đặt lịch sửa chữa xe máy xây dựng trên ASP.NET Core 9.0 MVC với mô hình Repository + UnitOfWork.',
      en: 'Motorcycle parts e-commerce & service booking platform built on ASP.NET Core 9.0 MVC with Repository + UnitOfWork architecture.',
    },
    architectureNote: {
      vi: 'Quản lý biến thể sản phẩm theo SKU, thanh toán VNPay, đăng nhập Google/Facebook OAuth, Serilog và xuất báo cáo Excel.',
      en: 'SKU-based product variant management, VNPay gateway, Google/Facebook OAuth, Serilog rolling logs, and Excel report export.',
    },
    stack: ['ASP.NET Core 9', 'EF Core 9', 'SQL Server', 'VNPay', 'OAuth'],
    accent: '#A78BFA',
    repoUrl: 'https://github.com/Thongcao2k5/DACS',
    metrics: [
      { label: { vi: 'Kiến trúc', en: 'Pattern' }, value: 'Repo + UoW' },
      { label: { vi: 'Thanh toán', en: 'Payment' }, value: 'VNPay' },
      { label: { vi: 'Cơ sở dữ liệu', en: 'Database' }, value: 'SQL Server' },
    ],
  },
];
