export interface TechnologyLogoItem {
  name: string;
  src: string;
  category: "cloud" | "frontend" | "backend" | "ai" | "database" | "tool";
}

export const allTechnologies: TechnologyLogoItem[] = [
  // Core Languages & Runtimes
  {
    name: "JavaScript",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    category: "frontend",
  },
  {
    name: "TypeScript",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    category: "frontend",
  },
  {
    name: "Java",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    category: "backend",
  },
  {
    name: "Python",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    category: "backend",
  },
  {
    name: "Go",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
    category: "backend",
  },
  {
    name: "Rust",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg",
    category: "backend",
  },
  {
    name: "C++",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    category: "backend",
  },
  {
    name: "C#",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
    category: "backend",
  },
  {
    name: "PHP",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    category: "backend",
  },

  // Frontend & Mobile Frameworks
  {
    name: "React",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    category: "frontend",
  },
  {
    name: "Next.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    category: "frontend",
  },
  {
    name: "Vue.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
    category: "frontend",
  },
  {
    name: "Angular",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
    category: "frontend",
  },
  {
    name: "React Native",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    category: "frontend",
  },
  {
    name: "Flutter",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    category: "frontend",
  },
  {
    name: "Swift",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
    category: "frontend",
  },
  {
    name: "Kotlin",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
    category: "frontend",
  },
  {
    name: "Tailwind CSS",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    category: "frontend",
  },

  // Backend Frameworks & Servers
  {
    name: "Node.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    category: "backend",
  },
  {
    name: "Express.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    category: "backend",
  },
  {
    name: "NestJS",
    src: "https://cdn.simpleicons.org/nestjs",
    category: "backend",
  },
  {
    name: "Spring Boot",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
    category: "backend",
  },
  {
    name: "FastAPI",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    category: "backend",
  },
  {
    name: "Laravel",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
    category: "backend",
  },
  {
    name: ".NET",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg",
    category: "backend",
  },
  {
    name: "GraphQL",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg",
    category: "backend",
  },
  {
    name: "Bun",
    src: "https://cdn.simpleicons.org/bun",
    category: "backend",
  },
  {
    name: "Apache Kafka",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg",
    category: "backend",
  },

  // AI & Machine Learning
  {
    name: "OpenAI",
    src: "https://cdn.21st.dev/assets/mirror/2b/2bcdd4124223e3bf8e66bc08ce0ac32a6cc42ffe3584bbecfd377847176a188d.svg",
    category: "ai",
  },
  {
    name: "PyTorch",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
    category: "ai",
  },
  {
    name: "Hugging Face",
    src: "https://cdn.simpleicons.org/huggingface",
    category: "ai",
  },
  {
    name: "NVIDIA",
    src: "https://cdn.simpleicons.org/nvidia",
    category: "ai",
  },

  // Databases & ORM
  {
    name: "PostgreSQL",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    category: "database",
  },
  {
    name: "MySQL",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    category: "database",
  },
  {
    name: "MongoDB",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    category: "database",
  },
  {
    name: "Redis",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
    category: "database",
  },
  {
    name: "Supabase",
    src: "https://cdn.simpleicons.org/supabase",
    category: "database",
  },
  {
    name: "Neon",
    src: "https://cdn.simpleicons.org/neon",
    category: "database",
  },
  {
    name: "Prisma",
    src: "https://cdn.simpleicons.org/prisma",
    category: "database",
  },

  // Cloud & DevOps
  {
    name: "AWS",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    category: "cloud",
  },
  {
    name: "Google Cloud",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
    category: "cloud",
  },
  {
    name: "Azure",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
    category: "cloud",
  },
  {
    name: "Docker",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    category: "cloud",
  },
  {
    name: "Kubernetes",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
    category: "cloud",
  },
  {
    name: "Terraform",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
    category: "cloud",
  },
  {
    name: "Cloudflare",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg",
    category: "cloud",
  },
  {
    name: "Firebase",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    category: "cloud",
  },
  {
    name: "Vercel",
    src: "https://cdn.simpleicons.org/vercel",
    category: "cloud",
  },
  {
    name: "Netlify",
    src: "https://cdn.simpleicons.org/netlify",
    category: "cloud",
  },
  {
    name: "Railway",
    src: "https://cdn.simpleicons.org/railway",
    category: "cloud",
  },
  {
    name: "Linux",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    category: "cloud",
  },

  // Tools & Services
  {
    name: "Git",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    category: "tool",
  },
  {
    name: "GitHub",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    category: "tool",
  },
  {
    name: "Figma",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    category: "tool",
  },
  {
    name: "Stripe",
    src: "https://cdn.simpleicons.org/stripe",
    category: "tool",
  },
  {
    name: "Resend",
    src: "https://cdn.simpleicons.org/resend",
    category: "tool",
  },
  {
    name: "Sentry",
    src: "https://cdn.simpleicons.org/sentry",
    category: "tool",
  },
  {
    name: "Vitest",
    src: "https://cdn.simpleicons.org/vitest",
    category: "tool",
  },
];
