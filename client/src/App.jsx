import { useState, useEffect } from "react"
import Header from "./components/Header"
import Hero from "./components/Hero"
import About from "./components/About"
import VisionMission from "./components/VisionMission"
import Team from "./components/Team"
import Courses from "./components/Courses"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Careers from "./components/Carrers"
import Testimonials from "./components/Testimonials"
import VideoPopup from "./components/VideoPopup"
import "./styles/App.css"

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="app">
      <Header scrolled={scrolled} />
      <main>
        <Hero />
        <About />
        <VisionMission />
        <Courses/>
        <Team />
        <Testimonials />
        <Careers/>
        <Contact /> 

          
      </main>
      <Footer />
      <VideoPopup />
    </div>
  )
}

export default App
