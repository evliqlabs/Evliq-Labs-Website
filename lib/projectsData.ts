export interface Project {
  slug: string
  title: string
  description: string
  category: string
  accent: string
  accentLight: string
  image: string
  mockupType: 'browser' | 'phone'
  link?: string
  badge?: string
  technologies?: string[]
  client?: string
  status?: string
}

export const projectsData: Project[] = [
  {
    slug: 'novaflow-pro',
    title: 'NovaFlow Pro',
    description: 'All-in-one SaaS automation platform engineered to streamline business workflows, customer operations, and growth analytics.',
    category: 'SaaS Platform',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/novaflowpro.png',
    mockupType: 'browser',
    link: 'https://www.novaflowpro.online',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
  },
  {
    slug: 'smartbiz-erp',
    title: 'SmartBiz System',
    description: 'Enterprise management platform tailored for inventory tracking, retail operations, multi-branch sales analytics, and business management.',
    category: 'Enterprise Software',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/smartbizerp.png',
    mockupType: 'browser',
    link: 'https://www.smartbizerp.online',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    slug: 'late-90s',
    title: 'Late 90s',
    description: 'Nostalgic retro clothing and vintage streetwear e-commerce brand featuring curated apparel collections and seamless online checkout.',
    category: 'E-Commerce',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/late90s.png',
    mockupType: 'browser',
    link: 'https://www.late90s.online',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Stripe', 'Node.js'],
  },
  {
    slug: 'acm-indoor-turf',
    title: 'ACM Indoor Turf',
    description: 'Modern indoor futsal and cricket arena web platform featuring 24/7 online court booking, gallery showcase, and integrated admin management.',
    category: 'Booking Platform',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/acm-indoor-turf.jpg',
    mockupType: 'browser',
    link: 'https://indoor-turf.vercel.app',
  },
]
