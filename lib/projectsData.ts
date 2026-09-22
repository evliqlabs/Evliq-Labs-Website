export interface Project {
  title: string
  description: string
  category: string
  accent: string
  accentLight: string
  image: string
  mockupType: 'browser' | 'phone'
  link?: string
  badge?: string
  nights?: number
}

export const projectsData: Project[] = [
  {
    title: 'NovaFlow Pro',
    description: 'All-in-one SaaS automation platform engineered to streamline business workflows, customer operations, and growth analytics.',
    category: 'SaaS Platform',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/novaflowpro.png',
    mockupType: 'browser',
    link: 'https://www.novaflowpro.online',
    badge: 'Featured SaaS',
  },
  {
    title: 'SmartBiz ERP',
    description: 'Enterprise resource planning system tailored for inventory tracking, retail operations, multi-branch sales analytics, and business management.',
    category: 'ERP System',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/smartbizerp.png',
    mockupType: 'browser',
    link: 'https://www.smartbizerp.online',
    badge: 'Enterprise',
  },
  {
    title: 'Late 90s',
    description: 'Nostalgic retro clothing and vintage streetwear e-commerce brand featuring curated apparel collections and seamless online checkout.',
    category: 'E-Commerce',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/late90s.png',
    mockupType: 'browser',
    link: 'https://www.late90s.online',
    badge: 'Streetwear',
  },
  {
    title: 'KitCulture',
    description: 'An online jersey selling platform powered by Essentials & Co. featuring an attractive design and full mobile responsiveness.',
    category: 'E-Commerce',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/kitculture.jpeg',
    mockupType: 'browser',
    link: 'https://kitculture.lk',
  },
  {
    title: 'Gem Town',
    description: 'A premium gemstone e-commerce showcase for a Sri Lankan gem enterprise with showroom branches in Thailand.',
    category: 'E-Commerce',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/gemtown.jpeg',
    mockupType: 'browser',
    link: 'https://gemtown.lk',
    badge: 'Client Favorite',
  },
  {
    title: 'Maza Gems',
    description: 'A luxury e-commerce website for Maza Gems and Jewellery, displaying and selling fine gemstones and jewellery items.',
    category: 'E-Commerce',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/mazagems.jpeg',
    mockupType: 'browser',
    link: 'https://mazagems.com',
  },
  {
    title: 'MN Collections',
    description: 'A comprehensive, enterprise-level ERP administration system designed for retail clothing store management.',
    category: 'ERP System',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/mn-collection-erp.jpeg',
    mockupType: 'browser',
    badge: 'Enterprise',
  },
  {
    title: 'Maza Gem Lab',
    description: 'A specialized laboratory website for gemstone certificate creation and secure QR-code report verification.',
    category: 'Lab Portal',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/mazagemlab.jpeg',
    mockupType: 'browser',
    link: 'https://mazagemlab.com',
  },
  {
    title: 'Gem Town Administration',
    description: 'The internal administration portal and system to manage, monitor, and coordinate the Gem Town online store.',
    category: 'Admin Portal',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/gemtown-admin.jpeg',
    mockupType: 'browser',
    badge: 'Internal Tool',
  },
  {
    title: 'M Classic Shoes',
    description: 'An advanced enterprise planning ERP system built specifically for shoe manufacturing factories and assembly lines.',
    category: 'ERP System',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/m-classic-shoes-erp.jpeg',
    mockupType: 'browser',
    badge: 'Enterprise',
  },
  {
    title: 'Maza Gems Administration',
    description: 'A secure admin portal and management dashboard built to control the Maza Gems e-commerce storefront.',
    category: 'Admin Portal',
    accent: '#1e1e1e',
    accentLight: '#f5f5f7',
    image: '/mazagems-admin.jpeg',
    mockupType: 'browser',
  },
]
