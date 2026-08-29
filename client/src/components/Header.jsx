"use client"

import { useState } from "react"
import "../styles/Header.css"
import logo from "../../public/logo_new_test.png"

const navItems = ["Home", "About", "Vision & Mission", "Courses", "Team", "Testimonials", "Careers", "Contact"]

const Header = ({ scrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen((open) => !open)

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  const getSectionId = (item) => item.toLowerCase().replace(/\s+/g, "-")

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header-inner">
        <a className="logo" href="#home" onClick={(event) => { event.preventDefault(); scrollToSection("home") }}>
          <img src={logo} alt="GurukulaViriksham Academy" className="logo-image" />
          <span className="brand-copy">
            <span className="logo-text">GurukulaViriksham</span>
            <span className="logo-subtitle">Academy · Chennai</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <ul>
            {navItems.map((item) => (
              <li key={item}>
                <a href={`#${getSectionId(item)}`} onClick={(event) => { event.preventDefault(); scrollToSection(getSectionId(item)) }}>
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <button className="enroll-btn" onClick={() => scrollToSection("contact")}>Enroll now <span aria-hidden="true">↗</span></button>
        </nav>

        <button className="mobile-menu-btn" onClick={toggleMenu} aria-label={isMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={isMenuOpen}>
          <span />
          <span />
        </button>

        {isMenuOpen && (
          <div className="mobile-nav">
            <nav aria-label="Mobile navigation">
              <ul>
                {navItems.map((item) => (
                  <li key={item}>
                    <a href={`#${getSectionId(item)}`} onClick={(event) => { event.preventDefault(); scrollToSection(getSectionId(item)) }}>
                      <span>{item}</span><span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
              <button className="enroll-btn mobile" onClick={() => scrollToSection("contact")}>Start a conversation <span aria-hidden="true">↗</span></button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
