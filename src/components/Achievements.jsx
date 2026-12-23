import { motion, useReducedMotion } from "framer-motion";

import {
  FiUsers,
  FiCamera,
  FiCalendar,
  FiAward,
  FiCheckCircle,
} from "react-icons/fi";

import { FaTrophy } from "react-icons/fa";

const achievements = [
  {
    id: 1,
    title: "Technical Event Coordinator",
    event: "Techtrix 2K24 & 2K25",
    year: "2024 & 2025",
    category: "Leadership & Management",
    icon: <FiUsers />,
    color: "#38BDF8",
    highlight: "100+ Participants",

    description:
      "Organized and coordinated technical events during Techtrix 2K24 and 2K25, contributing to the management of events involving more than 100 participants.",

    skills: [
      "Leadership",
      "Teamwork",
      "Event Management",
      "Communication",
      "Coordination",
      "Time Management",
    ],
  },

  {
    id: 2,
    title: "Photography Competition Winner",
    event: "Techtrix 2K24",
    year: "2024",
    category: "Creativity & Recognition",
    icon: <FiCamera />,
    color: "#FBBF24",
    highlight: "First Prize",

    description:
      "Secured first prize in the photography competition at Techtrix 2K24, demonstrating creativity, visual storytelling and attention to detail.",

    skills: [
      "Creativity",
      "Photography",
      "Visual Storytelling",
      "Attention to Detail",
    ],
  },
];

/* Reusable Achievement Card */

function AchievementCard({ achievement, index }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="achievement-card"
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 30 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.15,
      }}
    >

      {/* Achievement Header */}

      <div
        className="achievement-header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "20px",
        }}
      >

        <div
          className="achievement-icon"
          style={{
            color: achievement.color,
          }}
          aria-hidden="true"
        >
          {achievement.icon}
        </div>

        <span
          className="achievement-category"
          style={{
            color: achievement.color,
            fontSize: "12px",
            fontWeight: 500,
          }}
        >
          {achievement.category}
        </span>

      </div>

      {/* Achievement Title */}

      <h3>{achievement.title}</h3>

      {/* Event Name */}

      <p
        className="achievement-event"
        style={{
          color: "var(--primary)",
          fontSize: "15px",
          fontWeight: 500,
          marginTop: "8px",
        }}
      >
        {achievement.event}
      </p>

      {/* Year */}

      <div
        className="achievement-year"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          color: "var(--secondary)",
          fontSize: "13px",
          marginTop: "10px",
          marginBottom: "20px",
        }}
      >
        <FiCalendar aria-hidden="true" />
        <span>{achievement.year}</span>
      </div>

      {/* Achievement Highlight */}

      <div
        className="achievement-highlight"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "15px",
          borderRadius: "10px",
          background: `${achievement.color}12`,
          border: `1px solid ${achievement.color}35`,
          color: achievement.color,
          marginBottom: "20px",
          fontWeight: 600,
        }}
      >
        {achievement.id === 1 ? (
          <FiUsers aria-hidden="true" />
        ) : (
          <FaTrophy aria-hidden="true" />
        )}

        <span>{achievement.highlight}</span>
      </div>

      {/* Description */}

      <p
        className="achievement-description"
        style={{
          color: "var(--secondary)",
          fontSize: "14px",
          lineHeight: 1.8,
          marginBottom: "25px",
        }}
      >
        {achievement.description}
      </p>

      {/* Skills Demonstrated */}

      <div className="achievement-skills">

        <h4
          style={{
            fontSize: "14px",
            marginBottom: "15px",
          }}
        >
          Skills Demonstrated
        </h4>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >

          {achievement.skills.map((skill) => (
            <span
              key={skill}
              className="achievement-skill"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "rgba(56, 189, 248, 0.08)",
                border: "1px solid rgba(56, 189, 248, 0.2)",
                color: "var(--primary)",
                padding: "7px 10px",
                borderRadius: "6px",
                fontSize: "12px",
              }}
            >
              <FiCheckCircle aria-hidden="true" />
              {skill}
            </span>
          ))}

        </div>

      </div>

    </motion.article>
  );
}

/* Main Achievements Component */

function Achievements() {
  return (
    <section
      id="achievements"
      className="achievements"
    >

      {/* Section Heading */}

      <div className="section-heading">

        <p>BEYOND TECHNICAL SKILLS</p>

        <h2>
          Awards & <span>Achievements</span>
        </h2>

        <div className="heading-line"></div>

      </div>

      {/* Section Introduction */}

      <p
        className="achievements-intro"
        style={{
          textAlign: "center",
          color: "var(--secondary)",
          maxWidth: "750px",
          margin: "0 auto 40px",
          lineHeight: 1.8,
        }}
      >
        Experiences and accomplishments that reflect
        my leadership, creativity, teamwork and
        commitment to personal and professional growth.
      </p>

      {/* Section Highlight */}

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
        <span>Leadership, Creativity & Excellence</span>
      </div>

      {/* Achievement Cards */}

      <div className="achievements-grid">

        {achievements.map((achievement, index) => (
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
            index={index}
          />
        ))}

      </div>

    </section>
  );
}

export default Achievements;