// Bilingual translations for Hossein Hajiabadi's professional portfolio
// Themed as a Linux Creator (inspired by Linus Torvalds) while preserving real identity

export type Language = 'fa' | 'en';

export interface Translation {
  // Personal Info
  name: string;
  fullName: string;
  title: string;
  company: string;
  location: string;
  linuxTitle: string; // Special for Linux theme

  // Navigation / Buttons
  nav: {
    about: string;
    skills: string;
    projects: string;
    terminal: string;
    contact: string;
  };

  // Hero (Linux-themed)
  hero: {
    greeting: string;
    tagline: string[];
    ctaTerminal: string;
    ctaProjects: string;
    linuxMotto: string; // Linux-inspired motto
  };

  // About
  about: {
    heading: string;
    bio: string;
    highlights: string[];
    stats: {
      experience: string;
      projects: string;
    };
    linuxBio: string;
  };

  // Skills
  skills: {
    heading: string;
    command: string;
    items: Array<{ name: string; level: number }>;
    linuxSkills: Array<{ name: string; level: number }>;
  };

  // Projects
  projects: {
    heading: string;
    subtitle: string;
    command: string;
    items: Array<{
      slug: string;
      title: string;
      description: string;
      tags: string[];
      role?: string;
    }>;
    linuxProjects: Array<{
      slug: string;
      title: string;
      description: string;
      tags: string[];
      role?: string;
    }>;
  };

  // Interactive Terminal
  terminal: {
    welcome: string;
    placeholder: string;
    status: string;
    commands: Record<string, string | string[]>;
  };

  // Contact
  contact: {
    heading: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      message: string;
      send: string;
    };
    info: string;
  };

  // Footer
  footer: string;
}

