import { motion, useReducedMotion } from "framer-motion";

import {
  FaPython,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaFileExcel,
} from "react-icons/fa";

import {
  SiDjango,
  SiMysql,
  SiPostgresql,
  SiSqlite,
  SiPostman,
  SiVite,
  SiNumpy,
  SiPandas,
  SiTensorflow,
  SiOpencv,
  SiScikitlearn,
} from "react-icons/si";

import {
  FiCode,
  FiMonitor,
  FiServer,
  FiDatabase,
  FiTool,
  FiCpu,
  FiLayers,
  FiGitBranch,
  FiBarChart2,
  FiActivity,
  FiTerminal,
  FiCheckCircle,
  FiRefreshCw,
  FiSearch,
  FiBox,
  FiGlobe,
  FiCamera,
  FiImage,
  FiUserCheck,
} from "react-icons/fi";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <FiCode />,
    skills: [
      {
        name: "Python",
        icon: <FaPython />,
        color: "#3776AB",
      },
      {
        name: "JavaScript",
        icon: <FaJs />,
        color: "#F7DF1E",
      },
      {
        name: "SQL",
        icon: <FaDatabase />,
        color: "#38BDF8",
      },
    ],
  },

  {
    title: "Frontend Development",
    icon: <FiMonitor />,
    skills: [
      {
        name: "HTML5",
        icon: <FaHtml5 />,
        color: "#E34F26",
      },
      {
        name: "CSS3",
        icon: <FaCss3Alt />,
        color: "#1572B6",
      },
      {
        name: "React JS",
        icon: <FaReact />,
        color: "#61DAFB",
      },
      {
        name: "React Router",
        icon: <FiGlobe />,
        color: "#F44250",
      },
      {
        name: "Responsive Design",
        icon: <FiMonitor />,
        color: "#A78BFA",
      },
    ],
  },

  {
    title: "Backend Development",
    icon: <FiServer />,
    skills: [
      {
        name: "Django",
        icon: <SiDjango />,
        color: "#44B78B",
      },
      {
        name: "Django REST Framework",
        icon: <FiServer />,
        color: "#EF4444",
      },
      {
        name: "REST APIs",
        icon: <FiGlobe />,
        color: "#38BDF8",
      },
      {
        name: "CRUD Operations",
        icon: <FiRefreshCw />,
        color: "#34D399",
      },
      {
        name: "Django ORM",
        icon: <FiDatabase />,
        color: "#44B78B",
      },
    ],
  },

  {
    title: "Database Management",
    icon: <FiDatabase />,
    skills: [
      {
        name: "MySQL",
        icon: <SiMysql />,
        color: "#4479A1",
      },
      {
        name: "PostgreSQL",
        icon: <SiPostgresql />,
        color: "#336791",
      },
      {
        name: "SQLite",
        icon: <SiSqlite />,
        color: "#38BDF8",
      },
      {
        name: "Database Design",
        icon: <FiDatabase />,
        color: "#A78BFA",
      },
      {
        name: "Relational Databases",
        icon: <FaDatabase />,
        color: "#FBBF24",
      },
    ],
  },

  {
    title: "AI & Machine Learning",
    icon: <FiCpu />,
    status: "Academic & Foundational Knowledge",
    skills: [
      {
        name: "TensorFlow",
        icon: <SiTensorflow />,
        color: "#FF6F00",
      },
      {
        name: "Scikit-learn",
        icon: <SiScikitlearn />,
        color: "#F7931E",
      },
      {
        name: "Machine Learning",
        icon: <FiCpu />,
        color: "#A78BFA",
      },
      {
        name: "Deep Learning",
        icon: <FiLayers />,
        color: "#F472B6",
      },
      {
        name: "CNN",
        icon: <FiActivity />,
        color: "#38BDF8",
      },
      {
        name: "AI Fundamentals",
        icon: <FiCpu />,
        color: "#34D399",
      },
    ],
  },

  {
    title: "Computer Vision",
    icon: <FiCamera />,
    status: "Academic Project Experience",
    skills: [
      {
        name: "OpenCV",
        icon: <SiOpencv />,
        color: "#5C3EE8",
      },
      {
        name: "Image Processing",
        icon: <FiImage />,
        color: "#38BDF8",
      },
      {
        name: "Face Detection",
        icon: <FiCamera />,
        color: "#F472B6",
      },
      {
        name: "Facial Recognition",
        icon: <FiUserCheck />,
        color: "#34D399",
      },
    ],
  },

  {
    title: "Data Analysis",
    icon: <FiBarChart2 />,
    skills: [
      {
        name: "NumPy",
        icon: <SiNumpy />,
        color: "#4DABCF",
      },
      {
        name: "Pandas",
        icon: <SiPandas />,
        color: "#A78BFA",
      },
      {
        name: "Microsoft Excel",
        icon: <FaFileExcel />,
        color: "#217346",
      },
      {
        name: "Data Analysis Fundamentals",
        icon: <FiBarChart2 />,
        color: "#38BDF8",
      },
    ],
  },

  {
    title: "Data Engineering",
    icon: <FiLayers />,
    status: "Currently Learning",
    learning: true,
    skills: [
      {
        name: "Data Processing",
        icon: <FiLayers />,
        color: "#38BDF8",
      },
      {
        name: "SQL Queries",
        icon: <FiTerminal />,
        color: "#34D399",
      },
      {
        name: "Data Cleaning",
        icon: <FiRefreshCw />,
        color: "#FBBF24",
      },
      {
        name: "Data Engineering Fundamentals",
        icon: <FiDatabase />,
        color: "#A78BFA",
      },
    ],
  },

  {
    title: "Developer Tools",
    icon: <FiTool />,
    skills: [
      {
        name: "Git",
        icon: <FaGitAlt />,
        color: "#F05032",
      },
      {
        name: "GitHub",
        icon: <FaGithub />,
        color: "#FFFFFF",
      },
      {
        name: "Postman",
        icon: <SiPostman />,
        color: "#FF6C37",
      },
      {
        name: "VS Code",
        icon: <FiCode />,
        color: "#007ACC",
      },
      {
        name: "Vite",
        icon: <SiVite />,
        color: "#646CFF",
      },
    ],
  },

  {
    title: "Software Engineering",
    icon: <FiBox />,
    skills: [
      {
        name: "Object-Oriented Programming",
        icon: <FiBox />,
        color: "#A78BFA",
      },
      {
        name: "Data Structures & Algorithms",
        icon: <FiGitBranch />,
        color: "#FBBF24",
      },
      {
        name: "Debugging",
        icon: <FiSearch />,
        color: "#F472B6",
      },
      {
        name: "Problem Solving",
        icon: <FiCheckCircle />,
        color: "#34D399",
      },
    ],
  },
];

