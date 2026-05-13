import HeroSection from '@/components/HeroSection'
import FeaturedProperties from '@/components/FeaturedProperties'
import WhyChoose from '@/components/WhyChoose'
import PropertyCategories from '@/components/PropertyCategories'
import TopLocations from '@/components/TopLocations'
import Testimonials from '@/components/Testimonials'

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProperties />
      <WhyChoose />
      <PropertyCategories />
      <TopLocations />
      <Testimonials />
    </>
  )
}
