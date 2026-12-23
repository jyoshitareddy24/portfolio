import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FiGithub,
  FiExternalLink,
  FiCheckCircle,
  FiShoppingBag,
  FiShield,
  FiActivity,
  FiSun,
  FiCalendar,
} from "react-icons/fi";

const projects = [
  {
    id: 1,
    title: "Enhanced Blood Group Prediction Using Fingerprint",
    subtitle: "Machine Learning Research Project",
    category: "AI & ML",
    type: "Academic Project",
    duration: "Dec 2025 – Mar 2026",
    icon: <FiActivity />,

    description:
      "An academic machine learning project exploring fingerprint-based blood group prediction using image processing and machine learning techniques.",

    image: "/projects/bloodgroup.png",

    technologies: [
      "Python",
      "TensorFlow",
      "OpenCV",
      "Machine Learning",
      "Image Processing",
    ],

    features: [
      "Fingerprint image processing",
      "Machine learning-based classification",
      "Blood group prediction model",
      "94% reported academic model accuracy",
    ],

    github: "",
    demo: "",
  },

  {
    id: 2,
    title: "Real-Time Face Detection & Security System for ATM Machine",
    subtitle: "Computer Vision and Security System",
    category: "AI & ML",
    type: "Academic Project",
    duration: "Jun 2025 – Oct 2025",
    icon: <FiShield />,

    description:
      "A computer vision-based ATM security project that uses facial recognition and deep learning techniques to support secure user authentication.",

    image: "/projects/atmsecurity.png",

    technologies: [
      "Python",
      "OpenCV",
      "CNN",
      "Deep Learning",
      "Computer Vision",
    ],

    features: [
      "Real-time face detection",
      "CNN-based facial recognition",
      "Computer vision-based authentication",
      "ATM security application",
    ],

    github: "",
    demo: "",
  },

  {
    id: 3,
    title: "Rooted",
    subtitle: "Indian Traditional Lifestyle Store",
    category: "Frontend",
    type: "Personal Project",
    duration: "",
    icon: <FiShoppingBag />,

    description:
      "A modern e-commerce application dedicated to traditional Indian products, regional craftsmanship and sustainable lifestyles, designed to provide a user-friendly shopping experience.",

    image: "/projects/rooted.png",

    technologies: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "React Router",
      "Vite",
    ],

    features: [
      "Traditional product browsing",
      "Product details and information",
      "Shopping cart functionality",
      "Login and registration interfaces",
      "Component-based architecture",
    ],

    github: "",
    demo: "",
  },

  {
    id: 4,
    title: "AgroConnect",
    subtitle: "Agricultural Market Connectivity Platform",
    category: "Python",
    type: "Academic Project",
    duration: "Mar 2024 – Jul 2024",
    icon: <FiSun />,

    description:
      "A Python-based platform designed to connect farmers directly with consumers and retailers, improving agricultural market accessibility and supporting sustainable agricultural communities.",

    image: "/projects/agroconnect.png",

    technologies: [
      "Python",
    ],

    features: [
      "Farmer and consumer connectivity",
      "Direct farmer and retailer interaction",
      "Agricultural market accessibility",
      "Support for fair pricing and sustainable farming",
    ],

    github: "",
    demo: "",
  },
];

/* Project Filter Categories */

const categories = [
  "All Projects",
  "AI & ML",
  "Frontend",
  "Python",
  "Academic",
  "Personal",
];

/* Reusable Project Card */

