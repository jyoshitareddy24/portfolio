import { motion, useReducedMotion } from "framer-motion";

import {
  FiAward,
  FiExternalLink,
  FiCheckCircle,
  FiBookOpen,
  FiGlobe,
} from "react-icons/fi";

import { FaPython } from "react-icons/fa";

const certifications = [
  {
    id: 1,
    title: "Introduction to Python Fundamentals",
    issuer: "University of Colorado Boulder",
    platform: "Coursera",
    icon: <FaPython />,
    color: "#3776AB",

    description:
      "Foundational knowledge of Python programming and essential programming concepts.",

    skills: [
      "Python Programming",
      "Programming Fundamentals",
      "Control Flow",
      "Problem Solving",
    ],

    credentialUrl: "",
  },

  {
    id: 2,
    title: "Python Data Structures",
    issuer: "University of Michigan",
    platform: "Coursera",
    icon: <FiBookOpen />,
    color: "#FBBF24",

    description:
      "Understanding Python data structures and their applications in organizing and processing information.",

    skills: [
      "Lists",
      "Tuples",
      "Dictionaries",
      "String Processing",
    ],

    credentialUrl: "",
  },

  {
    id: 3,
    title: "C1 Advanced English Certification",
    issuer: "Cambridge",
    platform: "English Language Certification",
    icon: <FiGlobe />,
    color: "#34D399",

    description:
      "Advanced English language proficiency at the C1 level of the Common European Framework of Reference for Languages (CEFR).",

    skills: [
      "English Communication",
      "Reading Comprehension",
      "Written Communication",
      "Language Proficiency",
    ],

    credentialUrl: "",
  },
];

/* Reusable Certification Card */

function CertificationCard({ certification, index }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="certification-card"
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 30 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.15,
      }}
    >

      {/* Certification Header */}

      <div
        className="certification-header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >

        <div
          className="certification-icon"
          style={{
            color: certification.color,
          }}
          aria-hidden="true"
        >
          {certification.icon}
        </div>

        <div
          className="certification-status"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            color: "#34D399",
            fontSize: "12px",
          }}
        >
          <FiCheckCircle aria-hidden="true" />
          Completed
        </div>

      </div>

      {/* Certification Title */}

      <h3>{certification.title}</h3>

      {/* Issuing Organization */}

      <p
        className="certification-issuer"
        style={{
          color: "var(--primary)",
          fontSize: "15px",
          fontWeight: 500,
          marginTop: "8px",
        }}
      >
        {certification.issuer}
      </p>

      {/* Platform */}

      <p
        className="certification-platform"
        style={{
          color: "var(--secondary)",
          fontSize: "13px",
          marginTop: "5px",
          marginBottom: "18px",
        }}
      >
        {certification.platform}
      </p>

      {/* Description */}

      <p
        className="certification-description"
        style={{
          color: "var(--secondary)",
          lineHeight: 1.8,
          fontSize: "14px",
          marginBottom: "20px",
        }}
      >
        {certification.description}
      </p>

      {/* Skills */}

      <div className="certification-skills">

        <h4
          style={{
            fontSize: "14px",
            marginBottom: "12px",
          }}
        >
          Skills Gained
        </h4>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >

          {certification.skills.map((skill) => (
            <span
              key={skill}
              className="certification-skill"
              style={{
                background: "rgba(56, 189, 248, 0.08)",
                border: "1px solid rgba(56, 189, 248, 0.2)",
                color: "var(--primary)",
                padding: "6px 10px",
                borderRadius: "6px",
                fontSize: "12px",
              }}
            >
              {skill}
            </span>
          ))}

        </div>

      </div>

      {/* Credential Link */}

      {certification.credentialUrl && (
        <div
          className="certification-links"
          style={{
            marginTop: "25px",
          }}
        >

          <a
            href={certification.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
            aria-label={`View ${certification.title} credential`}
          >
            <FiExternalLink />
            View Credential
          </a>

        </div>
      )}

    </motion.article>
  );
}

/* Main Certifications Component */

function Certifications() {
  return (
    <section
      id="certifications"
      className="certifications"
    >

      {/* Section Heading */}

      <div className="section-heading">

        <p>CONTINUOUS LEARNING</p>

        <h2>
          Professional <span>Certifications</span>
        </h2>

        <div className="heading-line"></div>

      </div>

      {/* Section Introduction */}

      <p
        className="certifications-intro"
        style={{
          textAlign: "center",
          color: "var(--secondary)",
          maxWidth: "750px",
          margin: "0 auto 40px",
          lineHeight: 1.8,
        }}
      >
        Certifications that reflect my commitment to
        continuous learning, technical development
        and professional growth.
      </p>

      {/* Certification Count */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          color: "var(--primary)",
          marginBottom: "35px",
        }}
      >
        <FiAward aria-hidden="true" />

        <span>
          {certifications.length} Certifications Earned
        </span>

      </div>

      {/* Certification Cards */}

      <div className="certifications-grid">

        {certifications.map((certification, index) => (
          <CertificationCard
            key={certification.id}
            certification={certification}
            index={index}
          />
        ))}

      </div>

    </section>
  );
}

export default Certifications;