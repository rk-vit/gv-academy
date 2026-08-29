"use client"

import { useEffect, useRef } from "react"
import "../styles/Hero.css"

const Hero = () => {
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const elements = [titleRef.current, subtitleRef.current, ctaRef.current]
    elements.forEach((element, index) => {
      if (!element) return
      element.style.opacity = "0"
      element.style.transform = "translateY(18px)"
      window.setTimeout(() => {
        element.style.transition = "opacity 0.7s ease, transform 0.7s ease"
        element.style.opacity = "1"
        element.style.transform = "translateY(0)"
      }, 180 + index * 150)
    })
  }, [])

  const scrollToSection = (sectionId) => document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="home" className="hero">
      <div className="hero-background" aria-hidden="true">
        <div className="hero-wash" />
        <div className="hero-grid-lines" />
        <span className="hero-orb hero-orb-one" />
        <span className="hero-orb hero-orb-two" />
      </div>

      <div className="container hero-layout">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">GurukulaViriksham · Chennai</p>
          <h1 ref={titleRef}>Nurturing knowledge, <em>cultivating character.</em></h1>
          <p ref={subtitleRef} className="hero-description">
            At GurukulaVriksham Academy, we blend traditional wisdom with modern education to shape the leaders of tomorrow
          </p>
          <div ref={ctaRef} className="cta-buttons">
            <button className="primary-btn" onClick={() => scrollToSection("courses")}>Explore courses <span aria-hidden="true">↗</span></button>
            <button className="secondary-btn" onClick={() => scrollToSection("about")}>Our approach <span aria-hidden="true">↓</span></button>
          </div>

          <div className="hero-signals">
            <div className="hero-signal">
              <strong>10<span>+</span></strong>
              <span>years of<br />coaching excellence</span>
            </div>
            <div className="hero-signal-divider" />
            <div className="hero-signal">
              <strong>98<span>%</span></strong>
              <span>student<br />success rate</span>
            </div>
          </div>
        </div>

        <div className="hero-showcase">
          <div className="hero-showcase-backdrop" />
          <div className="hero-image-frame">
            <img src="/heroBg.jpeg" alt="Teacher guiding students at GurukulaViriksham Academy" />
            <div className="hero-image-overlay" />
            <div className="hero-image-caption"><span>01</span><span>Wisdom in practice</span></div>
          </div>
          <div className="hero-floating-card">
            <span className="floating-icon">✳</span>
            <div><strong>Rooted here.</strong><span>Ready for everywhere.</span></div>
          </div>
          <button className="hero-reel-card" onClick={() => scrollToSection("testimonials")}>
            <span className="reel-play" aria-hidden="true">▶</span>
            <span><strong>See academy life</strong><small>Watch community stories</small></span>
            <span className="reel-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

      <div className="container hero-footerline">
        <span>Traditional wisdom × modern learning</span>
        <span className="hero-scroll-hint"><i /> Scroll to explore</span>
      </div>
    </section>
  )
}

export default Hero
