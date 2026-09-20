export interface ServicePhase {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  clientOutcome: string;
}

export interface ServiceDetailData {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  description: string;
  metrics: { label: string; value: string; detail: string }[];
  technologies: string[];
  relatedProjects: string[];
  phases: ServicePhase[];
  faq: { question: string; answer: string }[];
}

export const servicesData: Record<string, ServiceDetailData> = {
  'web-development': {
    slug: 'web-development',
    title: 'Web Development',
    eyebrow: 'Full-Stack Web Engineering',
    tagline: 'Custom web applications engineered to load fast, convert visitors, and scale reliably.',
    description:
      'We build custom web products from scratch using Next.js, React, and TypeScript. No bloated WordPress templates or messy outsourced code. You work directly with senior engineers through weekly sprints and live working demos.',
    metrics: [
      { label: 'Direct Dev Access', value: 'Slack', detail: 'Direct channel with lead engineers' },
      { label: 'Weekly Demos', value: 'Live', detail: 'Working software preview every Friday' },
      { label: 'Code Ownership', value: '100%', detail: 'Clean GitHub commits in your private repo' },
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Redis', 'Vercel', 'AWS'],
    relatedProjects: ['kit-culture', 'gem-town', 'maza-gems'],
    phases: [
      {
        number: '01',
        title: 'Discovery & Business Logic',
        subtitle: 'Unpacking your idea without technical jargon',
        description:
          'We sit down with you to understand your real business model, customer workflows, and operational goals. We identify edge cases early so we build what your customers will actually use and pay for.',
        deliverables: ['Product Scope & Milestone Map', 'Database Entity Plan', 'User Journey Walkthrough', 'Sprint Schedule'],
        clientOutcome: 'Zero ambiguity — you know exactly what is being built, why, and when.',
      },
      {
        number: '02',
        title: 'Interactive Wireframes & UI',
        subtitle: 'Tap through the product before writing code',
        description:
          'We design interactive prototypes in Figma that you can open and test directly on your phone or laptop. You see the product come alive before a single dollar is spent on backend development.',
        deliverables: ['Clickable Figma Prototype', 'Component Design System', 'Mobile & Desktop Layouts', 'Design Tokens'],
        clientOutcome: 'An intuitive, polished interface that feels natural to your customers.',
      },
      {
        number: '03',
        title: 'Clean Technical Architecture',
        subtitle: 'Setting up the data flow for long-term speed',
        description:
          'We structure your database, APIs, and hosting for long-term reliability. We use Next.js 15, clean PostgreSQL schemas, and sensible caching so the site stays fast under high traffic.',
        deliverables: ['Database Schema & Migrations', 'Typed REST / GraphQL APIs', 'Authentication & Session Architecture', 'Hosting Topology'],
        clientOutcome: 'Sub-second page loads, solid data integrity, and zero backend bottlenecks.',
      },
      {
        number: '04',
        title: 'Weekly Sprints & Live Demos',
        subtitle: 'Watch your product come alive every week',
        description:
          'We write clean, strictly typed TypeScript code. Every Friday, you get a working preview URL and a short video walkthrough of what we shipped, so you can test features on real devices.',
        deliverables: ['Weekly Working Preview URLs', 'Clean React Components', 'Automated Test Checks', 'Documented Codebase'],
        clientOutcome: 'Complete transparency into progress with no guesswork or radio silence.',
      },
      {
        number: '05',
        title: 'Real-World Testing',
        subtitle: 'Testing on real slow 4G connections and real devices',
        description:
          'We test across Apple Safari, Google Chrome, iOS, Android, and tablets. We test edge cases, error states, and security so the application behaves gracefully in the wild.',
        deliverables: ['Cross-Browser QA Checklist', 'Mobile Device Audit', 'Security & Input Sanitization Review', 'Speed Profiling'],
        clientOutcome: 'A rock-solid web application that never crashes or leaks customer data.',
      },
      {
        number: '06',
        title: 'Calm, Zero-Drama Launch',
        subtitle: 'Going live on your domain with full telemetry',
        description:
          'We handle domain cutover, SSL certificates, database migrations, and real-time monitoring. Launch day is planned down to the minute so your team sleeps peacefully.',
        deliverables: ['Cutover Runbook', 'SSL & DNS Setup', 'Automated Daily Backups', 'Real-Time Error Alerting'],
        clientOutcome: 'A smooth launch day with zero unexpected downtime or broken links.',
      },
      {
        number: '07',
        title: 'Ongoing Partnership',
        subtitle: 'We stick around to support and iterate',
        description:
          'Shipping is just day one. We analyze real user feedback, fix edge cases, and help you plan future feature milestones as your customer base expands.',
        deliverables: ['30-Day Hypercare Support', 'Feature Sprint Planning', 'Security & Framework Updates', 'Performance Monitoring'],
        clientOutcome: 'A digital product that compounds in value as your business scales.',
      },
    ],
    faq: [
      {
        question: 'Why does Evliq Labs build with Next.js and TypeScript?',
        answer:
          'Next.js gives your web app instant page transitions and exceptional SEO rankings. TypeScript eliminates entire classes of runtime bugs before code ever reaches production.',
      },
      {
        question: 'How long does a typical web application build take?',
        answer:
          'A custom web application or product MVP typically takes 4 to 8 weeks from initial discovery to live production launch, delivered in structured weekly milestone releases.',
      },
      {
        question: 'Do you maintain and update the software after launch?',
        answer:
          'Yes. Every build includes a 30-day post-launch support window, followed by flexible ongoing retainers for feature additions, security patching, and scaling advice.',
      },
    ],
  },

  'mobile-app-development': {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    eyebrow: 'iOS & Android Engineering',
    tagline: 'Fluid mobile applications engineered for the App Store and Google Play.',
    description:
      'We craft iOS and Android mobile applications built for real daily use. Using React Native and Flutter, we deliver smooth 60fps animations, biometric FaceID sign-in, offline-first SQLite sync, and complete App Store submission.',
    metrics: [
      { label: 'Physical Testing', value: 'Real', detail: 'Tested on physical iPhones & Androids' },
      { label: 'Store Launch', value: 'End-to-End', detail: 'We handle Apple & Google submission' },
      { label: 'Direct Dev Access', value: 'Slack', detail: 'Direct channel with mobile engineers' },
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'TypeScript', 'Firebase', 'SQLite', 'Fastlane'],
    relatedProjects: ['gem-town', 'm-classic-shoes', 'kit-culture'],
    phases: [
      {
        number: '01',
        title: 'Mobile Workflows & Ergonomics',
        subtitle: 'Designed for thumbs, not mouse cursors',
        description:
          'Mobile interfaces need to feel effortless. We map user journeys around natural one-handed reach zones, bottom-sheet dialogs, and fluid swipe gestures.',
        deliverables: ['User Flow Diagrams', 'Thumb-Zone Layouts', 'Navigation Hierarchy', 'Low-Fidelity Wireframes'],
        clientOutcome: 'Your users effortlessly navigate the application without friction.',
      },
      {
        number: '02',
        title: 'Interactive Screen Prototypes',
        subtitle: 'Test the app on your phone via Figma Mirror',
        description:
          'We prototype transitions and spring physics so you can test tactile feedback directly on your phone before writing a single line of code.',
        deliverables: ['Clickable Mobile Prototype', 'Haptic & Transition Specs', 'Dark & Light Mode Variants', 'App Icon Concepts'],
        clientOutcome: 'You feel the exact product experience before engineering begins.',
      },
      {
        number: '03',
        title: 'Offline-First Local Storage',
        subtitle: 'Your app works even when connectivity drops',
        description:
          'We engineer local SQLite data persistence. Users can view inventory, record transactions, and browse catalogs even in airplane mode or spotty 4G, with automatic background sync upon reconnect.',
        deliverables: ['Local SQLite Database Architecture', 'Background Sync Engine', 'Secure Keychain Biometrics', 'Data Sync Rules'],
        clientOutcome: 'Zero loading spinners or frozen screens when users have poor network connectivity.',
      },
      {
        number: '04',
        title: 'Hardware & Native Features',
        subtitle: 'Camera scanners, FaceID, and push notifications',
        description:
          'We hook your app directly into device hardware: instant FaceID/Fingerprint biometric sign-in, camera barcode/QR scanning, GPS mapping, and rich interactive push notifications.',
        deliverables: ['Biometric Auth Implementation', 'Camera Scanner Module', 'Push Notification Setup (APNs & FCM)', 'Deep-Link Routing'],
        clientOutcome: 'An app that feels like a natural extension of the phone.',
      },
      {
        number: '05',
        title: 'Multi-Device Lab Testing',
        subtitle: 'Testing across notches, Dynamic Islands, and screen sizes',
        description:
          'We test across a physical device matrix: newer iPhones with Dynamic Island, older iPhones, budget Androids, and tablets to guarantee visual stability.',
        deliverables: ['Device Compatibility Report', 'Memory & Battery Optimization', 'Crashlytics Integration', 'TestFlight Beta Builds'],
        clientOutcome: 'Zero crashes and smooth performance across all popular phone models.',
      },
      {
        number: '06',
        title: 'App Store & Google Play Submission',
        subtitle: 'Navigating guidelines for first-time approval',
        description:
          'We handle the complete publishing process: certificates, privacy disclosure forms, store screenshots, and resolving Apple Human Interface Guidelines.',
        deliverables: ['Apple Developer & Google Play Setup', 'Store Screenshots & Copy', 'Privacy Policy Disclosures', 'Live Store Production Links'],
        clientOutcome: 'Your app is live and discoverable on global App Stores without rejection delays.',
      },
      {
        number: '07',
        title: 'Over-The-Air (OTA) Updates',
        subtitle: 'Ship urgent fixes in minutes without store review delays',
        description:
          'We configure Over-The-Air update pipelines so critical UI updates and bug fixes can be delivered instantly to active user devices without waiting days for App Store review.',
        deliverables: ['OTA Hotfix Pipeline', 'In-App Analytics & Telemetry', 'Crash Alerting', 'OS Compatibility Updates'],
        clientOutcome: 'Fast release velocity that keeps your mobile app fresh and bug-free.',
      },
    ],
    faq: [
      {
        question: 'Should I choose React Native or Flutter?',
        answer:
          'Both are battle-tested frameworks that deliver 60 FPS performance and save 40-50% in development costs by sharing a single codebase across iOS and Android.',
      },
      {
        question: 'Will you manage the App Store submission process?',
        answer:
          'Yes. We handle end-to-end publishing, including provisioning profiles, cryptographic signing, store metadata, screenshot generation, and addressing Apple/Google review criteria.',
      },
    ],
  },

  'ecommerce-development': {
    slug: 'ecommerce-development',
    title: 'E-Commerce Platforms',
    eyebrow: 'Commerce Engineering & Architecture',
    tagline: 'High-converting online storefronts with instant checkout and real-time inventory sync.',
    description:
      'We build custom e-commerce platforms that convert visitors into repeat buyers. Instant product search, 1-click Apple Pay checkouts, direct bank settlements, and automated inventory sync between your physical stores and website.',
    metrics: [
      { label: 'Stock Accuracy', value: '100%', detail: 'Atomic sync between physical store & web' },
      { label: 'Direct Payouts', value: 'Direct', detail: 'Funds settle straight into your merchant bank' },
      { label: 'Mobile Checkout', value: '<60s', detail: 'Frictionless Apple Pay & WhatsApp alerts' },
    ],
    technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Redis', 'Tailwind CSS', 'Shopify Storefront API', 'WhatsApp Business API'],
    relatedProjects: ['kit-culture', 'gem-town', 'maza-gems'],
    phases: [
      {
        number: '01',
        title: 'Catalog Taxonomy & Instant Search',
        subtitle: 'Helping shoppers find products in seconds',
        description:
          'We organize your product catalog into a high-speed relational schema. Fast filtering by size, color, collection, and price with instant results and zero page reloads.',
        deliverables: ['Product Hierarchy & Category Plan', 'Variant Matrix Database Schema', 'Instant Filter Architecture', 'Catalog Caching Engine'],
        clientOutcome: 'Shoppers find what they want instantly on mobile devices.',
      },
      {
        number: '02',
        title: 'Mobile-First Product Pages',
        subtitle: 'Product pages designed to convert browsers into buyers',
        description:
          'We craft product display pages with high-resolution image galleries, instant size selectors, sticky mobile Add to Cart triggers, and live inventory badges.',
        deliverables: ['High-Conversion Product Page Designs', 'Cart Drawer Experience', 'Related Products & Upsell Logic', 'Customer Reviews Integration'],
        clientOutcome: 'Higher average order values and immediate visual trust with prospective buyers.',
      },
      {
        number: '03',
        title: '1-Click Checkout & Local Payments',
        subtitle: 'Eliminating every millisecond of checkout friction',
        description:
          'We integrate modern checkout rails with Stripe and local payment gateways. Shoppers checkout with Apple Pay, Google Pay, or local cards without typing repetitive forms.',
        deliverables: ['Stripe 1-Click Apple/Google Pay', 'Address Autocomplete', 'Dynamic Shipping & Tax Calculator', 'Local Gateway Integrations'],
        clientOutcome: 'Fewer abandoned carts and faster completed orders on mobile.',
      },
      {
        number: '04',
        title: 'Real-Time Inventory Sync',
        subtitle: 'Preventing overselling across physical and online stores',
        description:
          'We implement database transaction locks on checkout. When a customer buys the last item online or at your shop cash register, stock updates everywhere simultaneously.',
        deliverables: ['Inventory Reservation Logic', 'Multi-Warehouse Allocation Rules', 'Low-Stock Notifications', 'Barcode Receiving Flow'],
        clientOutcome: 'Zero customer complaints about items being sold twice.',
      },
      {
        number: '05',
        title: 'Dispatch & WhatsApp Order Tracking',
        subtitle: 'Automated post-purchase updates on WhatsApp and email',
        description:
          'When an order is confirmed, the warehouse packing slip prints automatically, the courier is notified, and the customer receives tracking updates on WhatsApp.',
        deliverables: ['Automated PDF Packing Slips', 'Courier API Tracking Hook', 'WhatsApp Order Notification Bot', 'Customer Returns Portal'],
        clientOutcome: 'Customers stay informed without constantly calling your support team.',
      },
      {
        number: '06',
        title: 'Abandoned Cart Recovery',
        subtitle: 'Recapturing lost revenue on autopilot',
        description:
          'When a customer enters contact information but leaves before paying, an automated, friendly reminder triggers via WhatsApp or email with a 1-click recovery link.',
        deliverables: ['WhatsApp & Email Recovery Funnels', 'Discount & Promo Code Engine', 'Customer Purchase History', 'Conversion Analytics'],
        clientOutcome: 'Recapture 15% to 25% of abandoned carts without additional ad spend.',
      },
      {
        number: '07',
        title: 'Operational Admin Dashboard',
        subtitle: 'Clear visibility into daily sales, margins, and stock',
        description:
          'A single, fast admin portal showing gross sales, profit margins, top-selling items, and inventory replenishment forecasting.',
        deliverables: ['Executive Sales Dashboard', 'Inventory Performance Reports', 'Customer Order CRM', 'Daily Settlement Reconciliation'],
        clientOutcome: 'Business owners make inventory buying decisions with total clarity.',
      },
    ],
    faq: [
      {
        question: 'Can you integrate local Sri Lankan and international payment gateways?',
        answer:
          'Yes. We build unified checkouts supporting international credit cards via Stripe as well as local payment rails (PayHere, WebXpay, Genie, FriMi, and Bank Transfer verification).',
      },
      {
        question: 'How do you prevent overselling between physical retail stores and the website?',
        answer:
          'We use real-time database transactions with atomic concurrency locks. When an item is sold either at your physical shop counter or online, inventory deducts across all channels in milliseconds.',
      },
    ],
  },

  'custom-software-development': {
    slug: 'custom-software-development',
    title: 'Custom Software & ERP',
    eyebrow: 'Enterprise Business Transformation',
    tagline: 'Custom business software that replaces scattered spreadsheets, WhatsApp chats, and paper.',
    description:
      'We replace operational bottlenecks with custom business platforms tailored to how your company actually works. Manage inventory, track margins, and give staff clear role-based permissions.',
    metrics: [
      { label: 'Central Hub', value: 'Unified', detail: 'Eliminates WhatsApp & Excel chaos' },
      { label: 'Role Security', value: 'Strict', detail: 'Tailored permissions for Cashier vs Owner' },
      { label: 'Code Ownership', value: '100%', detail: 'Standard Postgres & Next.js you own forever' },
    ],
    technologies: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Docker', 'Redis'],
    relatedProjects: ['mn-collections', 'gem-town-administration', 'm-classic-shoes'],
    phases: [
      {
        number: '01',
        title: 'Workflow Mapping',
        subtitle: 'Understanding how your team actually works day-to-day',
        description:
          'We map every spreadsheet, WhatsApp approval chain, and paper invoice running your business. We identify where orders get lost, where billing delays happen, and where mistakes occur.',
        deliverables: ['Workflow & Process Map', 'Spreadsheet Data Migration Plan', 'Role & Permission Spec', 'Bottleneck Elimination Plan'],
        clientOutcome: 'A clear software blueprint that directly solves your team’s daily friction points.',
      },
      {
        number: '02',
        title: 'Role-Based Permissions (RBAC)',
        subtitle: 'Staff only see what they need to do their job',
        description:
          'We set up strict role-based access control. Directors view overall profits and bank balances; branch managers see team quotas; counter staff only process invoices with financial data masked.',
        deliverables: ['Role Permission Matrix', 'Audit Logging System', 'Encrypted Credentials', 'Secure Staff Sign-In'],
        clientOutcome: 'Total financial privacy and confidence across all company departments.',
      },
      {
        number: '03',
        title: 'Fast Operational Tables',
        subtitle: 'Built for speed, keyboard shortcuts, and zero lag',
        description:
          'Internal tools need speed. We design high-density data tables with inline search, bulk row actions, keyboard shortcuts, and responsive layouts that work on desktop monitors or tablets.',
        deliverables: ['High-Density Table Prototypes', 'Inline Edit & Search Logic', 'Custom Status Badges', 'Tablet Companion Views'],
        clientOutcome: 'Staff complete repetitive tasks in seconds without clunky navigation.',
      },
      {
        number: '04',
        title: 'Automated Event Triggers',
        subtitle: 'Actions happen automatically across departments',
        description:
          'When an order is approved: stock is reserved, a PDF invoice is created, warehouse staff get a packing alert, and accounts receive the journal entry with zero manual copy-pasting.',
        deliverables: ['Event Trigger Engine', 'PDF Invoice & Receipt Generator', 'Email & SMS Staff Alerts', 'Accounting Export Formats'],
        clientOutcome: 'Zero dropped balls between sales, warehouse, and accounting teams.',
      },
      {
        number: '05',
        title: 'Data Migration from Excel',
        subtitle: 'Safely moving years of past records into the new system',
        description:
          'We write custom migration scripts to clean, normalize, and import your existing customer lists, inventory balances, and sales history from Excel or Google Sheets with zero data loss.',
        deliverables: ['Spreadsheet Cleaning Scripts', 'Opening Balance Verification', 'Staging Dry-Run Audit', 'Rollback Safety Net'],
        clientOutcome: 'A clean start with all historical customer and order history fully intact.',
      },
      {
        number: '06',
        title: 'Staff Onboarding & Supervised Rollout',
        subtitle: 'Ensuring your team is comfortable from day one',
        description:
          'We conduct interactive training sessions for your management and front-line staff. We run parallel operations during the first week to ensure everyone is confident with the platform.',
        deliverables: ['Video Training Guides', '1-Page Staff Reference Sheets', 'Dedicated Onboarding Slack/WhatsApp Channel', 'First-Week Go-Live Support'],
        clientOutcome: 'High staff confidence and immediate enthusiastic adoption across all branches.',
      },
      {
        number: '07',
        title: 'Executive Analytics & Margins',
        subtitle: 'Real-time visibility into overall business health',
        description:
          'A single dashboard showing live gross margins, top salesperson performance, slow-moving inventory alerts, and projected cash flow updated in real time.',
        deliverables: ['Executive KPI Dashboard', 'Automated Weekly Summaries', 'Financial CSV/PDF Exports', 'Long-Term Roadmap'],
        clientOutcome: 'Business owners make buying and pricing decisions based on real data rather than end-of-month guesswork.',
      },
    ],
    faq: [
      {
        question: 'Can you migrate our existing Excel spreadsheets into the new system?',
        answer:
          'Yes. We regularly clean, normalize, and import thousands of historical records from Excel, Google Sheets, or older software with complete data reconciliation.',
      },
      {
        question: 'Do we own the software, or are we locked into monthly subscriptions?',
        answer:
          'You own 100% of the custom software and source code. There are no per-user monthly subscription fees or vendor lock-in.',
      },
    ],
  },

  'ai-automation': {
    slug: 'ai-automation',
    title: 'AI & Automation',
    eyebrow: 'Applied Machine Intelligence',
    tagline: 'Practical automation and AI that save your team real hours every week.',
    description:
      'We build practical AI workflows grounded in verified company documents. We avoid speculative hype and hallucinations by engineering secure RAG pipelines, invoice OCR extraction, and automated decision engines with human oversight.',
    metrics: [
      { label: 'Grounded Data', value: 'Zero Fake', detail: 'Verified RAG with real citations' },
      { label: 'Hours Saved', value: '20+ hrs/wk', detail: 'Automates manual invoice & support tasks' },
      { label: 'Human in Loop', value: 'Always', detail: 'Manual review triggers whenever needed' },
    ],
    technologies: ['OpenAI', 'Python', 'FastAPI', 'LangChain', 'PostgreSQL', 'pgvector', 'TypeScript', 'Next.js'],
    relatedProjects: ['maza-gem-lab', 'gem-town-administration', 'mazagems'],
    phases: [
      {
        number: '01',
        title: 'Knowledge Ingestion & Cleaning',
        subtitle: 'Feeding the AI verified company facts, not internet guesses',
        description:
          'We collect and clean your product catalogs, return policies, technical guides, and internal FAQs. The AI answers exclusively from verified company facts.',
        deliverables: ['Document Cleaning Pipeline', 'Vector Database Setup', 'Document Indexing Strategy', 'Automated Content Refreshes'],
        clientOutcome: 'An intelligent system that knows your business rules without ever inventing false information.',
      },
      {
        number: '02',
        title: 'RAG Architecture & Guardrails',
        subtitle: 'Grounding every output in verifiable source documents',
        description:
          'We engineer retrieval pipelines that find exact source paragraphs before answering. Strict guardrails decline off-topic questions or competitor queries.',
        deliverables: ['Document Retrieval Engine', 'Source Citation Verification', 'Prompt Injection Defenses', 'Hallucination Safeguards'],
        clientOutcome: 'Answers that customers and team members can trust 100%, complete with source links.',
      },
      {
        number: '03',
        title: 'Human-in-the-Loop Safeguards',
        subtitle: 'Staff approval triggers for high-stakes actions',
        description:
          'Not everything should be automated blindly. For high-stakes actions (such as processing returns or confirming pricing), the system drafts the action and requests a 1-click human approval.',
        deliverables: ['Admin Approval Queue', 'Threshold Trigger Logic', 'Drafted Email & WhatsApp Responses', 'Audit Trail of Approved Actions'],
        clientOutcome: 'The speed of automation with the safety and common sense of human oversight.',
      },
      {
        number: '04',
        title: 'Invoice & Document OCR',
        subtitle: 'Extracting clean data from photos and PDFs',
        description:
          'We build vision pipelines that read photos of vendor receipts, bills, and export documents, instantly converting them into structured database rows ready for your accounting system.',
        deliverables: ['PDF & Photo OCR Parser', 'Structured JSON Extraction', 'Accuracy Confidence Scoring', 'Direct ERP Line-Item Sync'],
        clientOutcome: 'Eliminates repetitive manual typing and data-entry errors.',
      },
      {
        number: '05',
        title: 'WhatsApp Customer Concierge',
        subtitle: 'Answering customer questions 24/7 in natural language',
        description:
          'We deploy intelligent support agents that answer product questions, check order statuses, and qualify inbound sales leads across your website and WhatsApp Business.',
        deliverables: ['WhatsApp & Website Chat Widget', 'Lead Qualification Triage', 'Natural Language Answers', 'Smooth Hand-off to Human Staff'],
        clientOutcome: 'Never miss an international sales inquiry, even outside business hours.',
      },
      {
        number: '06',
        title: 'Data Privacy & Zero Training',
        subtitle: 'Your proprietary company data is never used to train public models',
        description:
          'We ensure your internal documents, pricing lists, and customer data are never retained or used to train public AI models. Data is encrypted in transit and at rest.',
        deliverables: ['Zero-Data-Retention API Setup', 'Encrypted Vector Database', 'Role-Based Access Controls', 'Privacy Documentation'],
        clientOutcome: 'Total peace of mind that your trade secrets and customer data remain private.',
      },
      {
        number: '07',
        title: 'Continuous Accuracy Tuning',
        subtitle: 'Refining answers based on real conversation logs',
        description:
          'We review unanswered customer questions and deflection rates each month, refining system prompts and updating company FAQs so the AI gets smarter over time.',
        deliverables: ['Monthly Analytics Report', 'Unanswered Question Log', 'Prompt Accuracy Refinements', 'Cost Optimization Reviews'],
        clientOutcome: 'An automated assistant that continuously improves its resolution rate.',
      },
    ],
    faq: [
      {
        question: 'Will the AI make up false information or wrong prices?',
        answer:
          'No. We build strict Retrieval-Augmented Generation (RAG) pipelines that instruct the system to answer exclusively from verified company documents. If an answer is not in the documentation, it gracefully hands the customer over to human staff.',
      },
      {
        question: 'Will our proprietary business data be used to train OpenAI or public models?',
        answer:
          'Never. We use enterprise zero-data-retention API agreements where customer inputs and outputs are never stored or used to train public foundation models.',
      },
    ],
  },

  'ui-ux-design': {
    slug: 'ui-ux-design',
    title: 'UI/UX Design Systems',
    eyebrow: 'Product Design & Ergonomics',
    tagline: 'Product design you can tap on your phone before writing a single line of code.',
    description:
      'We design digital products that look beautiful and make business sense. From user research and wireframes to clickable Figma prototypes and modular design systems that our developers turn into clean React code.',
    metrics: [
      { label: 'Interactive Figma', value: 'Tap on Phone', detail: 'Test prototypes before writing code' },
      { label: 'Design Tokens', value: '1:1', detail: 'Figma components map directly to React' },
      { label: 'Accessibility', value: 'WCAG AA', detail: 'High-contrast readable typography' },
    ],
    technologies: ['Figma', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Radix UI'],
    relatedProjects: ['gem-town', 'kit-culture', 'maza-gems'],
    phases: [
      {
        number: '01',
        title: 'User Research & Journey Mapping',
        subtitle: 'Understanding who uses the product and what they need',
        description:
          'We map the exact steps a customer takes to accomplish a task. We identify where visitors get confused, where drop-offs happen, and what information they need at each step.',
        deliverables: ['User Flow Maps', 'Task Hierarchy Diagrams', 'Feature Priority Backlog', 'UX Research Notes'],
        clientOutcome: 'Designs built to solve real customer pain points and maximize conversion rates.',
      },
      {
        number: '02',
        title: 'Wireframes & Layout Structure',
        subtitle: 'Testing layout logic before getting distracted by colors',
        description:
          'We build low-fidelity grayscale wireframes. This lets you and your team evaluate content hierarchy and page structure without getting bogged down in color choices.',
        deliverables: ['Low-Fidelity Screen Layouts', 'Information Architecture Sitemap', 'Content Hierarchy Plans', 'Review Notes'],
        clientOutcome: 'Intuitive navigation that visitors understand in under 3 seconds.',
      },
      {
        number: '03',
        title: 'Figma Design System & Tokens',
        subtitle: 'Reusable components built for long-term consistency',
        description:
          'We construct an organized Figma component library with design tokens for colors, typography, spacing, and buttons. Everything is built with auto-layout variants for easy updates.',
        deliverables: ['Figma Component Library', 'Design Tokens (Color, Font, Spacing)', 'Dark & Light Mode Variants', 'Interactive States (Default, Hover, Disabled)'],
        clientOutcome: 'Cohesive brand identity and lower design costs when adding future features.',
      },
      {
        number: '04',
        title: 'Clickable Mobile Prototypes',
        subtitle: 'Experience the app on your phone via Figma Mirror',
        description:
          'We prototype screen transitions, modal dialogs, and drawer interactions so you can tap through the entire user experience on a physical phone before coding starts.',
        deliverables: ['Clickable Mobile & Web Prototypes', 'Transition Specs', 'Empty State Designs', 'Mobile Touch Guidelines'],
        clientOutcome: 'Total alignment on product ergonomics before spending engineering hours.',
      },
      {
        number: '05',
        title: 'Accessibility & Contrast Audit',
        subtitle: 'Ensuring your product is readable for everyone',
        description:
          'We test color contrast ratios against WCAG 2.1 AA standards and ensure touch targets are at least 44x44px so buttons are easy to tap on all screen sizes.',
        deliverables: ['Accessibility Checklist', 'Color Contrast Compliance Matrix', 'Touch Target Audit', 'Legibility Review'],
        clientOutcome: 'Clean, legible interfaces that work comfortably in all lighting conditions.',
      },
      {
        number: '06',
        title: 'Developer Handoff',
        subtitle: 'Zero discrepancy between Figma and production code',
        description:
          'Because our designers also understand frontend engineering, our Figma files include exact CSS values, responsive breakpoint behaviors, and exported SVGs for instant implementation.',
        deliverables: ['Figma Developer Specs', 'Exported Vector Asset Pack', 'Tailwind Config Token Sync', 'Developer Walkthrough Session'],
        clientOutcome: 'The live product looks and behaves exactly like the approved designs.',
      },
      {
        number: '07',
        title: 'Post-Launch UX Review',
        subtitle: 'Refining layouts based on real user behavior',
        description:
          'After launch, we review real user session recordings and drop-off points, refining button placements and form layouts to steadily improve conversion rates.',
        deliverables: ['User Drop-Off Analysis', 'UX Refinement Recommendations', 'Form Optimization Specs', 'Conversion Review'],
        clientOutcome: 'A continuously improving product that delivers better business results.',
      },
    ],
    faq: [
      {
        question: 'Do you deliver complete Figma source files?',
        answer:
          'Yes. You receive 100% ownership of the structured Figma files, including components, auto-layouts, tokens, and responsive screens.',
      },
      {
        question: 'Can you work with our existing development team?',
        answer:
          'Absolutely. We regularly collaborate with in-house engineering teams, providing clean design tokens, Tailwind configs, and component specs for seamless integration.',
      },
    ],
  },

  'cloud-solutions': {
    slug: 'cloud-solutions',
    title: 'Cloud & DevOps Solutions',
    eyebrow: 'Resilient Infrastructure Engineering',
    tagline: 'Reliable cloud setup on AWS, GCP, and Cloudflare with automated push-to-deploy.',
    description:
      'We architect, automate, and secure cloud infrastructure on AWS, Google Cloud, and Cloudflare. Automated GitHub CI/CD pipelines, encrypted daily backups, and sensible resource sizing so your product is fast and your bills stay reasonable.',
    metrics: [
      { label: 'Deployment', value: 'Automated', detail: 'GitHub push triggers automated build & release' },
      { label: 'Daily Backups', value: 'Automated', detail: 'Encrypted off-site database snapshots' },
      { label: 'Cost Sensible', value: 'Pragmatic', detail: 'No bloated cloud bills; right-sized infrastructure' },
    ],
    technologies: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Cloudflare', 'GitHub Actions', 'Linux'],
    relatedProjects: ['mn-collections', 'gem-town-administration', 'maza-gem-lab'],
    phases: [
      {
        number: '01',
        title: 'Cloud Architecture & Cost Audit',
        subtitle: 'Finding security risks, bottlenecks, and wasted server spend',
        description:
          'We inspect your current cloud setup, database configurations, and monthly cloud bills. We eliminate oversized server resources that cost you unnecessary money.',
        deliverables: ['Security & Access Review', 'Cloud Bill Optimization Plan', 'Bottleneck Assessment', 'Disaster Recovery Plan'],
        clientOutcome: 'Immediate clarity on server security and lower monthly cloud bills.',
      },
      {
        number: '02',
        title: 'Infrastructure as Code (Terraform)',
        subtitle: 'Automated, reproducible server environments',
        description:
          'We script your cloud infrastructure using Terraform. Staging and production environments can be provisioned or recovered in minutes with consistent configurations.',
        deliverables: ['Terraform Infrastructure Modules', 'Isolated Staging & Production VPCs', 'Automated SSL & DNS Setup', 'Version-Controlled Cloud Specs'],
        clientOutcome: 'Zero manual server setup errors and instant environment replication.',
      },
      {
        number: '03',
        title: 'Containerization with Docker',
        subtitle: 'Reliable app packaging that runs identically anywhere',
        description:
          'We containerize your backend applications into lightweight Docker images, ensuring that what works on a developer’s laptop runs identically in production.',
        deliverables: ['Optimized Multi-Stage Dockerfiles', 'Container Health Check Rules', 'Environment Variable Security', 'Auto-Restart Policies'],
        clientOutcome: 'Consistent deployments with zero "it works on my machine" issues.',
      },
      {
        number: '04',
        title: 'Automated GitHub CI/CD Pipelines',
        subtitle: 'Push code to GitHub, deploy automatically in minutes',
        description:
          'We configure GitHub Actions pipelines that run automated tests and linting on every commit. When tests pass, the new version deploys to production with zero downtime.',
        deliverables: ['GitHub Actions Deployment Workflows', 'Zero-Downtime Rolling Deployment', 'Automated Test Checks', '1-Click Rollback Script'],
        clientOutcome: 'Your team ships updates safely in minutes without manual FTP or SSH steps.',
      },
      {
        number: '05',
        title: 'Automated Backups & Disaster Recovery',
        subtitle: 'Encrypted off-site snapshots so your data is always safe',
        description:
          'We configure automated daily database backups with off-site encrypted storage. In the event of an outage or human error, systems can be restored quickly.',
        deliverables: ['Automated Daily Database Snapshots', 'Encrypted Off-Site Storage', 'Tested Restore Runbook', 'Point-in-Time Recovery Setup'],
        clientOutcome: 'Your critical business data is safe from hardware failures and accidental deletions.',
      },
      {
        number: '06',
        title: 'Global Edge & Cloudflare CDN',
        subtitle: 'Serving pages fast to global visitors with DDoS protection',
        description:
          'We set up Cloudflare edge caching, SSL, and Web Application Firewall rules, ensuring your website loads quickly across Sri Lanka, the Middle East, Europe, and the US.',
        deliverables: ['Cloudflare Edge Caching Rules', 'Web Application Firewall (WAF)', 'DDoS Protection Shield', 'SSL / TLS 1.3 Hardening'],
        clientOutcome: 'Fast global loading speeds and strong protection against malicious traffic.',
      },
      {
        number: '07',
        title: 'Real-Time Health Monitoring',
        subtitle: 'Knowing about issues before your customers notice them',
        description:
          'We set up uptime monitors and error alerting with Sentry and Slack, notifying our engineers immediately if a database or API endpoint behaves abnormally.',
        deliverables: ['Uptime Monitoring Checkers', 'Slack Error Alert Integration', 'Resource Usage Dashboards', 'Monthly Reliability Notes'],
        clientOutcome: 'Complete peace of mind that your product is continuously monitored.',
      },
    ],
    faq: [
      {
        question: 'Which cloud provider do you recommend (AWS, GCP, or Cloudflare)?',
        answer:
          'We recommend the right tool for your specific scale: Cloudflare + Vercel for fast web applications, and AWS or Google Cloud for custom backend databases and AI microservices.',
      },
    ],
  },
  'mvp-development': {
    slug: 'mvp-development',
    title: 'MVP Development for Startups',
    eyebrow: 'Rapid Founder-to-Market Sprint',
    tagline: 'Turn your concept into a working, investor-ready digital product in 4 to 6 weeks.',
    description:
      'We help early-stage founders and corporate innovators launch high-impact Minimum Viable Products without overbuilding or burning runway. From clickable Figma prototypes to production-ready web and mobile apps with clean code ownership.',
    metrics: [
      { label: 'Time to Market', value: '4-6 Wks', detail: 'From kickoff to production launch' },
      { label: 'Weekly Demos', value: 'Every Fri', detail: 'Working software preview every week' },
      { label: 'Code Ownership', value: '100%', detail: 'Full IP transfer to your private repo' },
    ],
    technologies: ['Next.js 15', 'React Native', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Stripe', 'Vercel'],
    relatedProjects: ['kit-culture', 'maza-gem-lab', 'gem-town'],
    phases: [
      {
        number: '01',
        title: 'Scope Trimming & Killer Feature',
        subtitle: 'Ruthlessly cutting nice-to-haves to protect your launch date',
        description:
          'Most startup founders run out of money because they try to build 20 features before launching. We sit down with you to identify the 1 core value proposition your initial users will pay for, eliminating secondary complexity.',
        deliverables: ['Lean MVP Scope Matrix', 'User Journey Workflow', 'Technical Stack Recommendation', '4-Week Sprint Schedule'],
        clientOutcome: 'Crystal clarity on exactly what is being built to launch within budget and on time.',
      },
      {
        number: '02',
        title: 'Clickable Prototype in Figma',
        subtitle: 'Test your product before writing a single line of backend code',
        description:
          'We design an interactive prototype that you can click through directly on your phone or laptop. Use this to conduct early customer discovery interviews or pitch angel investors.',
        deliverables: ['Clickable Figma Prototype', 'Component Style System', 'Desktop & Mobile UI Views', 'Investor Deck Screen Exports'],
        clientOutcome: 'A visually stunning product demonstration that gets early users and investors excited.',
      },
      {
        number: '03',
        title: 'Lean Data & Auth Architecture',
        subtitle: 'Foundational backend setup designed for rapid feature delivery',
        description:
          'We configure Supabase or PostgreSQL with strict security policies, social logins (Google/Apple), and clean schemas. No fragile no-code workarounds — genuine production software from day one.',
        deliverables: ['Relational Database Schema', 'Social & Magic Link Auth', 'Row-Level Security (RLS)', 'Automated Migrations'],
        clientOutcome: 'A rock-solid backend foundation that won’t need to be rewritten after your seed round.',
      },
      {
        number: '04',
        title: 'Core Feature Build & Weekly Demos',
        subtitle: 'Writing clean TypeScript and shipping working software every 5 days',
        description:
          'We build your product iteratively. Every Friday, we deliver a working preview URL and demo recording so you can test new features on real devices and give immediate feedback.',
        deliverables: ['Weekly Working Staging URLs', 'Strictly Typed Codebase', 'Fast Responsive UI', 'Asynchronous Slack Updates'],
        clientOutcome: 'Complete transparency into progress with zero radio silence or surprise delays.',
      },
      {
        number: '05',
        title: 'Onboarding & Stripe Monetization',
        subtitle: 'Setting up frictionless signups and real payment capture',
        description:
          'We integrate Stripe Checkout or Customer Portal so you can start charging users immediately. We build a clean 2-step onboarding flow that guides first-time users to their "aha!" moment.',
        deliverables: ['Stripe Checkout Integration', 'Frictionless Onboarding Flow', 'Transactional Email Setup', 'Customer Webhook Handlers'],
        clientOutcome: 'The ability to monetize your product and collect customer revenue on day one.',
      },
      {
        number: '06',
        title: 'Production Deployment & Analytics',
        subtitle: 'Going live on custom domain with error monitoring and event tracking',
        description:
          'We deploy your MVP to Vercel and Cloudflare, connect your custom domain, set up PostHog or Google Analytics, and ensure Sentry error reporting catches any edge case immediately.',
        deliverables: ['Domain Cutover & SSL Setup', 'PostHog / Mixpanel Analytics', 'Sentry Real-Time Error Alerting', 'App Store / Play Store Build'],
        clientOutcome: 'A live, publicly accessible product tracking user conversions in real time.',
      },
      {
        number: '07',
        title: 'Post-Launch Handover & Iteration',
        subtitle: 'Full codebase transfer and data-driven feature planning',
        description:
          'You own 100% of the intellectual property, clean GitHub repository, and documentation. We review real user behavior data with you to prioritize features for your V2 sprint.',
        deliverables: ['100% Code & IP Transfer', 'Architecture & Deployment Documentation', 'User Analytics Review', 'V2 Roadmap Recommendations'],
        clientOutcome: 'Complete independence with full code ownership and a clear path toward product-market fit.',
      },
    ],
    faq: [
      {
        question: 'How fast can you actually launch an MVP?',
        answer:
          'Our standard MVP sprint runs 4 to 6 weeks. By focusing ruthlessly on the core value loop and leveraging modern frameworks like Next.js and Supabase, we ship production-grade software without cutting engineering corners.',
      },
      {
        question: 'Do I own the intellectual property and source code?',
        answer:
          'Yes, 100%. All code, designs, and database migrations belong entirely to you from day one. We deliver clean commits directly into your private GitHub organization.',
      },
      {
        question: 'What happens if we need changes or more features after launch?',
        answer:
          'Every MVP includes a post-launch hypercare period. After that, you can either transition to our monthly engineering pod, retain us for targeted sprints, or hand the documented codebase over to your in-house hires.',
      },
    ],
  },
  'saas-development': {
    slug: 'saas-development',
    title: 'SaaS Application Development',
    eyebrow: 'Multi-Tenant Software Engineering',
    tagline: 'Enterprise-grade SaaS platforms built for recurring revenue, high security, and effortless scaling.',
    description:
      'We design and engineer modern B2B and B2C software-as-a-service applications. Featuring isolated multi-tenant data architecture, automated Stripe subscription billing, granular team permissions, and real-time event analytics.',
    metrics: [
      { label: 'Multi-Tenancy', value: 'Isolated', detail: 'Strict workspace data boundaries' },
      { label: 'Billing Engine', value: 'Stripe', detail: 'Customer portal, tiers & webhooks' },
      { label: 'Access Control', value: 'RBAC', detail: 'Role-based permissions & audit trails' },
    ],
    technologies: ['Next.js 15', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe Billing', 'Docker', 'AWS', 'Tailwind CSS'],
    relatedProjects: ['mn-collections', 'gem-town-administration', 'maza-gems-administration'],
    phases: [
      {
        number: '01',
        title: 'Multi-Tenant Architecture & Data Isolation',
        subtitle: 'Designing foolproof organizational boundaries and schema structure',
        description:
          'We architect your data layer with strict organization/workspace scoping. We choose between schema-level isolation or row-level tenant keys based on your enterprise compliance requirements.',
        deliverables: ['Tenant Isolation Schema Model', 'Data Entity Relationship Diagram', 'API Boundary Documentation', 'Security Threat Model'],
        clientOutcome: 'Zero risk of customer data leakage between tenants, ready for enterprise audits.',
      },
      {
        number: '02',
        title: 'Design System & High-Density Dashboard',
        subtitle: 'Crafting responsive, data-dense interfaces users love working in all day',
        description:
          'We design an intuitive interface that balances information density with visual clarity. Filterable data tables, fast search, modal flows, and responsive mobile controls.',
        deliverables: ['Figma SaaS Component Library', 'Dashboard & Table Layouts', 'Dark/Light Theme System', 'User Workflow Wireframes'],
        clientOutcome: 'A polished, professional web app that looks and feels like Linear, Stripe, or Notion.',
      },
      {
        number: '03',
        title: 'Authentication & Role-Based Permissions (RBAC)',
        subtitle: 'Team invites, role permissions, and enterprise SSO compatibility',
        description:
          'We implement granular permissions allowing organization owners to invite team members with specific roles: Owner, Admin, Editor, and Viewer, complete with audit logs.',
        deliverables: ['Team Invitation Flow', 'RBAC Middleware & Policy Matrix', 'Magic Link & Google/GitHub SSO', 'Session Security & Token Rotation'],
        clientOutcome: 'Frictionless team collaboration with enterprise-grade permission security.',
      },
      {
        number: '04',
        title: 'Core SaaS Logic & Background Queues',
        subtitle: 'Building the workflows, async jobs, and integrations your customers rely on',
        description:
          'We build your product features with typed APIs and asynchronous worker queues (Redis / BullMQ / Inngest) so intensive jobs run smoothly without freezing the user experience.',
        deliverables: ['High-Performance Server Actions & APIs', 'Async Worker Queue Processing', 'Third-Party Webhook Handlers', 'Automated Integration Tests'],
        clientOutcome: 'Instant UI response times even during heavy background data processing.',
      },
      {
        number: '05',
        title: 'Stripe Billing & Subscription Lifecycle',
        subtitle: 'Tiered pricing, recurring payments, usage limits, and customer self-service',
        description:
          'We build an automated monetization engine with Stripe. Tiered plans, annual discounts, per-seat pricing, automated proration on upgrades, and self-serve invoice downloads.',
        deliverables: ['Stripe Checkout & Billing Portal', 'Feature Entitlement Middleware', 'Webhook Idempotency Layer', 'Automated Failed Payment Dunning'],
        clientOutcome: 'Automated recurring subscription revenue with zero manual billing headaches.',
      },
      {
        number: '06',
        title: 'Security Auditing, Rate Limiting & Load Testing',
        subtitle: 'Hardening the platform against DDoS, brute force, and heavy concurrent load',
        description:
          'We test API throughput, configure Redis rate limiting on endpoints, sanitize inputs against SQL injection / XSS, and perform penetration tests to ensure enterprise readiness.',
        deliverables: ['Load Testing Benchmarks', 'Redis API Rate Limiting', 'OWASP Top 10 Security Audit', 'Database Query Optimization'],
        clientOutcome: 'Peace of mind that your platform stays fast and secure during unexpected traffic spikes.',
      },
      {
        number: '07',
        title: 'Zero-Downtime Deployment & Observability',
        subtitle: 'Automated CI/CD, telemetry, and proactive error alert pipelines',
        description:
          'We set up automated GitHub Actions pipelines with zero-downtime database migrations, Sentry error tracking, and custom Datadog/CloudWatch metrics to monitor active tenant health.',
        deliverables: ['Zero-Downtime CI/CD Runbook', 'Sentry Real-Time Error Alerting', 'Performance & Uptime Telemetry', 'Comprehensive API Documentation'],
        clientOutcome: 'A production-grade SaaS operating at 99.9% uptime with full operational visibility.',
      },
    ],
    faq: [
      {
        question: 'How do you ensure data isolation between different client organizations?',
        answer:
          'We implement strict workspace-scoped relational data queries, enforced via database Row-Level Security (RLS) and middleware authorization guards. No tenant can ever read or mutate data belonging to another tenant.',
      },
      {
        question: 'Can you handle complex pricing models like usage-based or per-seat billing?',
        answer:
          'Yes. We have implemented standard flat-rate tiers, seat-based licensing, and metered usage billing with Stripe webhooks and event meters.',
      },
      {
        question: 'Can this architecture scale to tens of thousands of active daily users?',
        answer:
          'Absolutely. We build with stateless Next.js edge runtimes, connection-pooled PostgreSQL (PgBouncer/Neon/Supabase), Redis caching, and async job queues that horizontally scale automatically.',
      },
    ],
  },
};

export const serviceSlugs = Object.keys(servicesData);

export function getServiceBySlug(slug: string): ServiceDetailData | undefined {
  if (servicesData[slug]) return servicesData[slug];

  const aliasMap: Record<string, string> = {
    'mobile-apps': 'mobile-app-development',
    'e-commerce': 'ecommerce-development',
    'ecommerce': 'ecommerce-development',
    'custom-software': 'custom-software-development',
    'ai': 'ai-automation',
    'cloud': 'cloud-solutions',
    'devops': 'cloud-solutions',
    'design': 'ui-ux-design',
    'mvp': 'mvp-development',
    'startup-mvp': 'mvp-development',
    'mvp-development-startups': 'mvp-development',
    'saas': 'saas-development',
    'saas-apps': 'saas-development',
    'saas-application-development': 'saas-development',
  };

  const resolved = aliasMap[slug];
  return resolved ? servicesData[resolved] : undefined;
}
