import { useState, useEffect } from "react";
import { useReducedMotion } from "framer-motion";

import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowUp,
  FiHeart,
  FiMapPin,
  FiDownload,
  FiChevronRight,
} from "react-icons/fi";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certifications" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: <FiGithub />,
    url: "https://www.github.com/jyoshitareddy24",
    external: true,
  },

  {
    name: "LinkedIn",
    icon: <FiLinkedin />,
    url: "https://www.linkedin.com/in/jyoshita-reddy",
    external: true,
  },

  {
    name: "Email",
    icon: <FiMail />,
    url: "mailto:jyoshitareddy24@gmail.com",
    external: false,
  },
];

function Footer() {
  const [showButton, setShowButton] = useState(false);
  const reduceMotion = useReducedMotion();

  const year = new Date().getFullYear();

  /* Show Back-to-Top Button While Scrolling */

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* Scroll to Top */

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <>
      <footer className="footer">

        <div className="footer-container">

          {/* Portfolio Branding */}

          <div className="footer-brand">

            <a
              href="#home"
              className="portfolio-brand"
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

            <p
              style={{
                marginTop: "20px",
                lineHeight: 1.8,
              }}
            >
              Aspiring Software Engineer passionate
              about full stack development, Python
              programming, artificial intelligence,
              machine learning and data technologies.
            </p>

            <p
              style={{
                marginTop: "12px",
                lineHeight: 1.8,
              }}
            >
              Committed to building meaningful software
              solutions through problem solving,
              creativity and continuous learning.
            </p>

            {/* Availability */}

            <div
              className="footer-availability"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                color: "#34D399",
                fontSize: "13px",
                marginTop: "20px",
              }}
            >

              <span
                className="status-dot"
                aria-hidden="true"
              ></span>

              Open to Work

            </div>

          </div>

          {/* Quick Navigation Links */}

          <div className="footer-navigation">

            <h3>Quick Links</h3>

            <nav
              aria-label="Footer navigation"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(2, minmax(0, 1fr))",
                gap: "12px 16px",
              }}
            >

              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    fontSize: "14px",
                    overflowWrap: "anywhere",
                  }}
                >

                  <FiChevronRight
                    aria-hidden="true"
                    style={{
                      color: "var(--primary)",
                      flexShrink: 0,
                    }}
                  />

                  {link.name}

                </a>
              ))}

            </nav>

          </div>

          {/* Contact Information */}

          <div className="footer-connect">

            <h3>Let's Connect</h3>

            <p>
              Open to entry-level career opportunities,
              professional networking and collaborations.
            </p>

            {/* Email Address */}

            <div
              className="footer-contact-details"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
                marginTop: "20px",
                marginBottom: "20px",
              }}
            >

              <a
                href="mailto:jyoshitareddy24@gmail.com"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "var(--secondary)",
                  fontSize: "13px",
                  overflowWrap: "anywhere",
                }}
              >

                <FiMail
                  aria-hidden="true"
                  style={{
                    color: "var(--primary)",
                    flexShrink: 0,
                  }}
                />

                jyoshitareddy24@gmail.com

              </a>

              {/* Current Location */}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "var(--secondary)",
                  fontSize: "13px",
                }}
              >

                <FiMapPin
                  aria-hidden="true"
                  style={{
                    color: "var(--primary)",
                    flexShrink: 0,
                  }}
                />

                Hyderabad, Telangana, India

              </div>

            </div>

            {/* Social Media Links */}

            <div className="footer-socials">

              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={
                    social.external
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    social.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={social.name}
                  title={social.name}
                >

                  {social.icon}

                </a>
              ))}

            </div>

            {/* Resume Download */}

            <div
              className="footer-resume"
              style={{
                marginTop: "25px",
              }}
            >

              <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
                download="Addi_Jyoshita_Resume.pdf"
                className="secondary-btn"
              >

                <FiDownload aria-hidden="true" />

                Download Resume

              </a>

            </div>

          </div>

        </div>

        {/* Footer Bottom */}

        <div className="footer-bottom">

          <p>
            © {year} Addi Jyoshita.
            All rights reserved.
          </p>

          <p className="footer-credit">

            Designed & Developed with

            <FiHeart
              aria-label="love"
              style={{
                color: "#F87171",
              }}
            />

            using React

          </p>

        </div>

      </footer>

      {/* Floating Back-to-Top Button */}

      {showButton && (
        <button
          type="button"
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >

          <FiArrowUp aria-hidden="true" />

        </button>
      )}

    </>
  );
}

export default Footer;
