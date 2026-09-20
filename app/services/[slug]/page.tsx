import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getServiceBySlug } from '@/lib/servicesData'
import ServiceDetailHero from '@/components/services/detail/ServiceDetailHero'
import ClientExecutionWorkflow from '@/components/services/detail/ClientExecutionWorkflow'
import ServiceProcessTimeline from '@/components/services/detail/ServiceProcessTimeline'
import ServiceSprintEstimator from '@/components/services/detail/ServiceSprintEstimator'
import ServiceFAQ from '@/components/services/detail/ServiceFAQ'
import CTABanner from '@/components/home/CTABanner'

// Service technical pipeline stories
import WebVisualStory from '@/components/services/detail/web/WebVisualStory'
import MobileVisualStory from '@/components/services/detail/mobile/MobileVisualStory'
import EcommerceVisualStory from '@/components/services/detail/ecommerce/EcommerceVisualStory'
import CustomSoftwareVisualStory from '@/components/services/detail/custom-software/CustomSoftwareVisualStory'
import AIVisualStory from '@/components/services/detail/ai/AIVisualStory'
import UIUXVisualStory from '@/components/services/detail/ui-ux/UIUXVisualStory'
import CloudVisualStory from '@/components/services/detail/cloud/CloudVisualStory'
import MVPVisualStory from '@/components/services/detail/mvp/MVPVisualStory'
import SaaSVisualStory from '@/components/services/detail/saas/SaaSVisualStory'

interface ServicePageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  const aliases = [
    'web-development',
    'mobile-app-development',
    'mobile-apps',
    'ecommerce-development',
    'e-commerce',
    'custom-software-development',
    'custom-software',
    'ai-automation',
    'ui-ux-design',
    'cloud-solutions',
    'mvp-development',
    'mvp',
    'saas-development',
    'saas',
  ]
  return aliases.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = getServiceBySlug(params.slug)
  if (!service) {
    return { title: 'Service Not Found | Evliq Labs' }
  }

  return {
    title: `${service.title} | Process, Architecture & Engineering`,
    description: service.description,
    openGraph: {
      title: `${service.title} | Evliq Labs Digital Studio`,
      description: service.tagline,
      type: 'website',
      url: `https://evliqlabs.com/services/${service.slug}`,
    },
  }
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = getServiceBySlug(params.slug)
  if (!service) {
    notFound()
  }

  const resolvedSlug = service.slug

  return (
    <main className="min-h-screen bg-white text-[#1e1e1e]">
      {/* 1. Hero with Breadcrumb, Tagline & Client Delivery Command Center */}
      <ServiceDetailHero service={service} />

      {/* 2. Step-by-Step Client Execution Workflow */}
      <ClientExecutionWorkflow />

      {/* 3. Service Technical Architecture & Pipeline Story */}
      <div className="container-custom">
        {resolvedSlug === 'web-development' && <WebVisualStory />}
        {resolvedSlug === 'mobile-app-development' && <MobileVisualStory />}
        {resolvedSlug === 'ecommerce-development' && <EcommerceVisualStory />}
        {resolvedSlug === 'custom-software-development' && <CustomSoftwareVisualStory />}
        {resolvedSlug === 'ai-automation' && <AIVisualStory />}
        {resolvedSlug === 'ui-ux-design' && <UIUXVisualStory />}
        {resolvedSlug === 'cloud-solutions' && <CloudVisualStory />}
        {resolvedSlug === 'mvp-development' && <MVPVisualStory />}
        {resolvedSlug === 'saas-development' && <SaaSVisualStory />}
      </div>

      {/* 4. 7-Stage Chronological Delivery Roadmap */}
      <ServiceProcessTimeline phases={service.phases} />

      {/* 5. Interactive Scope & Sprint Planner */}
      <ServiceSprintEstimator />

      {/* 6. Frequently Asked Questions */}
      <ServiceFAQ faq={service.faq} serviceTitle={service.title} />

      {/* 7. Ready to Build CTA Banner */}
      <CTABanner />
    </main>
  )
}
