import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { OriginSection } from '@/components/origin-section'
import { UsesSection } from '@/components/uses-section'
import { PricingSection } from '@/components/pricing-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <OriginSection />
      <UsesSection />
      <PricingSection />
      <Footer />
    </main>
  )
}