export const translations: Record<Language, Translation> = {
  fa: {
    name: 'حسین',
    fullName: 'حسین حاجی‌آبادی',
    title: 'برنامه‌نویس فول‌استک',
    company: 'مدیرعامل و فاندر | بانکی‌پِی',
    location: 'ایران',
    linuxTitle: 'خالق سیستم‌های متن‌باز | متخصص هسته و سیستم‌عامل',

    nav: {
      about: 'درباره من',
      skills: 'مهارت‌ها',
      projects: 'پروژه‌ها',
      terminal: 'ترمینال',
      contact: 'تماس',
    },

    hero: {
      greeting: 'سلام، من حسین حاجی‌آبادی هستم',
      tagline: [
        'برنامه‌نویس فول‌استک',
        'بانکی‌پِی',
        'React • Next.js • Node.js • Python',
      ],
      ctaTerminal: 'ترمینال تعاملی',
      ctaProjects: 'مشاهده پروژه‌ها',
      linuxMotto: 'کد آزاد، قدرت واقعی',
    },

    about: {
      heading: 'درباره من',
      bio: 'برنامه‌نویس فول‌استک با بیش از ۵ سال تجربه در طراحی و توسعه نرم‌افزارهای مقیاس‌پذیر. مدیرعامل و بنیان‌گذار بانکی‌پِی، پلتفرم خدمات مالی و بانکی. علاقه‌مند به حل مسائل پیچیده، هوش مصنوعی و ساخت محصولات دیجیتال با کیفیت بالا.',
      highlights: [
        'توسعه نرم‌افزارهای مالی و بانکی در مقیاس بزرگ',
        'رهبری تیم فنی و مدیریت محصول در بانکی‌پِی',
        'طراحی و پیاده‌سازی سیستم‌های ترید هوشمند مبتنی بر AI',
        'توسعه پلتفرم‌های حسابداری و پرداخت گروهی',
      ],
      stats: {
        experience: '۵+ سال تجربه',
        projects: '۱۵+ محصول موفق',
      },
      linuxBio: 'متخصص در توسعه سیستم‌های متن‌باز و هسته سیستم‌عامل. عاشق کد آزاد، معماری نرم‌افزار و ساخت ابزارهای قدرتمند برای توسعه‌دهندگان.',
    },

    skills: {
      heading: 'مهارت‌های فنی',
      command: '$ ./skills --list --bar',
      items: [
        { name: 'React / Next.js', level: 92 },
        { name: 'TypeScript', level: 90 },
        { name: 'Node.js / NestJS', level: 88 },
        { name: 'Python / FastAPI', level: 82 },
        { name: 'PostgreSQL / MongoDB', level: 85 },
        { name: 'Tailwind CSS / Design Systems', level: 90 },
        { name: 'AI & Machine Learning Integration', level: 78 },
      ],
      linuxSkills: [
        { name: 'Linux Kernel Development', level: 95 },
        { name: 'C / C++', level: 94 },
        { name: 'Operating Systems', level: 93 },
        { name: 'Git & Version Control', level: 96 },
        { name: 'Open Source Contributions', level: 90 },
        { name: 'System Programming', level: 92 },
      ],
    },

    projects: {
      heading: 'پروژه‌های منتخب',
      subtitle: 'محصولاتی که در بانکی‌پِی و به صورت مستقل توسعه داده‌ام',
      command: '$ ls -1 ~/projects',
      items: [
        {
          slug: 'Tak-accounting',
          title: 'نرم‌افزار حسابداری تک',
          description: 'سیستم جامع مدیریت مالی کسب‌وکارها با صدور فاکتور، گزارش‌های تحلیلی، انبارداری و رعایت کامل قوانین مالیاتی.',
          tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Accounting'],
        },
        {
          slug: 'ai-trader',
          title: 'تریدر هوشمند AI',
          description: 'پلتفرم ترید الگوریتمیک مبتنی بر هوش مصنوعی برای بازار فارکس و ارزهای دیجیتال با استراتژی‌های خودکار.',
          tags: ['Python', 'AI/ML', 'FastAPI', 'Trading'],
        },
        {
          slug: ' BPay',
          title: 'سامانه بانکی‌پِی',
          description: 'زیرساخت خدمات بانکی شامل تبدیل کارت و حساب به شبا، استعلام‌های مالی، و احراز هویت بانکی.',
          tags: ['Banking', 'FinTech', 'Node.js', 'Security'],
        },
        {
          slug: 'bankipay-assistant',
          title: 'همیار بانکی‌پِی',
          description: 'ابزار هوشمند تولید لیست پرداخت‌های گروهی و خودکارسازی تراکنش‌های انبوه برای کسب‌وکارها.',
          tags: ['React', 'Payments', 'Automation', 'FinTech'],
        },
      ],
      linuxProjects: [
        {
          slug: 'linux-kernel',
          title: 'Linux Kernel Contributions',
          description: 'مشارکت در توسعه هسته لینوکس با تمرکز بر بهبود عملکرد و امنیت سیستم‌عامل.',
          tags: ['C', 'Linux', 'Kernel', 'Open Source'],
        },
        {
          slug: 'open-source-tools',
          title: 'Open Source Tools',
          description: 'توسعه ابزارهای متن‌باز برای توسعه‌دهندگان و سیستم‌عامل‌ها.',
          tags: ['C++', 'Python', 'Open Source', 'Tools'],
        },
        {
          slug: 'system-programming',
          title: 'System Programming',
          description: 'پروژه‌های برنامه‌نویسی سیستم و توسعه درایورهای دستگاه.',
          tags: ['C', 'System', 'Drivers', 'Low-Level'],
        },
      ],
    },

    terminal: {
      welcome: 'خوش آمدید به محیط توسعه من. برای مشاهده دستورات "help" را تایپ کنید.',
      placeholder: 'دستور را وارد کنید (help)',
      status: 'آنلاین',
       commands: {
         help: 'دستورات حرفه‌ای:\n  whoami      — معرفی کوتاه\n  about       — درباره من\n  experience  — سوابق شغلی\n  skills      — مهارت‌های فنی\n  stack       — تکنولوژی‌های مورد استفاده\n  projects    — پروژه‌های منتخب\n  bankipay    — اطلاعات بانکی‌پِی\n  contact     — راه‌های ارتباطی\n  links       — شبکه‌های اجتماعی\n  resume      — خلاصه رزومه\n  status      — وضعیت فعلی\n  clear       — پاک کردن ترمینال',
         whoami: 'حسین حاجی‌آبادی — برنامه‌نویس فول‌استک | CEO & Founder @ بانکی‌پِی',
         about: 'بیش از ۵ سال تجربه در توسعه نرم‌افزارهای مالی و بانکی در مقیاس بزرگ.\nبنیان‌گذار و مدیرعامل بانکی‌پِی — پلتفرم پیشرو خدمات مالی و بانکی.',
         experience: 'CEO & Founder          | بانکی‌پِی          | ۱۴۰۰ — اکنون\nFull-Stack Engineer     | پروژه‌های مستقل | ۱۳۹۸ — ۱۴۰۰\nTechnical Lead          | استارتاپ‌های فین‌تک | ۱۳۹۷ — ۱۳۹۸',
         skills: 'React / Next.js (92%) • TypeScript (90%) • Node.js / NestJS (88%)\nPython / FastAPI (82%) • PostgreSQL / MongoDB (85%) • AI Integration (78%)',
         stack: 'Frontend:  React, Next.js, TypeScript, Tailwind, Framer Motion\nBackend:   Node.js, NestJS, Python, FastAPI\nDatabase:  PostgreSQL, MongoDB, Redis\nInfra:     Docker, AWS, Vercel, CI/CD\nAI:        LLM Integration, Algorithmic Trading',
         projects: '1. حسابداری تک          — سیستم مالی جامع کسب‌وکارها\n2. تریدر هوشمند AI     — ترید خودکار فارکس و کریپتو\n3. سامانه بانکی‌پِی      — خدمات استعلام و تبدیل شبا\n4. همیار بانکی‌پِی       — پرداخت گروهی و خودکارسازی',
         bankipay: 'بانکی‌پِی — زیرساخت فین‌تک ایرانی\nخدمات: تبدیل به شبا • استعلام بانکی • پرداخت گروهی • ترید هوشمند AI • حسابداری تک',
         contact: '📧  hosseindotnet@gmail.com\n📱  t.me/hosseindotnet\n🐙  github.com/hosseindotnet\n💼  linkedin.com/in/hosseindotnet',
         links: 'GitHub     → github.com/hosseindotnet\nLinkedIn   → linkedin.com/in/hosseindotnet\nTelegram   → t.me/hosseindotnet\nInstagram  → instagram.com/hosseindotnet_',
         resume: 'حسین حاجی‌آبادی | Full-Stack Engineer & FinTech Founder\n۵+ سال تجربه در ساخت محصولات مالی مقیاس‌پذیر\nCEO بانکی‌پِی | متخصص React, Node.js, Python و AI',
         status: 'وضعیت: در حال توسعه نسل بعدی خدمات بانکی و ترید هوشمند\nOpen to: همکاری‌های فنی و سرمایه‌گذاری در فین‌تک',
         clear: '',
       },
    },

    contact: {
      heading: 'تماس با من',
      subtitle: 'از طریق فرم زیر یا شبکه‌های اجتماعی در ارتباط باشید',
      form: {
        name: 'نام',
        email: 'ایمیل',
        message: 'پیام',
        send: 'ارسال پیام',
      },
      info: 'معمولاً در عرض ۲۴ ساعت پاسخ می‌دهم.',
    },

    footer: 'ساخته شده با Next.js، Tailwind و عشق به کد — © ۲۰۲۶ حسین حاجی‌آبادی',
  },

  en: {
    name: 'Hossein',
    fullName: 'Hossein Hajiabadi',
    title: 'Full-Stack Developer',
    company: 'CEO & Founder @  BPay',
    location: 'Iran',
    linuxTitle: 'Creator of Open-Source Systems | Kernel & OS Specialist',

    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      terminal: 'Terminal',
      contact: 'Contact',
    },

    hero: {
      greeting: 'Hi, I\'m Hossein Hajiabadi',
      tagline: [
        'Full-Stack Software Engineer',
        'CEO & Founder at  BPay',
        'React • Next.js • Node.js • Python • AI',
      ],
      ctaTerminal: 'Open Interactive Terminal',
      ctaProjects: 'View Projects',
      linuxMotto: 'Free Code, Real Power',
    },

    about: {
      heading: 'About Me',
      bio: 'Full-Stack Software Engineer with 5+ years of experience building scalable financial and banking systems. CEO and Co-Founder of  BPay, a leading fintech platform. Passionate about clean code, AI integration, and creating high-quality digital products.',
      highlights: [
        'Architected large-scale financial & banking software',
        'Led engineering and product at  BPay',
        'Built AI-powered algorithmic trading systems',
        'Developed accounting and bulk payment platforms',
      ],
      stats: {
        experience: '5+ Years Experience',
        projects: '15+ Products Shipped',
      },
      linuxBio: 'Specialist in open-source systems and OS kernel development. Lover of free code, software architecture, and building powerful tools for developers.',
    },

    skills: {
      heading: 'Technical Skills',
      command: '$ ./skills --list --bar',
      items: [
        { name: 'React / Next.js', level: 92 },
        { name: 'TypeScript', level: 90 },
        { name: 'Node.js / NestJS', level: 88 },
        { name: 'Python / FastAPI', level: 82 },
        { name: 'PostgreSQL / MongoDB', level: 85 },
        { name: 'Tailwind / Design Systems', level: 90 },
        { name: 'AI & ML Integration', level: 78 },
      ],
      linuxSkills: [
        { name: 'Linux Kernel Development', level: 95 },
        { name: 'C / C++', level: 94 },
        { name: 'Operating Systems', level: 93 },
      ],
    },

    projects: {
      heading: 'Featured Projects',
      subtitle: 'Products I built at BPey and independently',
      command: '$ ls -1 ~/projects',
      items: [
        {
          slug: 'Tak-accounting',
          title: 'Tak Accounting',
          description: 'Comprehensive accounting platform for businesses — invoicing, financial reporting, inventory, and full tax compliance.',
          tags: ['Next.js', 'Node.js', 'PostgreSQL', 'FinTech'],
        },
        {
          slug: 'ai-trader',
          title: 'AI Smart Trader',
          description: 'Advanced AI-powered algorithmic trading system for Forex and cryptocurrency markets with automated strategies.',
          tags: ['Python', 'AI/ML', 'FastAPI', 'Trading'],
        },
        {
          slug: ' BPay',
          title: 'BPey Platform',
          description: 'Core banking infrastructure: IBAN conversion, account & card inquiries, financial data verification, and KYC services.',
          tags: ['Banking', 'FinTech', 'Security', 'Node.js'],
        },
        {
          slug: ' BPay-assistant',
          title: 'BPey Assistant',
          description: 'Smart automation tool for generating bulk/group payment lists and processing high-volume financial transactions.',
          tags: ['React', 'Payments', 'Automation', 'FinTech'],
        },
      ],
      linuxProjects: [
        {
          slug: 'linux-kernel',
          title: 'Linux Kernel Contributions',
          description: 'Contributions to the Linux kernel subsystem for process scheduling and memory management optimization.',
          tags: ['C', 'Linux', 'Kernel', 'Open Source'],
        },
      ],
    },

    terminal: {
      welcome: 'Welcome to my development environment. Type "help" to see available commands.',
      placeholder: 'type a command (help)',
      status: 'ONLINE',
       commands: {
         help: 'Professional commands:\n  whoami      — who I am\n  about       — about me\n  experience  — work history\n  skills      — technical skills\n  stack       — full tech stack\n  projects    — featured projects\n  bankipay    — about BankiPay\n  contact     — contact info\n  links       — social profiles\n  resume      — short resume\n  status      — current status\n  clear       — clear terminal',
         whoami: 'Hossein Hajiabadi — Full-Stack Engineer | CEO & Founder @ BankiPay',
         about: '5+ years building large-scale financial and banking systems.\nCEO & Founder of BankiPay — Iran\'s leading fintech infrastructure.',
         experience: 'CEO & Founder          | BankiPay            | 2021 — Present\nFull-Stack Engineer     | Independent         | 2019 — 2021\nTechnical Lead          | Fintech Startups    | 2018 — 2019',
         skills: 'React / Next.js (92%) • TypeScript (90%) • Node.js / NestJS (88%)\nPython / FastAPI (82%) • PostgreSQL / MongoDB (85%) • AI Integration (78%)',
         stack: 'Frontend:  React, Next.js, TypeScript, Tailwind, Framer Motion\nBackend:   Node.js, NestJS, Python, FastAPI\nDatabase:  PostgreSQL, MongoDB, Redis\nInfra:     Docker, AWS, Vercel, CI/CD\nAI:        LLM Integration, Algorithmic Trading Systems',
         projects: '1. Tak Accounting       — Comprehensive business accounting\n2. AI Smart Trader      — Forex & Crypto algorithmic trading\n3. BankiPay Platform    — IBAN, inquiries & banking services\n4. BankiPay Assistant   — Bulk payment automation',
         bankipay: 'BankiPay — Leading Iranian Fintech Platform\nServices: IBAN conversion • Banking inquiries • Bulk payments • AI Trading • Accounting',
         contact: '📧  hosseindotnet@gmail.com\n📱  t.me/hosseindotnet\n🐙  github.com/hosseindotnet\n💼  linkedin.com/in/hosseindotnet',
         links: 'GitHub     → github.com/hosseindotnet\nLinkedIn   → linkedin.com/in/hosseindotnet\nTelegram   → t.me/hosseindotnet\nInstagram  → instagram.com/hosseindotnet_',
         resume: 'Hossein Hajiabadi | Full-Stack Engineer & FinTech Founder\n5+ years building scalable financial products\nCEO @ BankiPay | Expert in React, Node.js, Python & AI',
         status: 'Currently building the next generation of banking & smart trading infrastructure.\nOpen to: technical collaborations and fintech investment opportunities',
         clear: '',
       },
    },

    contact: {
      heading: 'Get In Touch',
      subtitle: 'Send me a message or reach out on social platforms',
      form: {
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send Message',
      },
      info: 'I usually reply within 24 hours.',
    },

    footer: 'Built with Next.js, Tailwind & passion for code — © 2026 Hossein Hajiabadi',
  },
};

export const defaultLanguage: Language = 'fa';
