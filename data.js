window.FOUNDERS = [
  {
    id: "madhav",
    theme: "cobalt",
    name: "Madhav Trivedi",
    shortName: "Madhav Trivedi",
    role: "Enterprise Automation, Applied AI & Visual Storytelling",
    bio: "Works across applied AI automation, local-first software, and narrative filmmaking—combining business operations experience at Grant Thornton with product design, direction, and animation.",
    avatar: "https://mahimator.netlify.app/assets/portraits/mahi-formal.webp",
    initials: "MT",
    linkLabel: "mahimator.netlify.app",
    linkUrl: "https://mahimator.netlify.app",
    projects: [
      {
        title: "Intelligent Document Processing",
        domain: "Enterprise Automation · Applied AI",
        span: 7,
        tone: "accent",
        summary: "Automates extraction, classification, and validation of invoices, purchase orders, and financial documents—reducing manual admin work and feeding structured data into business workflows.",
        url: "https://mahimator.netlify.app"
      },
      {
        title: "HelloScan",
        domain: "Computer Vision · Data Automation",
        span: 5,
        tone: "light",
        summary: "Mobile capture solution converting physical business cards into structured, validated digital records for corporate networking, event lead acquisition, and CRM pipelines.",
        url: "https://mahimator.netlify.app"
      },
      {
        title: "Short Films & Visual Storytelling",
        domain: "Direction · IFP & Independent Film",
        span: 12,
        tone: "dark",
        summary: "Directed three narrative short films—including two India Film Project (IFP) entries—leading screenwriting, direction, shoots, and visual storytelling.",
        hoverVideo: "assets/media/madhav-shortfilms-reel.mp4",
        ambientImage: "assets/media/shortfilms-still.webp",
        url: "https://mahimator.netlify.app"
      },
      {
        title: "GOLDD1080",
        domain: "Digital Systems · Local-First macOS",
        span: 6,
        tone: "light",
        summary: "Native SwiftUI macOS application uniting task planning, focus workflows, and contextual on-device AI assistance inside a calm, low-overwhelm interface.",
        url: "https://mahimator.netlify.app"
      },
      {
        title: "ESRT–ALOU",
        domain: "Robotics · Embedded Tech · SSIP",
        span: 6,
        tone: "light",
        summary: "Interdisciplinary SSIP innovation project at GSFC University building an interactive emotional-support robotic companion integrating hardware and software intelligence.",
        ambientImage: "assets/media/esrt-alou.jpg",
        url: "https://mahimator.netlify.app"
      }
    ],
    experience: [
      {
        company: "Grant Thornton",
        logo: "assets/logos/grant-thornton.jpg",
        role: "Business Development",
        meta: "Current",
        summary: "Currently a trainee in the Business Development department, supporting internal innovation initiatives, client outreach workflows, and structured business operations."
      },
      {
        company: "Spes Studio",
        monogram: "SS",
        role: "Brand Systems & Digital Design",
        meta: "Vadodara, India",
        summary: "Delivered cohesive brand systems, visual communication, and client digital campaigns—including creative and digital work for international clients such as TAPECT (Dubai)."
      },
      {
        company: "QA Tricks",
        logo: "assets/logos/qatricks.png",
        role: "Software Testing Intern",
        meta: "06/2024–07/2024 · Ahmedabad, India",
        summary: "Applied manual testing techniques, created structured test cases, tracked defects, prepared reports, and gained practical experience with SDLC, bug lifecycle management, and common testing tools."
      },
      {
        company: "Freelance",
        monogram: "FA",
        role: "Filmmaker & Audio Designer",
        meta: "Remote",
        summary: "Designed and managed audio for short films and music videos, collaborated on screenplays and cinematics, coordinated client workflows, and delivered visual and audio work to deadline."
      }
    ],
    awards: [
      {
        label: "Dual-Category Award",
        title: "Art of the Period",
        distinction: "Storytelling & Animation",
        issuer: "ZICA, Vadodara",
        note: "Honored across two separate categories for narrative craft, visual direction, and animation execution."
      }
    ]
  },
  {
    id: "chandraveer",
    theme: "crimson",
    name: "Chandraveer Singh Solanki",
    shortName: "Chandraveer Singh Solanki",
    role: "Full-Stack Systems, On-Device ML & Workflow Automation",
    bio: "Builds privacy-first, offline-capable software across Python, Golang, and Android/Kotlin—combining SaaS engineering, on-device AI, and workflow automation with collaborative work in film sound design and scriptwriting.",
    avatar: "https://avatars.githubusercontent.com/u/93984651?v=4",
    initials: "CS",
    linkLabel: "github.com/Blackx16",
    linkUrl: "https://github.com/Blackx16",
    projects: [
      {
        title: "Contxt",
        domain: "AI Governance · Privacy-First MCP",
        span: 7,
        tone: "accent",
        techSpec: "GEMMA-3 270M  →  WEBGPU / ONNX (97.6%)  →  AES-256-GCM  →  PYTHON MCP",
        summary: "Portable, privacy-first context layer for LLMs connecting Gmail, Calendar, and Notion via a SvelteKit Chrome extension and Python MCP server—classifying sensitive data locally with fine-tuned Gemma 3 270M (97.6% accuracy) and AES-256-GCM encryption.",
        url: "https://github.com/Blackx16/contxt"
      },
      {
        title: "IFP Short Films & Creative Work",
        domain: "Film · Audio · Writing",
        span: 5,
        rowSpan: 2,
        tone: "dark",
        summary: "Collaborated with Madhav Trivedi on India Film Project (IFP) short film production—handling sound design, scriptwriting, and on-set shoots—alongside independent audio work, creative nonfiction, and Hindi poetry.",
        creativeIndex: [
          { label: "India Film Project", detail: "Sound design, scriptwriting & on-set shoots" },
          { label: "Creative Writing", detail: "Hindi poetry & lyric memoir (Why I Couldn't Afford You)" },
          { label: "Visual & Brand", detail: "Video editing, brand identity & campaign direction" }
        ],
        ambientImage: "assets/media/films2.webp",
        url: "https://github.com/Blackx16"
      },
      {
        title: "EssentialMoments",
        domain: "On-Device ML · Semantic Search",
        span: 7,
        tone: "light",
        techSpec: "SIGLIP TFLITE  →  C++ JNI BRIDGE  →  OBJECTBOX VECTOR ANN",
        summary: "Privacy-first offline Android gallery with semantic text-to-image search—led the ML inference pipeline using quantized SigLIP via TFLite, a C++ JNI bridge, pure-Kotlin SentencePiece tokenizer, and ObjectBox vector search.",
        url: "https://github.com/Blackx16"
      },
      {
        title: "The Hexagon Ledger",
        domain: "Web3 · Credential Verification",
        span: 6,
        tone: "light",
        techSpec: "CLIENT SHA-256  →  CERTIFYCHAIN.SOL (SEPOLIA)  →  LIVE QR VERIFY",
        summary: "Decentralized credential verification dApp built with a Solidity smart contract (CertifyChain.sol) on Ethereum Sepolia, client-side SHA-256 hashing, and live QR scanning to prevent vocational-certificate fraud.",
        url: "https://github.com/Blackx16/hexledger"
      },
      {
        title: "ESRT–ALOU",
        domain: "Robotics · Embedded Tech · SSIP",
        span: 6,
        tone: "light",
        techSpec: "EMBEDDED HARDWARE  →  INTERACTIVE SENSING  →  SSIP PROTOTYPE",
        summary: "Interdisciplinary SSIP innovation project at GSFC University co-building an interactive emotional-support robotic companion integrating embedded hardware and software intelligence.",
        ambientImage: "assets/media/esrt-alou.jpg",
        url: "https://github.com/Blackx16"
      }
    ],
    experience: [
      {
        company: "EmailAgg",
        monogram: "EA",
        role: "Founder & Solo Developer",
        meta: "2026 – Present",
        summary: "Building and operating a commercial Telegram-based email aggregation SaaS (public beta) unifying Outlook, Gmail, and IMAP inboxes with FastAPI, Celery, Redis, PostgreSQL, OAuth 2.0, Fernet encryption, Microsoft Graph webhooks, and Razorpay."
      },
      {
        company: "GUIITAR Council",
        monogram: "GC",
        role: "Technical Associate (Operations & Automation)",
        meta: "Oct 2024 – May 2026 · Vadodara",
        summary: "Automated incubator workflows with Python and Google Apps Script, cutting manual data entry and file overhead for startups by 15+ hours weekly alongside data validation, spreadsheet automation, and operational audits."
      },
      {
        company: "Tech Solutions Mobile",
        monogram: "TS",
        role: "Software Intern",
        meta: "Dec 2025 – Jan 2026 · Remote",
        summary: "Migrated a legacy mobile GST billing tool into a multi-tenant web platform using local-first IndexedDB (<5s offline invoice generation) syncing to a Golang REST API with immutable CGST/SGST/IGST tax snapshots."
      },
      {
        company: "RC Centric Cafe",
        monogram: "RC",
        role: "Social Media Management Intern",
        meta: "Jun 2025 – Dec 2025",
        summary: "Built the cafe's social media presence from scratch—partnering with local influencers and food bloggers, editing video content, running Meta Ads campaigns, and growing local Google Maps visibility."
      },
      {
        company: "Vexma Technologies",
        logo: "assets/logos/vexma.png",
        role: "Production & Additive Manufacturing Intern",
        meta: "Dec 2024 – Jan 2025 · Vadodara",
        summary: "Managed end-to-end additive manufacturing workflows with SolidWorks and Materialise Magics, operating industrial ZRapid iSLM280 (Metal DMLS) and iSLA 660 3D printers under strict quality tolerances."
      },
      {
        company: "Independent Marketing & Branding Agency",
        monogram: "MB",
        role: "Co-founder",
        meta: "2026 – Present",
        summary: "Co-running a marketing and branding studio; delivered brand identity, colour palette, and logo design for launch client HERA Family Salon, Indore."
      }
    ],
    awards: [
      {
        label: "Hackathon Winner",
        title: "Smart India Hackathon 2025",
        distinction: "1st Prize · Team Hexagon Ledger",
        issuer: "SIH 2025",
        note: "Awarded 1st Prize for prototyping The Hexagon Ledger, a decentralized credential verification platform combating vocational-certificate fraud."
      }
    ]
  },
  {
    id: "theerth",
    theme: "emerald",
    name: "Theerth KR",
    shortName: "Theerth KR",
    role: "On-Device AI, Mobile Systems & Commercial Software",
    bio: "Builds privacy-first mobile AI tools, GST billing and CRM software, and embedded hardware systems—delivering reliable software for teams that need speed and full data ownership.",
    avatar: "https://avatars.githubusercontent.com/u/142710502?v=4",
    initials: "TK",
    linkLabel: "github.com/theerthkr",
    linkUrl: "https://github.com/theerthkr",
    projects: [
      {
        title: "EssentialMoments",
        domain: "On-Device AI · Private Visual Search",
        span: 7,
        tone: "accent",
        summary: "100% offline Android visual search engine powered by local CLIP neural embeddings—enabling field and enterprise teams to search sensitive image archives in plain language with zero cloud uploads.",
        url: "https://github.com/theerthkr/EssentialMoments"
      },
      {
        title: "Shigra Khata",
        domain: "FinTech · GST Billing & CRM",
        span: 5,
        tone: "light",
        summary: "Commercial GST invoicing, client ledger tracking, and billing automation software designed to cut manual reconciliation errors and speed up day-to-day financial operations.",
        url: "https://github.com/theerthkr/shigra-khata"
      },
      {
        title: "ESRT–ALOU",
        domain: "Robotics · Embedded Tech · SSIP",
        span: 12,
        tone: "dark",
        summary: "Interdisciplinary SSIP-backed innovation project at GSFC University combining embedded hardware, software intelligence, and human-centered design into an interactive robotic companion.",
        ambientImage: "assets/media/esrt-alou.jpg",
        url: "https://github.com/theerthkr"
      }
    ],
    experience: [
      {
        company: "Vexma Technologies",
        logo: "assets/logos/vexma.png",
        role: "Software & Mobile Solutions Developer",
        meta: "Vadodara, India",
        summary: "Delivered commercial technology solutions across mobile applications, client CRM workflows, and billing software."
      },
      {
        company: "Shigra Khata",
        monogram: "SK",
        role: "Co-Developer, Billing & CRM Systems",
        meta: "Commercial SaaS",
        summary: "Co-architected GST invoicing workflows, structured customer ledgers, and compliance-ready billing tools for growing businesses."
      }
    ],
    awards: []
  }
];
