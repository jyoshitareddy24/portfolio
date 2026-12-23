import { useState, useEffect } from "react";

import {
  FiMenu,
  FiX,
  FiDownload,
} from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certifications" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  /* Detect Active Section While Scrolling */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      let currentSection = "#home";

      navLinks.forEach((link) => {
        const section = document.getElementById(
          link.href.substring(1)
        );

        if (
          section &&
          section.getBoundingClientRect().top <= 150
        ) {
          currentSection = link.href;
        }
      });

      // Highlight Contact when reaching the bottom
      const reachedBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5;

      if (reachedBottom) {
        currentSection = "#contact";
      }

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* Close Mobile Menu When Resizing */

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1150) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /* Close Mobile Menu Using Escape Key */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /* Navigation Click Handler */

  const handleNavClick = (href) => {
    setActiveSection(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`navbar ${scrolled ? "scrolled" : ""}`}
    >

      <div className="nav-container">

        {/* Portfolio Branding */}

        <a
          href="#home"
          className="portfolio-brand"
          onClick={() => handleNavClick("#home")}
          aria-label="Addi Jyoshita Portfolio Home"
        >

          <div className="brand-logo">
            AJ
          </div>

          <div className="brand-info">

            <span className="brand-name">
              Addi Jyoshita.
            </span>

            <span className="brand-subtitle">
              Developer Portfolio
            </span>

          </div>

        </a>

        {/* Navigation Links */}

        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
          aria-label="Main navigation"
        >

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                activeSection === link.href ? "active" : ""
              }
              aria-current={
                activeSection === link.href
                  ? "location"
                  : undefined
              }
              onClick={() => handleNavClick(link.href)}
            >
              {link.name}
            </a>
          ))}

          {/* Resume Download Button */}

          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Addi_Jyoshita_Resume.pdf"
            className="resume-btn"
            onClick={() => setMenuOpen(false)}
          >
            <FiDownload aria-hidden="true" />
            <span>Resume</span>
          </a>

        </nav>

        {/* Mobile Menu Button */}

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >

          {menuOpen ? (
            <FiX aria-hidden="true" />
          ) : (
            <FiMenu aria-hidden="true" />
          )}

        </button>

      </div>

    </header>
  );
}

export default Navbar;
