import type { Metadata, Viewport } from "next"
import { Header } from "@/components/header"
import { Providers } from "@/app/providers"
import "./globals.css"

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, // Allows users to zoom in for accessibility
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
}

export const metadata: Metadata = {
  title: {
    default: "Evliq Labs Global Web and Custom Software Development",
    template: "%s by Evliq Labs",
  },
  description: "Evliq Labs builds custom business websites and enterprise software for companies worldwide. We specialize in SaaS products POS systems and ERP solutions tailored to your business needs.",
  keywords: [
    "build business website",
    "web developer",
    "saas product development",
    "pos system",
    "erp system",
    "evliqlabs",
    "evliq labs",
    "hire web developer",
    "software development agency",
    "top web design agency",
    "custom saas development",
    "enterprise software development",
    "premium website development",
    "ecommerce web developer",
    "b2b website design",
    "startup mvp development",
    "global software agency",
    "react developer",
    "nextjs agency"
  ],
  authors: [{ name: "Evliq Labs Software Engineering Team" }],
  creator: "Evliq Labs",
  publisher: "Evliq Labs",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://evliqlabs.com"),
  alternates: {
    canonical: "https://evliqlabs.com",
  },
  openGraph: {
    title: "Evliq Labs Global Web and Custom Software Development",
    description: "Evliq Labs builds custom business websites and enterprise software for companies worldwide. We specialize in SaaS products POS systems and ERP solutions tailored to your business needs.",
    url: "https://evliqlabs.com",
    siteName: "Evliq Labs",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Evliq Labs Global Software and Web Development",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Evliq Labs Global Web and Custom Software Development",
    description: "Evliq Labs builds custom business websites and enterprise software for companies worldwide. We specialize in SaaS products POS systems and ERP solutions tailored to your business needs.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://evliqlabs.com/#organization",
      "name": "Evliq Labs",
      "url": "https://evliqlabs.com",
      "logo": "https://evliqlabs.com/icon",
      "sameAs": [
        "https://www.linkedin.com/company/evliqlabs",
        "https://twitter.com/evliqlabs"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "availableLanguage": ["English", "Global"]
      }
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://evliqlabs.com/#service",
      "name": "Evliq Labs Software Development",
      "description": "We build custom business websites SaaS platforms POS systems and ERP software for enterprises worldwide.",
      "url": "https://evliqlabs.com",
      "areaServed": "Worldwide",
      "priceRange": "$$$",
      "knowsAbout": ["SaaS Development", "Web Development", "Business Websites", "Software Engineering", "Mobile App Development", "React Development", "POS Systems", "ERP Systems"]
    },
    {
      "@type": "WebSite",
      "@id": "https://evliqlabs.com/#website",
      "url": "https://evliqlabs.com",
      "name": "Evliq Labs Global Software Development",
      "description": "Partner with Evliq Labs to build custom business websites SaaS platforms POS systems and ERP software for your global enterprise.",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://evliqlabs.com/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="bg-evliqBackground text-evliqTextPrimary">
        <Providers>
          <Header />
          <div className="pt-[72px]">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  )
}


