"use client"

import { Suspense } from "react"
import dynamic from "next/dynamic"
import { LandingHeader } from "@/app/components/home/landing-header"
import { HeroSection } from "@/app/components/home/hero-section"
import { ProblemSolutionSection } from "@/app/components/home/problem-solution-section"
import { SuccessStoriesSection } from "@/app/components/home/success-stories-section"
import { FeaturesShowcase } from "@/app/components/home/features-showcase"
import { PricingSection } from "@/app/components/home/pricing-section"
import { ParentConcernsSection } from "@/app/components/home/parent-concerns-section"
import { UrgencySection } from "@/app/components/home/urgency-section"
import { FinalCTASection } from "@/app/components/home/final-cta-section"
import { Footer } from "@/app/components/home/footer"

// Lazy load heavy components for better performance
const LazyFeaturesSection = dynamic(
  () => import("@/app/components/home/features-section").then((mod) => ({ default: mod.FeaturesSection })),
  {
    loading: () => <div className="h-96 animate-pulse bg-gray-100 rounded-lg" />,
    ssr: false,
  },
)

const LazyTestimonialsSection = dynamic(
  () => import("@/app/components/home/testimonials-section").then((mod) => ({ default: mod.TestimonialsSection })),
  {
    loading: () => <div className="h-96 animate-pulse bg-gray-100 rounded-lg" />,
    ssr: false,
  },
)

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <LandingHeader />
      <main>
        <HeroSection />
        <ProblemSolutionSection />
        <SuccessStoriesSection />
        <FeaturesShowcase />
        <Suspense fallback={<div className="h-96 animate-pulse bg-gray-100 rounded-lg" />}>
          <LazyFeaturesSection />
        </Suspense>
        <PricingSection />
        <ParentConcernsSection />
        <UrgencySection />
        <Suspense fallback={<div className="h-96 animate-pulse bg-gray-100 rounded-lg" />}>
          <LazyTestimonialsSection />
        </Suspense>
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  )
}
