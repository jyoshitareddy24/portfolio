import { motion, useReducedMotion } from "framer-motion";

import {
  FiBookOpen,
  FiAward,
  FiCalendar,
} from "react-icons/fi";

import { FaGraduationCap, FaSchool } from "react-icons/fa";

const education = [
  {
    id: 1,
    icon: <FaGraduationCap />,
    degree: "Bachelor of Technology (B.Tech)",
    specialization: "Information Technology",
    institution: "Malla Reddy College of Engineering and Technology",
    duration: "2022 – 2026",
    score: "8.94 CGPA",
  },
  {
    id: 2,
    icon: <FiBookOpen />,
    degree: "Intermediate",
    specialization: "Mathematics, Physics and Chemistry (MPC)",
    institution: "SR Junior College",
    duration: "2020 – 2022",
    score: "90.5%",
  },
  {
    id: 3,
    icon: <FaSchool />,
    degree: "Secondary School Education",
    specialization: "Class X",
    institution: "SR Prime School",
    duration: "2020",
    score: "10.0 CGPA",
  },
];

function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="education" className="education">

      {/* Section Heading */}

      <div className="section-heading">
        <p>MY ACADEMIC JOURNEY</p>

        <h2>
          My <span>Education</span>
        </h2>

        <div className="heading-line"></div>
      </div>

      {/* Education Cards */}

      <div className="education-grid">

        {education.map((item, index) => (
          <motion.article
            className="education-card"
            key={item.id}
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

            {/* Education Icon */}

            <div className="education-icon">
              {item.icon}
            </div>

            {/* Academic Duration */}

            <span className="education-year">
              <FiCalendar /> {item.duration}
            </span>

            {/* Qualification */}

            <h3>{item.degree}</h3>

            {/* Specialization */}

            <h4>{item.specialization}</h4>

            {/* Institution */}

            <p>{item.institution}</p>

            {/* Academic Score */}

            <div>
              <span className="education-score">
                <FiAward /> {item.score}
              </span>
            </div>

          </motion.article>
        ))}

      </div>

    </section>
  );
}

export default Education;