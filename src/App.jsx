import './App.css'
import Navigation from "./components/Navigation"
import Hero from './components/Hero'
import CompanyOverview from './components/Companyoverview'
import DirectorMessage from './components/DIrectormessage'
import Services from './components/Services'
import Clients from './components/Clients'
import Projects from './components/Projects'
import Commitment from './components/whychooseus'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {

  return (
    <div className='bg-gray-900'>
      <Navigation />
      <Hero />
      <CompanyOverview />
      <DirectorMessage />
      <Services />
      <Clients />
      <Projects />
      <Commitment />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