function ProjectCard({ project, index }) {
  const [imageError, setImageError] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="project-card"
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 30 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : index * 0.1,
      }}
    >

      {/* Project Image */}

      <div className="project-image">

        <div className="project-placeholder">
          {project.icon}
          <span>{project.title}</span>
        </div>

        {project.image && !imageError && (
          <img
            src={project.image}
            alt={`${project.title} project screenshot`}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        )}

        <span className="project-category">
          {project.category}
        </span>

      </div>

      {/* Project Content */}

      <div className="project-content">

        {/* Project Type */}

        <div
          className="project-type"
          style={{
            color: "var(--secondary)",
            fontSize: "12px",
            textTransform: "uppercase",
            letterSpacing: "1px",
            marginBottom: "10px",
          }}
        >
          {project.type}
        </div>

        {/* Project Title */}

        <h3>{project.title}</h3>

        {/* Project Subtitle */}

        <p
          className="project-subtitle"
          style={{
            color: "var(--primary)",
            fontSize: "14px",
            fontWeight: 500,
            marginBottom: "12px",
          }}
        >
          {project.subtitle}
        </p>

        {/* Project Duration */}

        {project.duration && (
          <div
            className="project-duration"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "var(--secondary)",
              fontSize: "13px",
              marginBottom: "15px",
            }}
          >
            <FiCalendar aria-hidden="true" />
            <span>{project.duration}</span>
          </div>
        )}

        {/* Project Description */}

        <p className="project-description">
          {project.description}
        </p>

        {/* Technologies */}

        <div className="project-technologies">

          {project.technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}

        </div>

        {/* Project Features */}

        <div className="project-features">

          <h4>Key Features</h4>

          {project.features.map((feature) => (
            <div
              className="project-feature"
              key={feature}
            >
              <FiCheckCircle aria-hidden="true" />
              <span>{feature}</span>
            </div>
          ))}

        </div>

        {/* Project Links */}

        {(project.github || project.demo) && (
          <div className="project-links">

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-btn"
                aria-label={`${project.title} source code`}
              >
                <FiGithub />
                Source Code
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="demo-btn"
                aria-label={`${project.title} live demo`}
              >
                <FiExternalLink />
                Live Demo
              </a>
            )}

          </div>
        )}

      </div>

    </motion.article>
  );
}

/* Main Projects Component */

function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  /* Filter Projects */

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "All Projects") {
      return true;
    }

    if (activeCategory === "Academic") {
      return project.type === "Academic Project";
    }

    if (activeCategory === "Personal") {
      return project.type === "Personal Project";
    }

    return project.category === activeCategory;
  });

  return (
    <section id="projects" className="projects">

      {/* Section Heading */}

      <div className="section-heading">

        <p>FROM IDEAS TO APPLICATIONS</p>

        <h2>
          Featured <span>Projects</span>
        </h2>

        <div className="heading-line"></div>

      </div>

      {/* Section Introduction */}

      <p className="projects-intro">
        Explore my academic and personal projects
        across artificial intelligence, machine learning,
        computer vision, Python programming and
        web development.
      </p>

      {/* Project Filters */}

      <div
        className="project-filters"
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "25px",
        }}
      >

        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            className={`project-filter ${
              activeCategory === category ? "active" : ""
            }`}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "1px solid var(--primary)",
              background:
                activeCategory === category
                  ? "var(--primary)"
                  : "transparent",
              color:
                activeCategory === category
                  ? "var(--background)"
                  : "var(--primary)",
              fontSize: "14px",
              fontWeight: 500,
              fontFamily: "inherit",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          >
            {category}
          </button>
        ))}

      </div>

      {/* Project Count */}

      <p
        aria-live="polite"
        style={{
          textAlign: "center",
          color: "var(--secondary)",
          fontSize: "14px",
          marginBottom: "30px",
        }}
      >
        Showing {filteredProjects.length} of{" "}
        {projects.length} projects
      </p>

      {/* Projects Grid */}

      <div className="projects-grid">

        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
          />
        ))}

      </div>

      {/* GitHub Profile */}

      <div
        className="projects-github"
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "45px",
        }}
      >

        <a
          href="https://github.com/jyoshitareddy24"
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-btn"
        >
          <FiGithub />
          Visit My GitHub Profile
        </a>

      </div>

    </section>
  );
}

export default Projects;