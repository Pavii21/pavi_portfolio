import './App.css'
import { Navbar } from './components/Navbar/Navbar'
import { Hero } from './components/Hero/Hero'
import { ContactMe } from './components/ContactMe/ContactMe'
import { Footer } from './components/Footer/Footer'
import { Projects } from './components/Projects/Projects'
import { Skills } from './components/Skills/Skills'
import { AboutMe } from './components/AboutMe/AboutMe'

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <AboutMe />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="contact">
          <ContactMe />
        </section>
      </div>
      <Footer />
    </>
  )
}

export default App
