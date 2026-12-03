import { portfolioData } from './data/portfolioData'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop-field backdrop-field--cobalt" />
      <div className="backdrop-field backdrop-field--mint" />
      <div className="backdrop-field backdrop-field--tangerine" />
    </div>
  )
}

function App() {
  return (
    <div className="relative min-h-screen">
      <Backdrop />
      <Navbar name={portfolioData.name} />
      <main>
        <HeroSection data={portfolioData} />
        <AboutSection data={portfolioData} />
        <ExperienceSection data={portfolioData} />
        <ProjectsSection data={portfolioData} />
        <SkillsSection data={portfolioData} />
        <ContactSection data={portfolioData} />
      </main>
      <Footer data={portfolioData} />
    </div>
  )
}

export default App
