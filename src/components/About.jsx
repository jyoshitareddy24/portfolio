import { motion, useReducedMotion } from "framer-motion";

import {
  FiCode,
  FiBookOpen,
  FiTarget,
  FiMapPin,
  FiUser,
  FiBriefcase,
  FiCpu,
  FiDatabase,
  FiLayers,
} from "react-icons/fi";

function About() {
  const reduceMotion = useReducedMotion();

  const details = [
    {
      icon: <FiUser />,
      label: "Name",
      value: "Addi Jyoshita",
    },
    {
      icon: <FiMapPin />,
      label: "Location",
      value: "Hyderabad, India",
    },
    {
      icon: <FiBookOpen />,
      label: "Education",
      value: "B.Tech - Information Technology",
    },
    {
      icon: <FiBriefcase />,
      label: "Availability",
      value: "Open to Work",
    },
  ];

  const interests = [
    {
      icon: <FiCode />,
      title: "Software Engineering",
      description:
        "Developing efficient, maintainable and reliable software solutions using programming and software engineering principles.",
    },
    {
      icon: <FiLayers />,
      title: "Full Stack Development",
      description:
        "Building responsive web applications using React, Django, REST APIs and database technologies.",
    },
    {
      icon: <FiCpu />,
      title: "Artificial Intelligence & ML",
      description:
        "Exploring machine learning, intelligent systems and their applications in solving real-world problems.",
    },
    {
      icon: <FiDatabase />,
      title: "Data & Database Engineering",
      description:
        "Interested in database management, SQL, data processing and developing data-driven solutions.",
    },
    {
      icon: <FiTarget />,
      title: "Problem Solving",
      description:
        "Applying logical thinking, analytical skills and programming concepts to solve technical challenges.",
    },
    {
      icon: <FiBookOpen />,
      title: "Continuous Learning",
      description:
        "Continuously improving technical skills, exploring emerging technologies and learning industry best practices.",
    },
  ];

  return (
    <section id="about" className="about">

      {/* Section Heading */}

      <div className="section-heading">
        <p>GET TO KNOW ME</p>

        <h2>
          About <span>Me</span>
        </h2>

        <div className="heading-line"></div>
      </div>

      <div className="about-container">

        {/* Professional Introduction */}

        <motion.div
          className="about-content"
          initial={
            reduceMotion ? false : { opacity: 0, x: -40 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
        >

          <h3>
            I'm Jyoshita, an aspiring Software Engineer.
          </h3>

          <p>
            I am a motivated Information Technology graduate
            with a B.Tech CGPA of 8.94 and a strong interest
            in software engineering, full stack development,
            artificial intelligence, machine learning and
            data engineering.
          </p>

          <p>
            My technical foundation includes Python,
            JavaScript, React, Django, SQL, REST APIs
            and database management. Through academic
            and personal projects, I have gained practical
            experience in developing web applications,
            designing user interfaces and implementing
            backend functionality.
          </p>

          <p>
            I enjoy understanding how technologies work,
            solving programming challenges and transforming
            ideas into practical software solutions. I am
            particularly interested in exploring intelligent
            systems and data-driven applications.
          </p>

          <p>
            My career objective is to join an innovative
            and collaborative organization where I can
            apply my technical knowledge, contribute to
            meaningful projects and continuously grow
            as a technology professional.
          </p>

          {/* Personal Information */}

          <div className="personal-details">

            {details.map((detail) => (
              <div
                className="detail-item"
                key={detail.label}
              >
                <div className="detail-icon">
                  {detail.icon}
                </div>

                <div>
                  <p>{detail.label}</p>
                  <h4>{detail.value}</h4>
                </div>
              </div>
            ))}

          </div>

        </motion.div>

        {/* Professional Interests */}

        <motion.div
          className="about-interests"
          initial={
            reduceMotion ? false : { opacity: 0, x: 40 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
          style={{
            display: "grid",
            gap: "16px",
          }}
        >

          {interests.map((interest) => (
            <div
              className="interest-card"
              key={interest.title}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "18px",
                padding: "20px",
              }}
            >

              <div className="interest-icon">
                {interest.icon}
              </div>

              <div>
                <h3>{interest.title}</h3>
                <p>{interest.description}</p>
              </div>

            </div>
          ))}

        </motion.div>

      </div>
    </section>
  );
}

export default About;