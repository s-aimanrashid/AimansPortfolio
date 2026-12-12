import useReveal from './hooks/useReveal'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import Cursor from './components/ui/Cursor'
import ChatBot from './components/ChatBot'

export default function App() {
  useReveal()
  return (
    <>
      <Cursor />
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <ChatBot />
    </>
  )
}
