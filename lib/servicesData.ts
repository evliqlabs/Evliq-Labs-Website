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
  relatedProjects: string[]; // project slugs from projectsData.ts
  phases: ServicePhase[];
  faq: { question: string; answer: string }[];
}

export const servicesData: Record<string, ServiceDetailData> = {
  'web-development': {
    slug: 'web-development',
    title: 'Web Development',
    eyebrow: 'Full-Stack Web Engineering',
    tagline: 'High-performance, SEO-optimized web products engineered to scale effortlessly.',
    description:
      'We engineer custom web applications that combine modern architectural speed with real business conversion. From initial scope crystallization and Figma-to-code fidelity to edge-distributed Next.js 15 deployments, every layer is crafted for security, velocity, and long-term maintainability.',
    metrics: [
      { label: 'Lighthouse Score', value: '98+', detail: 'Industry-leading Core Web Vitals' },
      { label: 'Average TTFB', value: '<80ms', detail: 'Edge-rendered global delivery' },
      { label: 'Uptime SLA', value: '99.99%', detail: 'Resilient multi-cloud failover' },
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Redis', 'Vercel', 'AWS'],
    relatedProjects: ['mazagems', 'kit-culture', 'late90s', 'logicpath'],
    phases: [
      {
        number: '01',
        title: 'Discovery & Requirement Mapping',
        subtitle: 'Turning abstract concepts into an actionable product blueprint',
        description:
          'We dissect your business goals, target user personas, and operational bottlenecks. Rather than starting with assumptions, we produce a concrete product roadmap, database schema draft, and prioritized scope backlog.',
        deliverables: ['Product Requirement Document (PRD)', 'Entity Relationship Diagram (ERD)', 'User Journey Maps', 'Sprint Milestone Roadmap'],
        clientOutcome: 'Zero architectural ambiguity — you know exactly what is being built, why, and when.',
      },
      {
        number: '02',
        title: 'UX Architecture & High-Fidelity UI',
        subtitle: 'From wireframes to production design systems',
        description:
          'We design every interaction state in Figma, from mobile thumb zones to desktop command centers. We build modular component libraries with typed design tokens, ensuring perfect design-to-code parity.',
        deliverables: ['Interactive Figma Prototypes', 'Design System & Component Token Library', 'Accessibility (WCAG AA) Audit', 'Micro-Interaction Specs'],
        clientOutcome: 'An intuitive, premium user experience that converts first-time visitors into paying customers.',
      },
      {
        number: '03',
        title: 'Full-Stack System Architecture',
        subtitle: 'Building the data highway from edge to database',
        description:
          'We architect the application around Next.js 15 App Router, typed server actions, and resilient PostgreSQL databases with Redis caching layers. Every endpoint is protected with input validation (Zod) and rate-limiting.',
        deliverables: ['Edge Rendering Strategy', 'Normalized SQL Database Schema', 'REST & GraphQL API Endpoints', 'Session & Auth Architecture'],
        clientOutcome: 'Instant response times, absolute data integrity, and zero backend bottlenecks under high traffic.',
      },
      {
        number: '04',
        title: 'Agile Engineering & Sprints',
        subtitle: 'Weekly demonstrable product releases',
        description:
          'We write clean, typed TypeScript code with automated unit and integration tests. Every sprint ends with an interactive preview URL so you can test features on real devices before they go to production.',
        deliverables: ['Weekly Preview Branch URLs', 'Typed React 18/19 Components', 'CI/CD Automated Test Pipeline', 'Clean Code Documentation'],
        clientOutcome: 'Continuous momentum and full transparency into code progress every single week.',
      },
      {
        number: '05',
        title: 'Cross-Device & Security QA',
        subtitle: 'Rigorous validation across 20+ viewport matrices',
        description:
          'We test across Apple Safari, Google Chrome, iOS, Android, and tablets. We stress-test peak traffic limits, audit OWASP top 10 security vulnerabilities, and optimize asset payloads down to the kilobyte.',
        deliverables: ['Cross-Browser Compatibility Report', 'Lighthouse 95+ Audit', 'Penetration & Security Checklist', 'Load Testing Verification'],
        clientOutcome: 'A rock-solid web application that never crashes, stutters, or leaks customer data.',
      },
      {
        number: '06',
        title: 'Zero-Downtime Global Launch',
        subtitle: 'Seamless DNS propagation and live telemetry',
        description:
          'We transition your product from isolated staging environments to global edge production with zero downtime. We configure custom domain SSL, DNS records, automated database backups, and Sentry error monitoring.',
        deliverables: ['Zero-Downtime Cutover Plan', 'Cloudflare / CDN Edge Routing', 'Automated Daily Backups', 'Real-Time Error Alerting'],
        clientOutcome: 'A flawless global launch day with zero unexpected outages or broken links.',
      },
      {
        number: '07',
        title: 'Continuous Optimization & Roadmapping',
        subtitle: 'Partnering with your team for long-term growth',
        description:
          'Shipping is just day one. We analyze real user heatmaps, conversion drop-off points, and core metrics to plan future feature sprints, ensuring your web product continuously outpaces competitors.',
        deliverables: ['Monthly Performance Health Reports', 'Feature Sprint Planning', 'Security Patching & Framework Updates', 'Conversion Rate Optimization (CRO)'],
        clientOutcome: 'An evolving digital asset that compounds in value as your business scales.',
      },
    ],
    faq: [
      {
        question: 'Why does Evliq Labs build with Next.js and TypeScript?',
        answer:
          'Next.js 15 provides server-side edge rendering and instant routing, delivering sub-100ms response times and superior SEO rankings. TypeScript eliminates entire classes of runtime bugs before code ever reaches production.',
      },
      {
        question: 'How long does an end-to-end web build typically take?',
        answer:
          'A high-performance business web application or SaaS MVP typically takes 4 to 8 weeks from initial discovery sprint to live production launch, delivered in structured weekly milestone releases.',
      },
      {
        question: 'Do you provide maintenance and updates after launch?',
        answer:
          'Yes. Every project includes a 30-day hypercare support period, followed by optional dedicated retainer plans covering continuous feature development, security patches, and performance optimizations.',
      },
    ],
  },

  'mobile-app-development': {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    eyebrow: 'iOS & Android Engineering',
    tagline: 'Native performance, fluid gesture UX, and cross-platform velocity.',
    description:
      'We craft iOS and Android mobile applications that live in your customers’ pockets. Utilizing React Native and Flutter, we combine native 60 FPS spring physics with offline-first local data syncing, hardware biometric authentication, and frictionless App Store distribution.',
    metrics: [
      { label: 'Frame Rate', value: '60 FPS', detail: 'Native thread spring physics' },
      { label: 'Code Sharing', value: '92%', detail: 'Single codebase for iOS & Android' },
      { label: 'Store Approval', value: '100%', detail: 'First-time Apple & Google compliance' },
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'TypeScript', 'Firebase', 'SQLite', 'Fastlane'],
    relatedProjects: ['gemtown', 'm-classic-shoes', 'mazagems'],
    phases: [
      {
        number: '01',
        title: 'Mobile User Ergonomics & Flows',
        subtitle: 'Thumb-zone optimization and gesture planning',
        description:
          'Mobile interfaces require intimate tactile design. We map user journeys specifically around one-handed reach zones, eliminating deep menus in favor of intuitive bottom-sheet dialogs and native swipe gestures.',
        deliverables: ['Mobile User Flow Diagrams', 'Thumb-Zone Ergonomics Map', 'Navigation Hierarchy Spec', 'Low-Fidelity Screen Mockups'],
        clientOutcome: 'Your users effortlessly navigate the application without friction or cognitive overload.',
      },
      {
        number: '02',
        title: 'Fluid Interactive Prototyping',
        subtitle: 'Validating animations and micro-interactions',
        description:
          'We prototype mobile animations in Figma and test them on physical devices via Figma Mirror. We calibrate spring physics, haptic feedback triggers, and transition states so the app feels tactile and responsive.',
        deliverables: ['Physical Device Interactive Prototypes', 'Haptic Feedback Matrix', 'Dark Mode & Light Mode Schemes', 'iOS & Android Native Asset Packs'],
        clientOutcome: 'Clients and test users feel the exact product experience before a single line of code is written.',
      },
      {
        number: '03',
        title: 'Offline-First Core Architecture',
        subtitle: 'Uninterrupted functionality anywhere, anytime',
        description:
          'We engineer local database persistence using WatermelonDB or SQLite. Users can view inventory, record transactions, and browse catalogs even in airplane mode or spotty cellular coverage, with background sync upon reconnect.',
        deliverables: ['Local SQLite Database Architecture', 'Background Sync Conflict Resolution Engine', 'Secure Keychain/Keystore Biometrics', 'Push Notification Payload Specs'],
        clientOutcome: 'Zero loading spinners or frozen screens when users have poor network connectivity.',
      },
      {
        number: '04',
        title: 'Native Hardware Integrations',
        subtitle: 'Leveraging camera, FaceID, GPS, and push pipelines',
        description:
          'We connect your app directly to the device’s hardware APIs: instant FaceID/Fingerprint biometric sign-in, barcode/QR camera scanning, background GPS tracking, and rich interactive push notifications via APNs and FCM.',
        deliverables: ['Biometric Auth Implementation', 'Camera Scanner Module', 'Interactive Push Notification Hooks', 'Deep-Link Universal Routing'],
        clientOutcome: 'An app that feels like an indispensable native tool rather than a slow web wrapper.',
      },
      {
        number: '05',
        title: 'Multi-Device Lab Testing',
        subtitle: 'Validating notches, dynamic islands, and OS versions',
        description:
          'We test across an extensive physical matrix: iPhone 13 through 16 Pro Max (Dynamic Island), iPads, Samsung Galaxy, and Google Pixel devices. We ensure perfect rendering across varied aspect ratios and OS versions.',
        deliverables: ['Device Matrix Compatibility Matrix', 'Battery Drain & Memory Profiling', 'Crashlytics Integration', 'TestFlight & Internal Testing Builds'],
        clientOutcome: 'Flawless visual presentation and zero crashes across all popular phone models.',
      },
      {
        number: '06',
        title: 'App Store & Google Play Submission',
        subtitle: 'Navigating guidelines for fast 100% approval',
        description:
          'We handle the entire submission process: generating cryptographic release certificates, preparing App Store Privacy Nutrition Labels, capturing marketing screenshots, and complying with Apple Human Interface Guidelines.',
        deliverables: ['Apple Developer & Google Play Console Setup', 'App Store Screenshot & Metadata Package', 'Privacy Policy & Data Disclosure Audits', 'Live Store Production Links'],
        clientOutcome: 'Your app is live and discoverable on global App Stores without rejection delays.',
      },
      {
        number: '07',
        title: 'Over-The-Air (OTA) Updates & Analytics',
        subtitle: 'Shipping hotfixes in minutes without store review',
        description:
          'We configure Over-The-Air update pipelines (Expo EAS / CodePush). Critical UI updates and bug fixes can be delivered instantly to active user devices without waiting 48 hours for App Store review approval.',
        deliverables: ['OTA Hotfix Deployment Pipeline', 'In-App Telemetry & Analytics Dashboard', 'Crash Alerting & Sentry Monitoring', 'Quarterly OS Version Updates'],
        clientOutcome: 'Agile release velocity that keeps your app ahead of user expectations.',
      },
    ],
    faq: [
      {
        question: 'Should I build a native app or cross-platform (React Native / Flutter)?',
        answer:
          'For 95% of digital businesses, React Native or Flutter is the optimal choice. It provides 60 FPS native performance and direct access to device hardware while saving 40-50% in development costs through unified code sharing.',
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
    tagline: 'Frictionless checkouts, multi-currency engines, and real-time inventory orchestration.',
    description:
      'We engineer high-converting commerce platforms that turn visitors into repeat buyers. From instant sub-second edge catalogs and one-click Apple Pay checkouts to automated multi-branch warehouse inventory synchronization, we build systems that maximize transaction revenue.',
    metrics: [
      { label: 'Checkout Latency', value: '<500ms', detail: '3x faster than standard stores' },
      { label: 'Cart Abandonment', value: '-35%', detail: 'Frictionless checkout optimization' },
      { label: 'Inventory Sync', value: 'Real-Time', detail: 'Zero overselling across branches' },
    ],
    technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Redis', 'Tailwind CSS', 'Shopify Storefront API', 'WhatsApp Business API'],
    relatedProjects: ['kit-culture', 'late90s', 'm-classic-shoes'],
    phases: [
      {
        number: '01',
        title: 'Catalogue Structure & Merchandising',
        subtitle: 'Optimizing product taxonomies for instant discovery',
        description:
          'We organize your product catalog into a high-performance relational schema. We implement multi-attribute variant indexing (size, color, material) with instant fuzzy search so shoppers find products in milliseconds.',
        deliverables: ['Product Hierarchy & Taxonomy Blueprint', 'Variant Matrix Database Schema', 'Faceted Filter Architecture', 'Edge-Cached Catalog Engine'],
        clientOutcome: 'Customers find and filter products effortlessly, dramatically improving browsing depth.',
      },
      {
        number: '02',
        title: 'High-Conversion Storefront UI',
        subtitle: 'Mobile-first product pages built to convert',
        description:
          'We craft product display pages (PDP) with high-density visual storytelling: high-res media galleries, instant variant swatches, sticky mobile "Add to Cart" triggers, and real-time stock availability badges.',
        deliverables: ['High-Conversion PDP & Collection Mockups', 'Optimistic Cart Drawer Experience', 'Cross-Sell & Upsell Modules', 'Social Proof & Review Framework'],
        clientOutcome: 'Higher average order value (AOV) and immediate visual trust with prospective buyers.',
      },
      {
        number: '03',
        title: 'Frictionless 1-Click Checkout',
        subtitle: 'Eliminating every millisecond of payment friction',
        description:
          'We integrate modern checkout rails with Stripe and local payment gateways. We enable native 1-click Apple Pay, Google Pay, dynamic address auto-completion, and multi-currency localized conversion.',
        deliverables: ['Stripe Elements & 1-Click Apple/Google Pay', 'Dynamic Address Autocomplete', 'Automated Currency & Tax Calculation', 'Localized Payment Gateway Integrations'],
        clientOutcome: 'Up to 35% reduction in checkout drop-off and faster completed transactions.',
      },
      {
        number: '04',
        title: 'Real-Time Multi-Branch Inventory Sync',
        subtitle: 'An unbreachable ledger preventing overselling',
        description:
          'We implement atomic transactional database locks on checkout. When a customer orders the last size 10 shoe online or in-store, inventory updates across all physical locations and digital storefronts simultaneously.',
        deliverables: ['Atomic Inventory Reservation Logic', 'Multi-Warehouse Allocation Rules', 'Automated Low-Stock Alert Engine', 'Barcode Scanner Receiving Workflow'],
        clientOutcome: 'Zero angry customers from oversold items or inventory record mismatches.',
      },
      {
        number: '05',
        title: 'Order Dispatch & WhatsApp Automation',
        subtitle: 'Engaging customers at every delivery milestone',
        description:
          'We automate the post-purchase journey: warehouse packing slips generate automatically, courier tracking links are assigned, and customers receive real-time order confirmation and tracking alerts via WhatsApp and email.',
        deliverables: ['Automated PDF Invoices & Shipping Labels', 'Courier API Tracking Integrations', 'WhatsApp Business Order Notifications', 'Returns & Exchanges Portal'],
        clientOutcome: 'Minimal customer support inquiries regarding order status and heightened brand loyalty.',
      },
      {
        number: '06',
        title: 'Marketing Automation & Abandoned Cart Recovery',
        subtitle: 'Recapturing lost revenue on autopilot',
        description:
          'We configure event-driven recovery funnels. When a shopper enters contact info but leaves before payment, personalized WhatsApp and email reminders trigger with 1-click checkout recovery links.',
        deliverables: ['Abandoned Cart Recovery Funnels', 'Customer Lifetime Value (LTV) Segmentation', 'Discount & Promo Code Engine', 'Analytics Conversion Funnel Tracking'],
        clientOutcome: 'Recapture 15% to 25% of lost checkouts automatically without ad spend.',
      },
      {
        number: '07',
        title: 'Operational Admin Command Center',
        subtitle: 'Complete financial and logistical clarity',
        description:
          'A centralized, fast admin dashboard providing real-time sales heatmaps, profit margins after discounts and shipping costs, top-performing SKUs, and inventory replenishment forecasting.',
        deliverables: ['Executive Sales & Profit Dashboard', 'SKU Performance Reports', 'Customer CRM & Purchase History', 'Daily Settlement Reconciliation'],
        clientOutcome: 'Business owners make data-driven buying and marketing decisions with total clarity.',
      },
    ],
    faq: [
      {
        question: 'Can you integrate local Sri Lankan and international payment gateways?',
        answer:
          'Yes. We build unified checkout systems supporting international credit cards via Stripe as well as local payment rails (PayHere, WebXpay, Genie, FriMi, Bank Transfer verification) with automatic fraud checks.',
      },
      {
        question: 'How do you prevent overselling between physical retail stores and the online store?',
        answer:
          'We use real-time database transactions with optimistic concurrency locks. When an item is paid for either at the physical POS or online, stock is decremented immediately across all channels in milliseconds.',
      },
    ],
  },

  'custom-software-development': {
    slug: 'custom-software-development',
    title: 'Custom Software & ERP',
    eyebrow: 'Enterprise Business Transformation',
    tagline: 'Turn scattered spreadsheets, WhatsApp chats, and paper into unified operational platforms.',
    description:
      'We replace operational chaos with custom software tailored to how your business actually functions. From multi-branch retail inventory management to diamond/gem export portals and executive profit analytics, we build single-source-of-truth platforms that save teams hundreds of hours.',
    metrics: [
      { label: 'Time Saved', value: '15+ hrs/wk', detail: 'Per team member on manual entries' },
      { label: 'Data Accuracy', value: '99.9%', detail: 'Eliminating duplicate spreadsheet entries' },
      { label: 'Audit Trail', value: '100%', detail: 'Every action logged with user timestamp' },
    ],
    technologies: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Docker', 'Redis'],
    relatedProjects: ['mazagems', 'gemtown', 'm-classic-shoes', 'logicpath'],
    phases: [
      {
        number: '01',
        title: 'Operational Workflow Dissection',
        subtitle: 'Shadowing your team to uncover real bottlenecks',
        description:
          'We map every spreadsheet, WhatsApp approval chain, and handwritten note currently running your business. We identify human errors, delayed billing cycles, and uncoordinated inventory handoffs.',
        deliverables: ['Current State vs Future State Workflow Map', 'Data Migration Strategy', 'Role & Permission Hierarchy Matrix', 'Operational Bottleneck Audit'],
        clientOutcome: 'A crystallized strategy that addresses your company’s exact operational friction points.',
      },
      {
        number: '02',
        title: 'Role-Based Architecture & Security',
        subtitle: 'Information security tailored to your organizational hierarchy',
        description:
          'We design granular Role-Based Access Control (RBAC). Directors view total profits and bank reconciliations; branch managers see team quotas; stock handlers only access packing queues, ensuring complete financial privacy.',
        deliverables: ['RBAC Security Architecture', 'Multi-Tenant Database Structure', 'End-to-End Audit Logging Specs', 'Encrypted Credentials Framework'],
        clientOutcome: 'Complete data confidentiality — staff only see and edit what is essential to their role.',
      },
      {
        number: '03',
        title: 'High-Density Operational UI',
        subtitle: 'Built for speed, keyboard shortcuts, and zero lag',
        description:
          'Internal tools need speed, not fluff. We design dense, clear data tables with instant inline search, bulk row actions, keyboard shortcuts, and responsive layouts that work equally well on a desktop monitor or tablet.',
        deliverables: ['High-Information Density Wireframes', 'Interactive Data Table Prototypes', 'Custom Status Badges & Action Drawers', 'Mobile Companion Screen Mockups'],
        clientOutcome: 'Staff complete repetitive tasks in seconds without getting bogged down by clunky navigation.',
      },
      {
        number: '04',
        title: 'Automated Event Pipelines',
        subtitle: 'Triggering actions across departments automatically',
        description:
          'We build event-driven software triggers. When a bulk order is approved: stock is reserved, a formal PDF invoice is generated, the courier is notified, and an entry is logged in accounting without manual intervention.',
        deliverables: ['Event-Driven Webhook Engine', 'Automated PDF Invoice & Receipt Generator', 'Email & SMS Alert Dispatches', 'API Connectors to Accounting Software'],
        clientOutcome: 'Zero dropped balls between sales, warehousing, and finance departments.',
      },
      {
        number: '05',
        title: 'Legacy Data Migration & Verification',
        subtitle: 'Safely moving years of historical data into the new platform',
        description:
          'We write custom migration scripts to sanitize, deduplicate, and import your existing customer lists, inventory balances, and sales history from Excel, CSV, or older databases with zero data loss.',
        deliverables: ['Data Sanitization & Deduplication Scripts', 'Historical Ledger Balance Validation', 'Staging Environment Dry-Run Audit', 'Rollback Safety Net'],
        clientOutcome: 'A seamless transition with all historical customer and order history fully intact.',
      },
      {
        number: '06',
        title: 'Staff Onboarding & Supervised Rollout',
        subtitle: 'Ensuring 100% team adoption from day one',
        description:
          'We conduct interactive training sessions for your management and front-line staff. We run parallel operations during the first week to ensure everyone is confident and comfortable with the new platform.',
        deliverables: ['Interactive Video Training Library', 'Step-by-Step Staff Quick Guides', 'Dedicated Onboarding Slack/WhatsApp Channel', 'First-Week Supervised Go-Live'],
        clientOutcome: 'High staff confidence and immediate enthusiastic adoption across all branches.',
      },
      {
        number: '07',
        title: 'Executive Analytics & Scaling',
        subtitle: 'Real-time visibility into business health',
        description:
          'We build executive dashboards that aggregate live metrics: gross margins, top salesperson performance, slow-moving stock alerts, and cash-flow projections updated in real time.',
        deliverables: ['Executive Live KPI Dashboard', 'Automated Weekly Email Summaries', 'Custom CSV & PDF Financial Exports', 'Ongoing Scaling Roadmap'],
        clientOutcome: 'Leaders lead with precision data rather than end-of-month guesswork.',
      },
    ],
    faq: [
      {
        question: 'Can you migrate our messy Excel spreadsheets into the new system?',
        answer:
          'Yes. We routinely clean, normalize, and migrate thousands of historical records from Excel, Google Sheets, or legacy software with 100% data reconciliation.',
      },
      {
        question: 'Is custom software more expensive than monthly SaaS subscriptions?',
        answer:
          'While custom software has an upfront build investment, you eliminate recurring per-user monthly SaaS fees, retain full proprietary intellectual property (IP), and get software built 100% around your exact competitive workflows.',
      },
    ],
  },

  'ai-automation': {
    slug: 'ai-automation',
    title: 'AI & Automation',
    eyebrow: 'Applied Machine Intelligence',
    tagline: 'Practical AI pipelines that automate repetitive cognitive tasks and eliminate busywork.',
    description:
      'We build domain-specific AI workflows grounded in verified business data. We avoid speculative hype and hallucinations by engineering secure Retrieval-Augmented Generation (RAG) pipelines, intelligent document parsing, and automated decision engines backed by human-in-the-loop safeguards.',
    metrics: [
      { label: 'Accuracy Rate', value: '99.4%', detail: 'Strict RAG citation validation' },
      { label: 'Response Time', value: '<1.2s', detail: 'Streaming token generation' },
      { label: 'Manual Work Cut', value: '70%+', detail: 'In routine inquiry & document processing' },
    ],
    technologies: ['OpenAI', 'Python', 'FastAPI', 'LangChain', 'PostgreSQL', 'pgvector', 'TypeScript', 'Next.js'],
    relatedProjects: ['mazagems', 'gemtown', 'logicpath'],
    phases: [
      {
        number: '01',
        title: 'Knowledge Ingestion & Data Sanitation',
        subtitle: 'Formatting your proprietary business documents into verified vectors',
        description:
          'We collect and clean your product catalogs, warranty policies, technical guides, and internal FAQs. We chunk and embed this data into high-dimensional vector databases, ensuring the AI only answers with verified company facts.',
        deliverables: ['Knowledge Base Audit & Cleaning Pipeline', 'Vector Database Setup (pgvector / Pinecone)', 'Chunking & Embedding Strategy', 'Document Refresh Cron Jobs'],
        clientOutcome: 'An AI engine that possesses institutional knowledge without ever inventing false information.',
      },
      {
        number: '02',
        title: 'RAG Architecture & Strict Guardrails',
        subtitle: 'Grounding every output in factual document citations',
        description:
          'We engineer semantic retrieval engines that locate exact source paragraphs before passing them to the language model. We implement strict guardrails that gracefully decline off-topic queries or proprietary data leaks.',
        deliverables: ['Semantic Similarity Retrieval Engine', 'Citation & Source Attribution Hooks', 'Jailbreak & Prompt Injection Defense', 'Hallucination Mitigation Layer'],
        clientOutcome: 'Answers that customers and executives can trust 100%, complete with verifiable source links.',
      },
      {
        number: '03',
        title: 'Human-in-the-Loop Safeguards',
        subtitle: 'Empowering staff to oversee high-stakes actions',
        description:
          'Not everything should be fully automated. For actions exceeding threshold risk (e.g. issuing a refund over $200, confirming wholesale gem certification), the AI drafts the action and requests 1-click admin approval.',
        deliverables: ['Admin Approval Queue Interface', 'Threshold Trigger Logic', 'Drafted Email & WhatsApp Responses', 'Audit Trail of Approved Actions'],
        clientOutcome: 'The speed of automation with the safety and discernment of human executive oversight.',
      },
      {
        number: '04',
        title: 'Intelligent Document & Invoice OCR',
        subtitle: 'Extracting clean structured data from messy photos and PDFs',
        description:
          'We build vision-AI pipelines that ingest photos of vendor receipts, handwritten slips, and customs export manifests, instantly converting them into structured database rows ready for accounting reconciliation.',
        deliverables: ['Multi-Format OCR Parser (PDF, JPG, PNG)', 'Structured JSON Extraction Schemas', 'Confidence Scoring Engine', 'ERP Automatic Line-Item Reconciliation'],
        clientOutcome: 'Eliminate thousands of hours of manual typing and data-entry errors.',
      },
      {
        number: '05',
        title: 'Multi-Channel Conversational Concierge',
        subtitle: 'Engaging leads 24/7 across WhatsApp, Web, and Email',
        description:
          'We deploy intelligent support agents capable of conversational sales qualification, appointment booking, and order tracking across your website, WhatsApp Business, and Instagram DMs in natural multilingual text.',
        deliverables: ['Omnichannel Web Widget & WhatsApp Webhook', 'Lead Qualification & CRM Tagging', 'Multilingual Support (English, Arabic, Sinhala)', 'Seamless Hand-off to Human Agents'],
        clientOutcome: 'Never miss an international sales inquiry, regardless of time zone or weekend hours.',
      },
      {
        number: '06',
        title: 'Security, Privacy & Zero-Training Guarantees',
        subtitle: 'Enterprise-grade confidentiality and zero data leakage',
        description:
          'We guarantee that your proprietary customer data, pricing formulas, and internal documents are never utilized to train public foundation models. All data is encrypted in transit and at rest with strict SOC2/GDPR compliance.',
        deliverables: ['Zero-Data-Retention API Agreements', 'AES-256 Vector Encryption', 'Role-Restricted Knowledge Access', 'Comprehensive Compliance Documentation'],
        clientOutcome: 'Total peace of mind that your business secrets remain strictly confidential.',
      },
      {
        number: '07',
        title: 'Telemetry, Fine-Tuning & Model Evolution',
        subtitle: 'Continuously refining prompt accuracy based on real conversations',
        description:
          'We monitor real user sentiment, question clustering, and deflection rates. We continuously refine system prompts, update embeddings, and evaluate newer models to maximize business efficiency.',
        deliverables: ['Conversational Analytics & Deflection Dashboard', 'Weekly Unanswered Query Reports', 'Model Benchmark & Cost Optimization Audits', 'Continuous Prompt Versioning'],
        clientOutcome: 'An AI engine that gets sharper, faster, and more cost-effective each month.',
      },
    ],
    faq: [
      {
        question: 'Will the AI make up information or hallucinate prices?',
        answer:
          'No. We build strict Retrieval-Augmented Generation (RAG) pipelines that instruct the model to answer exclusively from verified company documents. If an answer is not in the verified data, the system gracefully routes the customer to human support.',
      },
      {
        question: 'Will our proprietary business data be used to train OpenAI or public models?',
        answer:
          'Never. We use enterprise zero-data-retention API endpoints where inputs and outputs are explicitly excluded from model training, keeping your trade secrets and customer data 100% private.',
      },
    ],
  },

  'ui-ux-design': {
    slug: 'ui-ux-design',
    title: 'UI/UX Design Systems',
    eyebrow: 'Product Design & Ergonomics',
    tagline: 'Research-driven design systems, tactile interfaces, and conversion-focused ergonomics.',
    description:
      'We design digital products that balance aesthetic polish with quantifiable usability. We build comprehensive Figma design systems with modular component libraries and typed design tokens that translate 1:1 into production code.',
    metrics: [
      { label: 'Usability Score', value: '96/100', detail: 'System Usability Scale (SUS)' },
      { label: 'Dev Handoff Speed', value: '2.5x', detail: 'Figma tokens mapped directly to code' },
      { label: 'Accessibility', value: 'WCAG AA', detail: 'Inclusive color and contrast ratios' },
    ],
    technologies: ['Figma', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Radix UI'],
    relatedProjects: ['kit-culture', 'late90s', 'mazagems', 'gemtown'],
    phases: [
      {
        number: '01',
        title: 'User Research & Competitive Auditing',
        subtitle: 'Uncovering the motivations and friction points of your real audience',
        description:
          'We interview real users and analyze competitor UX patterns. We define user personas, task completion paths, and conversion choke points to ground design decisions in evidence rather than personal taste.',
        deliverables: ['User Persona Dossiers', 'Competitive UX Teardown', 'Task-Flow Wireframe Maps', 'Feature Prioritization Matrix'],
        clientOutcome: 'Designs built to solve real customer pain points and maximize conversion rates.',
      },
      {
        number: '02',
        title: 'Information Architecture & Wireframes',
        subtitle: 'Establishing clear content hierarchy before visual styling',
        description:
          'We map out navigation taxonomies and build grayscale low-fidelity wireframes. This allows stakeholders to test layout logic, content density, and user flow without getting distracted by colors or styling.',
        deliverables: ['Sitemap & Information Architecture Spec', 'Clickable Low-Fidelity Wireframes', 'Content Hierarchy Blueprints', 'User Testing Validation Notes'],
        clientOutcome: 'Intuitive navigation that visitors understand in under 3 seconds.',
      },
      {
        number: '03',
        title: 'Figma Design System & Tokenization',
        subtitle: 'Scalable component libraries built for long-term consistency',
        description:
          'We construct an enterprise Figma design system with typed design tokens for colors, typography, spacing, shadows, and radii. Every button, input field, modal, and badge is built with modular auto-layout variants.',
        deliverables: ['Comprehensive Figma Component Library', 'Design Tokens (Color, Type, Space, Radius)', 'Dark & Light Mode Variants', 'Interactive Component States (Default, Hover, Active, Disabled)'],
        clientOutcome: 'Cohesive brand identity and dramatic cost savings when designing future features.',
      },
      {
        number: '04',
        title: 'Tactile Micro-Interactions & Motion',
        subtitle: 'Subtle physics that make digital products feel alive',
        description:
          'We design meaningful micro-interactions: spring physics on button clicks, smooth skeleton loading placeholders, and contextual feedback that guides the user’s eye to primary actions.',
        deliverables: ['Interactive Motion Prototypes', 'Loading & Skeleton State Specs', 'Empty State & Error Illustrations', 'Haptic & Gesture Guidelines'],
        clientOutcome: 'A premium, modern feel that delights users and builds lasting product affinity.',
      },
      {
        number: '05',
        title: 'Accessibility & Usability Validation',
        subtitle: 'Ensuring your product is inclusive and compliant',
        description:
          'We test color contrast ratios against WCAG 2.1 AA/AAA standards, verify screen reader navigation flow, and validate touch target sizes (minimum 44x44px) across varied lighting conditions and screen qualities.',
        deliverables: ['WCAG Accessibility Audit Report', 'Color Contrast Compliance Matrix', 'Touch Target Ergonomic Analysis', 'Usability Test Session Recordings'],
        clientOutcome: 'Broadest possible audience reach and compliance with modern accessibility regulations.',
      },
      {
        number: '06',
        title: 'Pixel-Perfect Developer Handoff',
        subtitle: 'Zero discrepancy between Figma and production code',
        description:
          'Because our designers also understand frontend engineering, our Figma handoffs include exact CSS values, responsive breakpoint behaviors, and SVG asset exports that developers can implement without guesswork.',
        deliverables: ['Design Spec Documentation', 'Exported Vector Asset Bundles', 'Tailwind Config Token Sync', 'Developer Walkthrough & Q&A Session'],
        clientOutcome: 'The live product looks and behaves exactly like the approved Figma designs.',
      },
      {
        number: '07',
        title: 'Post-Launch UX Telemetry & Iteration',
        subtitle: 'Optimizing conversions through real behavioral analytics',
        description:
          'After launch, we analyze real user session recordings, scroll heatmaps, and funnel drop-offs. We iterate on button placements, copy hierarchy, and form layouts to steadily elevate conversion rates.',
        deliverables: ['Heatmap & Session Recording Analysis', 'A/B Testing Hypothesis Backlog', 'UX Refinement Sprint Recommendations', 'Conversion Rate Optimization Scorecard'],
        clientOutcome: 'A continuously improving product that extracts maximum revenue from every visitor.',
      },
    ],
    faq: [
      {
        question: 'Do you deliver complete Figma source files?',
        answer:
          'Yes. You receive full ownership of the structured Figma files, including components, auto-layouts, tokens, and responsive screens.',
      },
      {
        question: 'Can you work with our existing engineering team?',
        answer:
          'Absolutely. We regularly collaborate with in-house engineering teams, providing clean design tokens, Tailwind configs, and component specs for seamless integration.',
      },
    ],
  },

  'cloud-solutions': {
    slug: 'cloud-solutions',
    title: 'Cloud & DevOps Solutions',
    eyebrow: 'Resilient Infrastructure Engineering',
    tagline: 'High-availability multi-cloud architecture, CI/CD pipelines, and zero-downtime scaling.',
    description:
      'We architect, automate, and secure modern cloud infrastructure on AWS, Google Cloud, and Azure. From containerized microservices with Docker and Kubernetes to automated GitHub Actions deployment pipelines and proactive monitoring, we ensure your product never goes down.',
    metrics: [
      { label: 'Uptime', value: '99.99%', detail: 'Automated multi-region failover' },
      { label: 'Deployment Time', value: '<4 mins', detail: 'From git push to global edge' },
      { label: 'Cloud Cost Cut', value: '25–40%', detail: 'Through resource right-sizing' },
    ],
    technologies: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Cloudflare', 'GitHub Actions', 'Linux'],
    relatedProjects: ['mazagems', 'gemtown', 'kit-culture'],
    phases: [
      {
        number: '01',
        title: 'Infrastructure & Security Audit',
        subtitle: 'Uncovering vulnerabilities, bottlenecks, and wasted cloud spend',
        description:
          'We analyze your current cloud architecture, IAM access controls, database configurations, and monthly cloud bills. We identify security exposure risks and oversized server resources costing you unnecessary money.',
        deliverables: ['Cloud Security & Compliance Audit', 'Cost Optimization Recommendations', 'Architecture Bottleneck Report', 'Disaster Recovery Gap Analysis'],
        clientOutcome: 'Immediate clarity on security posture and 25-40% savings on cloud infrastructure spend.',
      },
      {
        number: '02',
        title: 'Infrastructure as Code (IaC)',
        subtitle: 'Automated, reproducible environments via Terraform',
        description:
          'We codify your entire cloud topology using Terraform. Staging, testing, and production environments can be provisioned or recovered in minutes with complete consistency and zero manual configuration drift.',
        deliverables: ['Terraform Infrastructure Modules', 'Isolated Staging & Production VPCs', 'Automated DNS & SSL Certificate Management', 'Version-Controlled Cloud Configurations'],
        clientOutcome: 'Zero manual server setup errors and instant environment replication.',
      },
      {
        number: '03',
        title: 'Containerization & Microservices',
        subtitle: 'Docker and Kubernetes setups engineered for effortless scale',
        description:
          'We containerize your backend applications into lightweight Docker images. We configure auto-scaling rules so your services automatically expand during traffic spikes and scale down during off-peak hours.',
        deliverables: ['Multi-Stage Dockerfiles (Minimal Image Size)', 'Kubernetes Deployment & Service Manifests', 'Auto-Scaling (HPA) Metric Policies', 'Load Balancer Health Check Rules'],
        clientOutcome: 'Your application handles unexpected traffic surges with zero performance degradation.',
      },
      {
        number: '04',
        title: 'Automated CI/CD Delivery Pipelines',
        subtitle: 'Shipping code safely multiple times a day',
        description:
          'We build automated GitHub Actions pipelines that run tests, linting, and security audits on every commit. Code is automatically built, containerized, and deployed to staging or production with zero manual FTP or SSH steps.',
        deliverables: ['Automated GitHub Actions Workflows', 'Zero-Downtime Rolling Deployment Strategy', 'Automated Test & Security Scans', 'Instant Rollback Trigger Mechanism'],
        clientOutcome: 'Engineers ship new features in minutes with total confidence and zero deployment anxiety.',
      },
      {
        number: '05',
        title: 'Database Reliability & Disaster Recovery',
        subtitle: 'Automated backups, replication, and instant point-in-time recovery',
        description:
          'We configure multi-AZ database clustering with read replicas and automated hourly backups. In the event of an outage or data corruption, systems can be restored to any exact minute with zero data loss.',
        deliverables: ['Multi-AZ Database Replication Setup', 'Automated Point-in-Time Backups (PITR)', 'Encrypted Offsite Backup Storage', 'Tested Disaster Recovery Runbook'],
        clientOutcome: 'Your critical business data is impervious to hardware failures or human errors.',
      },
      {
        number: '06',
        title: 'Global Edge & CDN Optimization',
        subtitle: 'Serving static assets and APIs within 20ms of any global user',
        description:
          'We implement Cloudflare Enterprise and AWS CloudFront edge caching, DDoS protection, Web Application Firewalls (WAF), and HTTP/3 protocol acceleration, ensuring blazing speed worldwide.',
        deliverables: ['Global Edge Caching Policies', 'Web Application Firewall (WAF) Rule Setup', 'DDoS Mitigation Shield', 'TLS 1.3 & HSTS Security Hardening'],
        clientOutcome: 'Global visitors experience local speed and your origin servers are shielded from malicious attacks.',
      },
      {
        number: '07',
        title: '24/7 Observability & Telemetry',
        subtitle: 'Detecting and resolving issues before your customers notice',
        description:
          'We configure comprehensive telemetry with Datadog, Prometheus, Grafana, and Sentry. We establish intelligent Slack/PagerDuty alerts so engineers are notified of anomalies before they impact users.',
        deliverables: ['Real-Time Infrastructure Dashboards', 'Synthetic Uptime & API Health Monitors', 'Intelligent PagerDuty / Slack Alert Routing', 'Monthly Reliability & SLA Reporting'],
        clientOutcome: 'Complete visibility into system health and proactive incident resolution.',
      },
    ],
    faq: [
      {
        question: 'Which cloud provider do you recommend (AWS, GCP, or Azure)?',
        answer:
          'We evaluate your existing stack, compliance requirements, and budget. AWS is ideal for complex enterprise microservices, Google Cloud excels in AI/data pipelines, and Azure is optimal for enterprise Microsoft integrations. We also leverage Vercel and Railway for nimble product teams.',
      },
      {
        question: 'Can you help us cut down our existing monthly AWS/cloud bills?',
        answer:
          'Yes. Our cloud audits typically yield 25% to 40% immediate savings through right-sizing compute instances, eliminating idle load balancers, optimizing database tiers, and implementing smart caching.',
      },
    ],
  },
};

export const serviceSlugs = Object.keys(servicesData);

export function getServiceBySlug(slug: string): ServiceDetailData | undefined {
  // Direct match
  if (servicesData[slug]) return servicesData[slug];

  // Aliases
  const aliasMap: Record<string, string> = {
    'mobile-apps': 'mobile-app-development',
    'e-commerce': 'ecommerce-development',
    'ecommerce': 'ecommerce-development',
    'custom-software': 'custom-software-development',
    'ai': 'ai-automation',
    'cloud': 'cloud-solutions',
    'devops': 'cloud-solutions',
    'design': 'ui-ux-design',
  };

  const resolved = aliasMap[slug];
  return resolved ? servicesData[resolved] : undefined;
}
