import React from 'react'
import HealthTechHero from './components/Hero'
import AutoRegistrationSection from './components/AutoRegistrationStory'
import FeatureCardsSection from './components/FeatureCardsSection'
import LearnMoreSection from './components/LearnMoreSection'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
const App = () => {
  return (
    <div className='bg-white'>

      <Navbar />
      <main>
        <HealthTechHero />
      <AutoRegistrationSection />
      <FeatureCardsSection />
      <LearnMoreSection />
      <Footer />
      </main>
    </div>
  )
}

export default App