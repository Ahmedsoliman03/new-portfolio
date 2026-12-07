const en = {
  nav: {
    logo: "Ahmed Mohamed",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact"
  },
  hero: {
    title: "Ahmed Mohamed Ahmed Ali",
    subtitle: "Frontend developer",
    description: "3+ years building production-grade Next.js & TypeScript platforms, dashboards, and real-time communication systems.",
    contactMe: "Contact Me",
    linkedin: "LinkedIn",
    location: "Egypt",
    status: "Available for work"
  },
  about: {
    title: "About Me",
    paragraph: "Frontend Engineer with 3+ years of experience building and owning production-grade Next.js and TypeScript platforms for real-time communication (WebRTC, LiveKit, Socket.IO), serving 1,000+ users and 800+ concurrent sessions. Graduated with a Bachelor's degree in Computer Science from Akhbar Elyoum Academy (2025). Experienced in authentication architecture (Keycloak SSO, RBAC), payment and subscription workflows (Stripe, Paymob, Wallet Payments), modern state management (Redux Toolkit, Zustand, React Query), API/data integration (REST, GraphQL, Supabase, Strapi CMS), and performance optimization — taking full end-to-end ownership from design handoff to production.",
    downloadCv: "Download My CV",
    hireMe: "Hire Me",
    hireDialog: {
      title: "Let's Work Together",
      description: "Fill out the details below and your inquiry will be sent directly to my email.",
      nameLabel: "Name",
      namePlaceholder: "Your full name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      engagementLabel: "Employment Type",
      engagementPlaceholder: "Select employment type",
      engagementOptions: {
        fullTime: "Full-time",
        partTime: "Part-time",
        freelance: "Freelance",
        contract: "Contract / Project-based"
      },
      workTypeLabel: "Role / Work Scope",
      workTypePlaceholder: "Select work scope",
      workTypeOptions: {
        frontend: "Frontend Development (React / Next.js)",
        realtime: "Real-Time Communication (WebRTC / LiveKit)",
        dashboard: "Dashboard & Admin Panel",
        authPayments: "Auth & Payments Integration (Keycloak / Stripe / Paymob)",
        fullstack: "Full-Stack / SaaS Web Application",
        other: "Other"
      },
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your project, role, timeline, or requirements...",
      submit: "Send Request",
      sending: "Sending...",
      cancel: "Cancel",
      validationError: "Please fill in all fields before sending.",
      invalidEmail: "Please enter a valid email address.",
      successMessage: "Your message has been sent! I'll get back to you soon.",
      errorMessage: "Failed to send your message. Please try again in a moment.",
      configError: "Email service is not configured yet (missing VITE_WEB3FORMS_ACCESS_KEY)."
    },
    features: {
      cleanCode: {
        title: "Frontend Architecture",
        description: "Building production-grade, component-driven web applications with Next.js, React, and TypeScript."
      },
      realtime: {
        title: "Real-Time Communication",
        description: "Architecting WebRTC, LiveKit, and Socket.IO platforms supporting 800+ concurrent sessions with low latency."
      },
      authPayments: {
        title: "Auth & Subscriptions",
        description: "Designing Keycloak SSO auth layers and complex subscription & payment workflows with Stripe and Paymob."
      },
      performance: {
        title: "Performance Optimization",
        description: "Boosting web speed with Code Splitting, Lazy Loading, Web Workers, and advanced image optimizations."
      }
    }
  },
  experience: {
    title: "Experience & Education",
    workTitle: "Professional Experience",
    educationTitle: "Education",
    certificationsTitle: "Certifications",
    vconnct: {
      title: "Frontend developer",
      company: "Vconnct",
      location: "Giza, Egypt",
      period: "01/2024 – Present",
      bullets: [
        "Engineered scalable web applications and high-performance dashboards using Next.js and TypeScript, serving 1,000+ users while ensuring optimal cross-device compatibility. Worked with Supabase, REST APIs, GraphQL, and Strapi CMS to build dynamic, data-driven applications with efficient content and data management.",
        "Partnered with Product, Design, and Backend teams to define feature scope, review API contracts, and break down requirements into deliverable milestones, reducing rework and keeping releases on schedule.",
        "Designed the auth layer with Keycloak SSO (token refresh, route guards, role-based rendering), cutting login-related support issues.",
        "Diagnosed and resolved production issues across real-time sessions and payment/subscription flows (e.g., LiveKit connection drops, token refresh failures), using PostHog and logs to trace root causes and ship fixes with minimal user impact.",
        "Integrated payment gateways including Stripe, Paymob, and wallet payments, while developing subscription workflows such as renewals, upgrades, downgrades, and plan/add-on management."
      ]
    },
    nauta: {
      title: "Frontend Developer",
      company: "Nauta L.L.C (Part Time)",
      location: "Germany",
      period: "02/2023 – 01/2024",
      bullets: [
        "Developed responsive web interfaces for international clients using React.js and Tailwind CSS, ensuring cross-browser compatibility and consistent user experience.",
        "Boosted website performance by implementing Lazy Loading, Code Splitting, and advanced image optimization techniques.",
        "Built a reusable UI component library to enhance code maintainability and accelerate the development lifecycle.",
        "Collaborated with backend teams to integrate RESTful APIs, ensuring efficient data flow and robust system architecture."
      ]
    },
    education: {
      degree: "Bachelor’s degree in Computer Science",
      institution: "Akhbar Elyoum Academy",
      location: "Egypt",
      period: "2021 – 07/2025"
    },
    certs: {
      route: {
        title: "Frontend development diploma",
        subtitle: "Route academy — 04/2021 – 10/2021",
        description: "Comprehensive frontend engineering curriculum focusing on responsive web apps, modern JavaScript, and clean architecture."
      },
      fcc: {
        title: "Front-End Development Certification",
        subtitle: "freeCodeCamp — Online Certification",
        description: "Hands-on projects and verification covering responsive frontend design, modern JavaScript, and component-based libraries."
      },
      designPatterns: {
        title: "Design Patterns",
        subtitle: "LinkedIn Learning — Jan 2026 (Online Certification)",
        description: "Mastered design patterns and generic components for maximum code reusability across enterprise applications."
      },
      claudeCode: {
        title: "Claude Code in Action",
        subtitle: "Anthropic — Jun 2026 (Online Certification)",
        description: "Agentic software development workflows, automated testing, and AI-accelerated engineering practices."
      }
    }
  },
  projects: {
    title: "Featured Projects",
    viewProject: "View Project",
    categories: {
      dashboard: "Dashboard / Communications",
      realTime: "Real-Time Communication",
      portal: "Developer Portal",
      support: "AI Customer Support"
    },
    items: {
      qriibDashboard: {
        title: "Qriib Dashboard",
        bullets: [
          "Developed and maintained an interactive dashboard for tracking meeting statuses, scheduling, and managing unified communications at scale.",
          "Integrated secure Single Sign-On (SSO) authentication to manage session tokens, protected routes, and role-based UI rendering, ensuring a seamless and secure login experience.",
          "Optimized real-time performance by applying Optimistic UI patterns and advanced state management to deliver a highly responsive user experience.",
          "Handled complex subscription workflows and integrated secure payment systems including Paymob, Stripe, and mobile wallet payments to support scalable service tiers for international users.",
          "Integrated PostHog analytics to track user interactions and feature usage, providing product-driven insights for continuous improvement."
        ]
      },
      rtc: {
        title: "Real-Time Communication Platform",
        bullets: [
          "Built a real-time communication platform integrated into the Qriib Dashboard using Next.js, Socket.IO, and LiveKit, managing the full audio and video connection lifecycle.",
          "Developed collaborative features including whiteboard, polls, and live streaming using Redux Toolkit for state management.",
          "Optimized performance to support 800+ concurrent users while reducing messaging latency."
        ]
      },
      devkit: {
        title: "Qriib Devkit",
        bullets: [
          "Developed and maintained the frontend of Qriib Devkit, a developer portal for a cloud communication platform providing scalable APIs and SDKs for real-time video, audio, and streaming services.",
          "Built API Management workflows enabling developers to generate, manage, and secure API keys for platform integration.",
          "Implemented Meetings, Teams, and Organization management modules with role-based access control.",
          "Developed Billing Center and Webhooks configuration interfaces to support scalable enterprise subscription workflows."
        ]
      },
      daam: {
        title: "Daam – AI-Powered Customer Support Platform",
        bullets: [
          "Extended the open-source Chatwoot platform into a customer support product, designing and building a custom billing module covering plan selection, upgrades, renewals, and payment-state handling across Stripe and Paymob.",
          "Implemented webhook-driven subscription sync with idempotent event handling to keep billing state consistent across payment gateways and handle retries and failed payments.",
          "Integrated an LLM-based assistant that triages incoming conversations and resolves routine requests automatically, with escalation to human agents for complex or low-confidence cases."
        ]
      }
    }
  },
  skills: {
    title: "Skills & Technologies",
    categories: {
      core: "Core Technologies",
      state: "State Management",
      ui: "Styling & UI Systems",
      forms: "Forms & Validation",
      realtime: "Real-time",
      authPayments: "Auth & Payments",
      analytics: "Analytics & Monitoring",
      performance: "Performance Optimization",
      apisBackend: "APIs & Backend",
      testing: "Quality & Testing",
      devTools: "Dev Tools",
      languages: "Languages"
    },
    items: {
      core: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"],
      state: ["Redux Toolkit", "Zustand", "Context API", "React Query"],
      ui: ["Tailwind CSS", "Material UI", "Shadcn UI", "Radix UI"],
      forms: ["Formik", "Yup"],
      realtime: ["WebRTC", "LiveKit", "Socket.IO", "Optimistic UI"],
      authPayments: ["Keycloak (SSO)", "Token Refresh", "RBAC", "Protected Routes", "Stripe", "Paymob", "Wallet Payments", "Subscription Billing"],
      analytics: ["PostHog"],
      performance: ["Lazy Loading", "Code Splitting", "Web Workers", "Image Optimization"],
      apisBackend: ["REST", "GraphQL", "Supabase", "Strapi CMS", "Node.js", "Express"],
      testing: ["Jest", "React Testing Library"],
      devTools: ["Git", "GitHub", "GitLab", "PostHog"],
      languages: ["Arabic", "English"]
    }
  },
  contact: {
    title: "Get In Touch",
    subtitle: "I'm currently available for full-time opportunities and freelance work. Let's connect and discuss how we can work together!",
    email: "Email",
    phone: "Phone",
    location: "Location",
    locationValue: "Egypt",
    linkedin: "LinkedIn",
    linkedinConnect: "Connect on LinkedIn",
    sendEmail: "Send Me an Email"
  }
};

export default en;
