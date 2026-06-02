import SmoothScrollProvider from '@/components/SmoothScrollProvider'
import PreloadOverlay from '@/components/PreloadOverlay'
import HeroVideoScrub from '@/components/HeroVideoScrub'
import Navigation from '@/components/Navigation'
import HeroSection from '@/sections/HeroSection'
import PhilosophySection from '@/sections/PhilosophySection'
import PreloadSection from '@/sections/PreloadSection'
import FeaturesSection from '@/sections/FeaturesSection'
import FeaturesKeptSection from '@/sections/FeaturesKeptSection'
import Footer from '@/sections/Footer'

export default function App() {
  return (
    <SmoothScrollProvider>
      <PreloadOverlay />
      <HeroVideoScrub />
      <Navigation />
      <main>
        <HeroSection />
        <PhilosophySection />
        <PreloadSection />
        <FeaturesSection />
        <FeaturesKeptSection />
        <Footer />
      </main>
    </SmoothScrollProvider>
  )
}
