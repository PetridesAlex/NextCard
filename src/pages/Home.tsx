import { BulkCta } from '@/components/home/BulkCta'
import { DesignerCta } from '@/components/home/DesignerCta'
import { FaqSection } from '@/components/home/FaqSection'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { Hero } from '@/components/home/Hero'
import { HowItWorks } from '@/components/home/HowItWorks'
import { LuxuryFinishes } from '@/components/home/LuxuryFinishes'
import { Newsletter } from '@/components/home/Newsletter'
import { PackagingSection } from '@/components/home/PackagingSection'
import { Testimonials } from '@/components/home/Testimonials'
import { TrustBar } from '@/components/home/TrustBar'
import { WhyStandOut } from '@/components/home/WhyStandOut'

export function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedProducts />
      <WhyStandOut />
      <LuxuryFinishes />
      <HowItWorks />
      <PackagingSection />
      <Testimonials />
      <BulkCta />
      <DesignerCta />
      <FaqSection />
      <Newsletter />
    </>
  )
}
