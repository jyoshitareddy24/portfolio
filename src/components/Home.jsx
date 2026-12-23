import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiArrowRight,
} from "react-icons/fi";

const roles = [
  "Software Engineer",
  "Full Stack Developer",
  "Python Developer",
  "React Developer",
  "SQL Developer",
  "AI Engineer",
  "ML Engineer",
  "Data Engineer",
];

const socialLinks = {
  github: "https://www.github.com/jyoshitareddy24",
  linkedin: "https://www.linkedin.com/in/jyoshita-reddy",
  email: "jyoshitareddy24@gmail.com",
};

function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setRoleIndex((previous) => (previous + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <section id="home" className="home">
      <div className="home-container">

        {/* LEFT SIDE - PROFESSIONAL IDENTITY */}

        <motion.div
          className="home-content"
          initial={reduceMotion ? false : { opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
        >
          {/* Availability */}

          <div className="home-availability">
            <span className="status-dot"></span>
            Open to Work
          </div>

          {/* Introduction */}

          <p className="greeting">Hello, I'm</p>

          <h1>
            Addi <span>Jyoshita</span>
          </h1>

          {/* Animated Career Roles */}

          <div className="rotating-role">
            <AnimatePresence mode="wait">
              <motion.h2
                key={roles[roleIndex]}
                initial={
                  reduceMotion ? false : { opacity: 0, y: 15 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: -15 }
                }
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                }}
              >
                Aspiring {roles[roleIndex]}
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* Professional Summary */}

          <p className="home-description">
            Information Technology graduate with a strong
            foundation in programming, software development,
            databases and problem-solving.
          </p>

          <p className="home-description">
            Experienced through academic and personal projects
            using Python, React, Django, SQL and machine learning.
            Passionate about building meaningful applications,
            exploring intelligent technologies and developing
            data-driven solutions.
          </p>

          {/* Career Interests */}

          <div className="career-section">
            <h3>Open to opportunities in</h3>

            <div className="career-interests">
              {roles.map((role) => (
                <span className="role-tag" key={role}>
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}

          <div className="home-buttons">

            <a href="#projects" className="primary-btn">
              View Projects
              <FiArrowRight />
            </a>

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Addi_Jyoshita_Resume.pdf"
              className="secondary-btn"
            >
              <FiDownload />
              Download Resume
            </a>

          </div>

          {/* Social Media Links */}

          <div className="home-socials">

            {socialLinks.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <FiGithub />
              </a>
            )}

            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <FiLinkedin />
              </a>
            )}

            <a
              href={`mailto:${socialLinks.email}`}
              aria-label="Send Email"
              title="Email"
            >
              <FiMail />
            </a>

          </div>
        </motion.div>

        {/* RIGHT SIDE - DEVELOPER PROFILE */}

        <motion.div
          className="home-visual"
          initial={reduceMotion ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >
          <div className="code-window">

            {/* Code Window Header */}

            <div className="code-header">

              <div className="window-dots">
                <span className="red"></span>
                <span className="yellow"></span>
                <span className="green"></span>
              </div>

              <span className="code-filename">
                developer.py
              </span>

            </div>

            {/* Developer Profile Code */}

            <pre className="developer-code">
              <code>
                <span className="code-comment">
                  {"# Meet the developer\n\n"}
                </span>

                <span className="code-variable">
                  {"developer"}
                </span>
                {" = {\n"}

                {'    "name": '}
                <span className="code-string">
                  {'"Addi Jyoshita"'}
                </span>
                {",\n"}

                {'    "degree": '}
                <span className="code-string">
                  {'"B.Tech - IT"'}
                </span>
                {",\n"}

                {'    "graduation": '}
                <span className="code-number">2026</span>
                {",\n"}

                {'    "cgpa": '}
                <span className="code-number">8.94</span>
                {",\n\n"}

                {'    "skills": [\n'}

                <span className="code-string">
                  {'        "Python", "JavaScript",\n'}
                  {'        "React", "Django", "SQL"\n'}
                </span>

                {"    ],\n\n"}

                {'    "interests": [\n'}

                <span className="code-string">
                  {'        "Software Engineering",\n'}
                  {'        "Artificial Intelligence",\n'}
                  {'        "Machine Learning",\n'}
                  {'        "Data Engineering"\n'}
                </span>

                {"    ],\n\n"}

                {'    "open_to_work": '}
                <span className="code-keyword">True</span>
                {",\n"}

                {'    "ready_to_learn": '}
                <span className="code-keyword">True</span>
                {"\n}"}

              </code>
            </pre>

          </div>

          {/* Academic Statistics */}

          <div className="home-stats">

            <div className="stat-card">
              <h3>8.94</h3>
              <p>B.Tech CGPA</p>
            </div>

            <div className="stat-card">
              <h3>2026</h3>
              <p>Graduation Year</p>
            </div>

            <div className="stat-card">
              <h3>3</h3>
              <p>Certifications</p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Home;
