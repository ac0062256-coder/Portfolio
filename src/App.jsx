import { ThemeProvider } from './context/ThemeContext'
import BackgroundFX from './components/BackgroundFX'
import BackToTop from './components/BackToTop'
import Navbar from './components/Navbar'
import PageIntro from './components/PageIntro'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <PageIntro />
      <ScrollProgress />
      <BackgroundFX />
      <Navbar />
      <main className="app-shell">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <BackToTop />
      <Footer />
    </ThemeProvider>
  )
}

export default App
