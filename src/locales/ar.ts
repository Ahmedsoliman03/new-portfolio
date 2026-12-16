const ar = {
  nav: {
    logo: "أحمد محمد",
    about: "من أنا",
    experience: "الخبرة والتعليم",
    projects: "المشاريع",
    skills: "المهارات",
    contact: "اتصل بي"
  },
  hero: {
    title: "أحمد محمد أحمد علي",
    subtitle: "مطور واجهات أمامية (Frontend Developer)",
    description: "أكثر من 3 سنوات في بناء تطبيقات الويب المتجاوبة والقابلة للتوسع ولوحات التحكم التفاعلية باستخدام React.js و Next.js و TypeScript.",
    contactMe: "تواصل معي",
    linkedin: "لينكد إن",
    location: "مصر",
    status: "متاح للعمل"
  },
  about: {
    title: "من أنا",
    paragraph: "مهندس واجهات أمامية بخبرة تزيد عن 3 سنوات في بناء تطبيقات الويب المتجاوبة والقابلة للتوسع ولوحات التحكم التفاعلية باستخدام React.js و Next.js و TypeScript و Tailwind CSS. متمرس في ربط واجهات برمجة التطبيقات (RESTful APIs و GraphQL و Supabase)، وتطوير مكتبات المكونات القابلة لإعادة الاستخدام، وتنفيذ ميزات الاتصال الفوري (WebRTC و LiveKit و Socket.IO) وأنظمة المصادقة (Keycloak SSO و RBAC). يتمتع بفهم عميق لهندسة الواجهات الأمامية وإدارة الحالة وتحسين الأداء، مع التركيز على تقديم واجهات سهلة الاستخدام ومتوافقة مع معايير الوصول والتعاون الفعال مع الفرق متعددة التخصصات.",
    downloadCv: "تحميل السيرة الذاتية (CV)",
    hireMe: "وظفني (Hire Me)",
    hireDialog: {
      title: "لنعمل معاً",
      description: "املأ التفاصيل التالية وسيتم إرسال طلبك مباشرة إلى بريدي الإلكتروني.",
      nameLabel: "الاسم",
      namePlaceholder: "اكتب اسمك الكامل",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "you@example.com",
      engagementLabel: "نظام العمل",
      engagementPlaceholder: "اختر نظام العمل",
      engagementOptions: {
        fullTime: "دوام كامل (Full-time)",
        partTime: "دوام جزئي (Part-time)",
        freelance: "عمل حر (Freelance)",
        contract: "عقد / مشروع محدد"
      },
      workTypeLabel: "نوع الشغل المطلوب",
      workTypePlaceholder: "اختر نوع الشغل",
      workTypeOptions: {
        frontend: "تطوير واجهات أمامية (React / Next.js)",
        realtime: "أنظمة اتصال فوري (WebRTC / LiveKit)",
        dashboard: "لوحات تحكم (Dashboards & Admin Panels)",
        authPayments: "ربط المصادقة وبوابات الدفع (Keycloak / Stripe / Paymob)",
        fullstack: "تطبيق ويب متكامل / SaaS",
        other: "أخرى"
      },
      messageLabel: "الرسالة",
      messagePlaceholder: "اكتب تفاصيل المشروع، الوظيفة، أو المتطلبات...",
      submit: "إرسال الطلب",
      sending: "جاري الإرسال...",
      cancel: "إلغاء",
      validationError: "يرجى ملء جميع الحقول المطلوبة قبل الإرسال.",
      invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",
      successMessage: "تم إرسال رسالتك بنجاح! سأتواصل معك في أقرب وقت.",
      errorMessage: "تعذر إرسال الرسالة حالياً. يرجى المحاولة مرة أخرى.",
      configError: "خدمة إرسال الإيميل غير مفعلة بعد (مطلوب إضافة VITE_WEB3FORMS_ACCESS_KEY)."
    },
    features: {
      cleanCode: {
        title: "هندسة الواجهات الأمامية",
        description: "بناء تطبيقات ويب متجاوبة وقابلة للتوسع وسهلة الاستخدام باستخدام Next.js و React و TypeScript."
      },
      realtime: {
        title: "أنظمة الاتصال الفوري",
        description: "تصميم منصات بث الفيديو والصوت الفوري بزمن انتقال منخفض باستخدام WebRTC و LiveKit و Socket.IO."
      },
      authPayments: {
        title: "المصادقة والاشتراكات",
        description: "تصميم طبقات المصادقة عبر Keycloak SSO وإدارة أنظمة الفوترة والاشتراكات المعقدة عبر Stripe و Paymob."
      },
      performance: {
        title: "تحسين الأداء",
        description: "رفع سرعة وكفاءة التطبيقات عبر تقنيات Code Splitting و Lazy Loading و Web Workers وتحسين الوسائط."
      }
    }
  },
  experience: {
    title: "الخبرة والتعليم",
    workTitle: "الخبرة المهنية",
    educationTitle: "التعليم",
    certificationsTitle: "الشهادات المهنية",
    tawteen: {
      title: "مطور واجهات أمامية (Frontend Developer)",
      company: "توطين تك (Tawteen Tech)",
      location: "الجيزة، مصر",
      period: "01/2024 – الحالي",
      bullets: [
        "هندسة تطبيقات ويب قابلة للتوسع ولوحات تحكم عالية الأداء لخدمة أكثر من 1,000 مستخدم مع ضمان التوافق التام عبر مختلف الأجهزة. العمل باستخدام Supabase و REST APIs و GraphQL و Strapi CMS لبناء تطبيقات ديناميكية قائمة على البيانات مع إدارة فعالة للمحتوى والبيانات.",
        "بناء الميزات الأساسية للواجهة الأمامية لمنصة خدمة العملاء، بما يشمل صندوق الوارد الموحد للوكلاء، نظام التذاكر، إحالات مكتب المساعدة، لوحات مؤشرات الأداء SLA و CSAT، ومساعد الرد المدعوم بالذكاء الاصطناعي. دمج ودجة المحادثة المباشرة لدعم العملاء في المتاجر الإلكترونية والمواقع لتمكين الشركات من إدارة تفاعلات العملاء مركزياً.",
        "تشخيص وحل مشكلات بيئة الإنتاج عبر جلسات الاتصال الفوري وتدفقات الدفع/الاشتراكات (مثل انقطاع اتصال LiveKit وفشل تحديث الرموز المميزة) باستخدام PostHog وسجلات النظام لتتبع الأسباب الجذرية وإطلاق الإصلاحات بأقل أثر على المستخدمين.",
        "تصميم طبقة المصادقة باستخدام تسجيل الدخول الموحد Keycloak SSO (تحديث الرموز المميزة، حراس المسارات، وعرض الواجهات بناءً على الأدوار RBAC)، مما قلل من مشكلات تسجيل الدخول ودعم المستخدمين.",
        "دمج بوابات الدفع بما في ذلك Stripe و Paymob ومدفوعات المحافظ الإلكترونية، مع تطوير دورات عمل الاشتراكات مثل التجديد، الترقية، خفض الباقة، وإدارة الخطط والخدمات الإضافية."
      ]
    },
    iab: {
      title: "مطور شامل (Full Stack)",
      company: "إنترناشونال أفييشن بيزنس (IAB) - عمل حر",
      subheading: "منظومة الأمتعة الذكية IAB – منصة داخلية لتتبع الأمتعة",
      location: "الجيزة، مصر",
      period: "08/2026 – 10/2026",
      bullets: [
        "إعادة بناء منصة حديثة وشاملة لتتبع الأمتعة باستخدام React و TanStack Start (التوليد على الخادم SSR، التوجيه القائم على الملفات، دوال الخادم) و Supabase (Postgres، Auth، Realtime، Storage) لإدارة الأمتعة المفقودة والمتأخرة عبر محطات المطارات المصرية.",
        "تنفيذ نظام الصلاحيات المعتمد على الأدوار (مسؤول / وكيل محطة / مشاهد) باستخدام Supabase Auth وتأمين سجلات الأمتعة عبر Supabase RLS، لفرض عزل البيانات على مستوى كل محطة.",
        "تطوير تحديثات حالة الأمتعة في الوقت الفعلي، ومحرك بحث بواسطة رقم البطاقة (Tag) / رمز الحجز (PNR) / رقم الرحلة (Flight)، مع سجلات تدقيق العمليات (Audit Logs)."
      ]
    },
    nauta: {
      title: "مطور واجهات أمامية (Frontend Developer)",
      company: "Nauta L.L.C (دوام جزئي)",
      location: "ألمانيا",
      period: "02/2023 – 01/2024",
      bullets: [
        "تطوير واجهات ويب متجاوبة للعملاء الدوليين باستخدام React.js و Tailwind CSS، مما يضمن التوافق عبر مختلف المتصفحات وتجربة مستخدم متناسقة.",
        "تعزيز أداء الموقع من خلال تطبيق التحميل الكسول (Lazy Loading)، وتقسيم الكود (Code Splitting)، وتقنيات تحسين الصور المتقدمة.",
        "بناء مكتبة مكونات واجهة مستخدم قابلة لإعادة الاستخدام لتعزيز قابلية صيانة الكود وتسريع دورة حياة التطوير.",
        "التعاون مع فرق التطوير الخلفي لدمج واجهات برمجة التطبيقات RESTful، لضمان تدفق البيانات بكفاءة وبنية نظام قوية وموثوقة."
      ]
    },
    education: {
      degree: "درجة البكالوريوس في علوم الحاسب",
      institution: "أكاديمية أخبار اليوم",
      location: "مصر",
      period: "2021 – 07/2025"
    },
    certs: {
      route: {
        title: "دبلومة تطوير الواجهات الأمامية",
        subtitle: "أكاديمية Route — 04/2021 – 10/2021",
        description: "منهج دراسي وتطبيقي شامل في هندسة الواجهات الأمامية، وتطوير تطبيقات الويب التفاعلية بكود نظيف وقابل للتوسع."
      },
      fcc: {
        title: "شهادة تطوير الواجهات الأمامية",
        subtitle: "freeCodeCamp — شهادة عبر الإنترنت",
        description: "مشاريع عملية مكثفة تغطي التصميم المتجاوب وخوارزميات جافاسكريبت وأحدث أطر عمل الواجهات الأمامية."
      },
      designPatterns: {
        title: "أنماط التصميم (Design Patterns)",
        subtitle: "LinkedIn Learning — يناير 2026 (شهادة عبر الإنترنت)",
        description: "إتقان أنماط التصميم البرمجية وبنية المكونات العامة لتحقيق أقصى قدر من إعادة الاستخدام في التطبيقات الكبرى."
      },
      claudeCode: {
        title: "Claude Code in Action",
        subtitle: "Anthropic — يونيو 2026 (شهادة عبر الإنترنت)",
        description: "سير عمل هندسة البرمجيات بالوكلاء المستقلين والاختبار الآلي والتطوير المسرّع بالذكاء الاصطناعي."
      }
    }
  },
  projects: {
    title: "المشاريع المميزة",
    viewProject: "عرض المشروع",
    categories: {
      dashboard: "لوحة تحكم / اتصالات موحدة",
      marketplace: "مؤسس ومطور واجهات أمامية",
      realTime: "اتصال في الوقت الفعلي",
      support: "دعم العملاء بالذكاء الاصطناعي"
    },
    items: {
      qriibDashboard: {
        title: "لوحة تحكم قريب (Qriib Dashboard)",
        bullets: [
          "تطوير وصيانة لوحة تحكم تفاعلية لتتبع حالات الاجتماعات وجدولتها وإدارة الاتصالات الموحدة على نطاق واسع.",
          "دمج تسجيل الدخول الموحد الآمن (SSO) لإدارة الرموز المميزة للجلسات والمسارات المحمية وعرض الواجهة حسب الأدوار.",
          "تحسين الأداء في الوقت الفعلي عبر أنماط واجهة المستخدم التفاؤلية (Optimistic UI) وإدارة الحالة المتقدمة لتقديم تجربة فائقة السرعة.",
          "معالجة تدفقات الاشتراكات المعقدة ودمج بوابات الدفع الآمنة (Paymob و Stripe والمحافظ الإلكترونية) لدعم باقات الخدمة القابلة للتوسع.",
          "دمج تحليلات PostHog لتتبع تفاعلات المستخدمين واستخدام الميزات، وتوفير رؤى تحليلية تدعم تطوير المنتج باستمرار."
        ]
      },
      gymspot: {
        title: "جيم سبوت – منصة سوق اللياقة البدنية (GymSpot)",
        subheading: "المؤسس ومطور الواجهات الأمامية",
        bullets: [
          "تصميم وبناء منصة سوق متعددة الأدوار (عملاء، مدربون، صالات رياضية) من الصفر باستخدام Next.js App Router و TypeScript، مع تنفيذ وسيط BFF لمصادقة HttpOnly JWT والتحكم بالصلاحيات RBAC.",
          "بناء دردشة وإشعارات فورية عبر WebSocket (تواجد مباشر، إشعارات القراءة) بجانب صفحات الاستكشاف، طلبات التوظيف، المجتمع، وخطط التمرين والتغذية المحسنة عبر TanStack Query.",
          "توفير ترجمة ثنائية اللغة عربي/إنجليزي (RTL/LTR) عبر next-intl، ومعاينات SEO ديناميكية، وتسجيل دخول متعدد القنوات (Email/WhatsApp OTP)، وتحسين الأداء عبر التحميل الكسول وتحسين الصور والحزم."
        ]
      },
      rtc: {
        title: "منصة اتصالات في الوقت الفعلي",
        bullets: [
          "بناء منصة اتصالات في الوقت الفعلي مدمجة في لوحة معلومات قريب باستخدام Next.js و Socket.IO و LiveKit، مع إدارة دورة حياة اتصال الصوت والفيديو بالكامل.",
          "تطوير ميزات تفاعلية تشمل اللوحة البيضاء (Whiteboard)، استطلاعات الرأي (Polls)، والبث المباشر باستخدام Redux Toolkit لإدارة الحالة.",
          "تحسين الأداء لدعم أكثر من 800 مستخدم متزامن مع تقليل زمن انتقال الرسائل والبيانات."
        ]
      },
      daam: {
        title: "منصة دعم العملاء بالذكاء الاصطناعي (Daam)",
        bullets: [
          "بناء منصة Daam كتطبيق مكتب مساعدة (Helpdesk) مخصص ضمن منظومة Qriib Business (Frappe/ERPNext و Chatwoot مفتوح المصدر)، مع تطوير ميزات الدعم الأساسية ومنطق الأعمال وسير العمل المؤتمت.",
          "دمج مسارات الـ CRM ومكتب المساعدة لتمكين إنشاء العملاء المحتملين (Leads) تلقائياً ويدوياً من محادثات الدعم، بجانب التصنيف والردود الآلية المدعومة بنماذج اللغة الكبيرة (LLM).",
          "تنفيذ نظام قياس استهلاك الذكاء الاصطناعي وخصم الرصيد، مع تتبع تكلفة كل طلب LLM بالدولار عبر موجه الذكاء الاصطناعي (AI Router API) وتحويل الاستهلاك إلى رصيد يخصم من أرصدة المستخدمين."
        ]
      }
    }
  },
  skills: {
    title: "المهارات والتقنيات",
    categories: {
      core: "التقنيات الأساسية (Core)",
      state: "إدارة الحالة (State Management)",
      ui: "التنسيق وتصميم الواجهات (Styling & UI)",
      forms: "النماذج والتحقق (Forms & Validation)",
      architecture: "هندسة البرمجيات (Architecture)",
      realtime: "الاتصال الفوري (Real-time)",
      authPayments: "المصادقة والمدفوعات (Auth & Payments)",
      performance: "تحسين الأداء (Performance Optimization)",
      apisBackend: "الواجهات الخلفية والبيانات (APIs & Backend)",
      testing: "الجودة والاختبار (Quality & Testing)",
      devTools: "أدوات التطوير (Dev Tools)",
      languages: "اللغات (Languages)"
    },
    items: {
      core: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"],
      state: ["Redux Toolkit", "Zustand", "Context API", "React Query"],
      ui: ["Tailwind CSS", "Material UI", "Shadcn UI", "Radix UI"],
      forms: ["Formik", "Yup"],
      architecture: ["Frontend Architecture", "Design Patterns"],
      realtime: ["WebRTC", "LiveKit", "Socket.IO", "Optimistic UI"],
      authPayments: ["Keycloak (SSO)", "Token Refresh", "RBAC", "Protected Routes", "Stripe", "Paymob", "Wallet Payments", "Subscription Billing"],
      performance: ["Lazy Loading", "Code Splitting", "Web Workers", "Image Optimization"],
      apisBackend: ["REST", "GraphQL", "Supabase", "Strapi CMS", "Node.js", "Express"],
      testing: ["Jest", "React Testing Library"],
      devTools: ["Git", "GitHub", "GitLab", "PostHog"],
      languages: ["العربية – لغة أم", "الإنجليزية – احترافية"]
    }
  },
  contact: {
    title: "تواصل معي",
    subtitle: "مهندس واجهات أمامية متاح لفرص العمل بدوام كامل والمشاريع المتميزة. دعنا نتواصل ونناقش كيف يمكننا العمل معاً!",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    location: "الموقع",
    locationValue: "مصر",
    linkedin: "لينكد إن",
    linkedinConnect: "تواصل معي عبر لينكد إن",
    sendEmail: "أرسل لي بريداً إلكترونياً"
  }
};

export default ar;
