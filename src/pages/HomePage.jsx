import HeroSection    from '../components/home/HeroSection'
import MarqueeStrip   from '../components/home/MarqueeStrip'
import AboutIntro     from '../components/home/AboutIntroSection'
import ParallaxScene from '../components/home/ParallaxScene'
import PillarsSection from '../components/home/PillarSections'
import FoodSection    from '../components/home/FoodSection'
import CTABanner      from '../components/home/CTABanner'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <MarqueeStrip />
      <AboutIntro />
      <ParallaxScene />
      <PillarsSection />
      <FoodSection />
      <CTABanner />
    </main>
  )
}