/* Reusable Skill Category Component */

function SkillCategory({ category, index }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="skill-category"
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
        delay: reduceMotion ? 0 : index * 0.08,
      }}
    >

      {/* Category Header */}

      <div className="category-header">

        <div
          className="category-icon"
          aria-hidden="true"
        >
          {category.icon}
        </div>

        <div>

          <h3>{category.title}</h3>

          {category.status && (
            <span
              className="skill-status"
              style={{
                fontSize: "11px",
                color: category.learning
                  ? "#FBBF24"
                  : "var(--primary)",
                fontWeight: 500,
              }}
            >
              {category.status}
            </span>
          )}

        </div>

      </div>

      {/* Individual Skills */}

      <div className="skill-items">

        {category.skills.map((skill) => (
          <div
            className="skill-item"
            key={skill.name}
          >

            <div
              className="skill-icon"
              style={{ color: skill.color }}
              aria-hidden="true"
            >
              {skill.icon}
            </div>

            <span>{skill.name}</span>

          </div>
        ))}

      </div>

    </motion.article>
  );
}

/* Main Skills Component */

function Skills() {
  return (
    <section id="skills" className="skills">

      {/* Section Heading */}

      <div className="section-heading">

        <p>MY TECHNICAL TOOLKIT</p>

        <h2>
          Technical <span>Skills</span>
        </h2>

        <div className="heading-line"></div>

      </div>

      {/* Section Introduction */}

      <p className="skills-intro">
        A multidisciplinary technical foundation spanning
        software engineering, full stack development,
        artificial intelligence, machine learning,
        computer vision and data technologies,
        developed through academic projects,
        practical experience and continuous learning.
      </p>

      {/* Skill Categories */}

      <div className="skills-grid">

        {skillCategories.map((category, index) => (
          <SkillCategory
            key={category.title}
            category={category}
            index={index}
          />
        ))}

      </div>

    </section>
  );
}

export default Skills;