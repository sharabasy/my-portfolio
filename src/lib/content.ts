export type Lang = "en" | "ar";

export const profile = {
  name: { en: "Abdelrahman El Sharabasy", ar: "عبدالرحمن الشرباصي" },
  role: {
    en: "Frontend Engineer — React.js, Next.js & TypeScript",
    ar: "مهندس واجهات أمامية — React.js, Next.js &TypeScript",
  },
  location: {
    en: "Riyadh, Saudi Arabia · Cairo, Egypt",
    ar: "الرياض، السعودية · القاهرة، مصر",
  },
  email: "abdelrahmanelsharabasy00@gmail.com",
  phones: [
    { label: { en: "Saudi Arabia", ar: "السعودية" }, number: "+966570609923" },
    { label: { en: "Egypt", ar: "مصر" }, number: "+201200762698" },
  ],
  links: {
    github: "https://github.com/sharabasy",
    linkedin: "https://www.linkedin.com/in/abdelrahman-el-sharabasy-91532a279/",
  },
};

export const about = {
  title: { en: "About Me", ar: "عني" },
  text: {
    en: "Frontend Engineer specializing in React.js, Next.js and TypeScript. I build live production applications — from an e-commerce admin dashboard revived on a modern serverless backend to a real-time wedding invitation platform. Currently teaching ICT, Capstone and Robotics in Riyadh, and available for frontend roles in Saudi Arabia and Egypt.",
    ar: "مهندس واجهات أمامية متخصص في React.js وNext.js وTypeScript. ببني تطبيقات حية شغالة فعليًا، من لوحة تحكم متجر إلكتروني رجعتها للحياة على باك إند حديث، لمنصة دعوات زفاف لحظية. حاليًا بدرّس ICT وCapstone وRobotics في الرياض، ومتاح لفرص واجهات أمامية في السعودية ومصر.",
  },
};

export const skills = {
  title: { en: "Skills", ar: "المهارات" },
  items: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Redux Toolkit",
    "Context API",
    "React Router",
    "REST APIs",
    "Supabase",
    "Firebase",
    "PostgreSQL",
    "Cloudflare Workers",
    "Git & GitHub",
    "Vercel",
    "Figma",
    "SCSS",
    "Bootstrap",
  ],
};

export const projects = {
  title: { en: "Projects", ar: "المشاريع" },
  live: { en: "Live Demo", ar: "تجربة حية" },
  code: { en: "Code", ar: "الكود" },
  items: [
    {
      name: { en: "Actore Admin Dashboard", ar: "لوحة تحكم Actore" },
      image: "/images/actore.png",
      desc: {
        en: "E-commerce admin dashboard (graduation project) revived after its backend went offline: rebuilt a serverless backend on Cloudflare Workers + D1 keeping the original API contract, with OTP password reset, realtime presence and browser push notifications. Demo login is on the login page.",
        ar: "لوحة تحكم متجر إلكتروني (مشروع تخرج) رجعت للحياة بعد توقف الباك إند: بنيت باك إند جديد على Cloudflare Workers وD1 بنفس عقد الـ API الأصلي، مع استعادة كلمة سر بـ OTP وحضور لحظي وإشعارات متصفح. حساب التجربة موجود في صفحة الدخول.",
      },
      tech: [
        "React",
        "Redux Toolkit",
        "Cloudflare Workers",
        "D1",
        "WebSocket",
        "Web Push",
      ],
      liveUrl: "https://actore-store.vercel.app",
      codeUrl: "https://github.com/sharabasy/admin-dashboard",
    },
    {
      name: { en: "Wedding Invitation Platform", ar: "منصة دعوات الزفاف" },
      image: "/images/wedding.png",
      desc: {
        en: "Full-stack wedding invitation platform with a real-time guestbook, admin dashboard and media management, built with Next.js and Supabase.",
        ar: "منصة دعوات زفاف متكاملة بدفتر ضيوف لحظي ولوحة تحكم وإدارة وسائط، مبنية بـ Next.js & Supabase.",
      },
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
      liveUrl: "https://wedding-invitation-platform-full.vercel.app",
      codeUrl: "https://github.com/sharabasy/wedding-invitation-platform",
    },
  ],
};

export const experience = {
  title: { en: "Experience", ar: "الخبرة" },
  items: [
    {
      role: {
        en: "ICT, Capstone & Robotics Instructor",
        ar: "مدرس ICT وكابستون وروبوتيكس",
      },
      place: {
        en: "Al-Motakadimah International Schools — Al Ghadir, Riyadh",
        ar: "مدارس المتقدمة العالمية — الغدير، الرياض",
      },
      period: { en: "Sep 2025 — Present", ar: "سبتمبر 2025 — حتى الآن" },
      points: {
        en: [
          "Teaching Grades 4–12: Arduino, ESP32, Python, HTML/CSS, CNC and 3D printing.",
          "Coaching students for VEX, FLL, WRO, Bebras and Mawhiba competitions.",
        ],
        ar: [
          "تدريس الصفوف من 4 لـ 12: أردوينو ,ESP32 وبايثون ,HTML/CSS ,CNC وطباعة ثلاثية.",
          "تأهيل الطلاب لمسابقات VEX , FLL , WRO وبيبراس وموهبة.",
        ],
      },
    },
    {
      role: {
        en: "Frontend Engineer — Graduation Project",
        ar: "مهندس واجهات أمامية — مشروع التخرج",
      },
      place: { en: "Port Said University", ar: "جامعة بورسعيد" },
      period: { en: "2022 — 2023", ar: "2022 — 2023" },
      points: {
        en: [
          "Built the Actore e-commerce admin dashboard frontend with React and Redux Toolkit.",
        ],
        ar: [
          "بنيت واجهة لوحة تحكم Actore للتجارة الإلكترونية بـ React & Redux Toolkit.",
        ],
      },
    },
  ],
};

export const contact = {
  title: { en: "Get in Touch", ar: "تواصل معي" },
  text: {
    en: "Open to Frontend roles in Saudi Arabia and Egypt, and to freelance projects.",
    ar: "متاح لوظائف فرونت إند في السعودية ومصر، ولمشاريع فريلانس.",
  },
  labels: {
    callSaudi: { en: "Call (Saudi)", ar: "اتصال (السعودية)" },
    callEgypt: { en: "Call (Egypt)", ar: "اتصال (مصر)" },
    whatsappSaudi: { en: "WhatsApp (Saudi)", ar: "واتساب (السعودية)" },
    whatsappEgypt: { en: "WhatsApp (Egypt)", ar: "واتساب (مصر)" },
    email: { en: "Email me", ar: "راسلني بالإيميل" },
  },
};
