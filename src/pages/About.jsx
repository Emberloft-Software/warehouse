// src/pages/AboutPage.jsx

import AboutHero      from '../components/about/AboutHero'
import AboutStory     from '../components/about/AboutStory'
import AboutPillars   from '../components/about/AboutPillars'
import AboutTimeline  from '../components/about/AboutTimeline'
import AboutQuickInfo from '../components/about/AboutQuickInfo'

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStory />
      <AboutPillars />
      <AboutTimeline />
      <AboutQuickInfo />
    </main>
  )
}