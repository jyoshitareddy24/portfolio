import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FiMail,
  FiLinkedin,
  FiGithub,
  FiMapPin,
  FiSend,
  FiInfo,
  FiHome,
  FiBriefcase,
  FiDownload,
  FiExternalLink,
} from "react-icons/fi";

const email = "jyoshitareddy24@gmail.com";

const contactDetails = [
  {
    icon: <FiMail />,
    title: "Email",
    value: email,
    link: `mailto:${email}`,
  },

  {
    icon: <FiLinkedin />,
    title: "LinkedIn",
    value: "Connect with me",
    link: "https://www.linkedin.com/in/jyoshita-reddy",
  },

  {
    icon: <FiGithub />,
    title: "GitHub",
    value: "jyoshitareddy24",
    link: "https://www.github.com/jyoshitareddy24",
  },

  {
    icon: <FiMapPin />,
    title: "Current Location",
    value: "Hyderabad, Telangana, India",
    link: null,
  },

  {
    icon: <FiHome />,
    title: "Hometown",
    value: "Adilabad, Telangana, India",
    link: null,
  },
];

const careerInterests = [
  "Software Engineer",
  "Full Stack Developer",
  "Python Developer",
  "React Developer",
  "SQL Developer",
  "AI Engineer",
  "ML Engineer",
  "Data Engineer",
];

function Contact() {
  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  /* Handle Form Input Changes */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
    setError("");
  };

  /* Handle Form Submission */

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const senderEmail = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    /* Validate Empty Fields */

    if (!name || !senderEmail || !subject || !message) {
      setError("Please complete all the required fields.");
      return;
    }

    /* Validate Email Address */

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(senderEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    /* Prepare Email Draft */

    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(
      `Hello Jyoshita,\n\n` +
      `${message}\n\n` +
      `Regards,\n${name}\n` +
      `Email: ${senderEmail}`
    );

    /* Open Default Email Application */

    window.location.href =
      `mailto:${email}?subject=${emailSubject}&body=${emailBody}`;

    setSubmitted(true);
    setError("");
  };

  return (
    <section id="contact" className="contact">

      {/* Section Heading */}

      <div className="section-heading">

        <p>LET'S CONNECT</p>

        <h2>
          Get In <span>Touch</span>
        </h2>

        <div className="heading-line"></div>

      </div>

      {/* Section Introduction */}

      <p
        className="contact-intro"
        style={{
          textAlign: "center",
          color: "var(--secondary)",
          maxWidth: "750px",
          margin: "0 auto 45px",
          lineHeight: 1.8,
        }}
      >
        Open to exciting career opportunities,
        professional connections and meaningful
        collaborations. Let's connect and explore
        how we can work together.
      </p>

      <div className="contact-container">

        {/* Left Side - Contact Information */}

        <motion.div
          className="contact-info"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, x: -30 }
          }
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
        >

          <h3>Let's Work Together</h3>

          <p className="contact-description">
            I am an aspiring software engineer with
            interests in full stack development,
            artificial intelligence, machine learning,
            Python programming and data technologies.

            I am currently seeking entry-level
            opportunities where I can apply my skills,
            contribute to meaningful projects and
            continue growing as a technology professional.
          </p>

          {/* Availability */}

          <div className="availability">

            <span
              className="status-dot"
              aria-hidden="true"
            ></span>

            Open to Full-Time Opportunities

          </div>

          {/* Contact Details */}

          <div className="contact-details">

            {contactDetails.map((item) => (
              <div
                className="contact-item"
                key={item.title}
              >

                <div
                  className="contact-icon"
                  aria-hidden="true"
                >
                  {item.icon}
                </div>

                <div>

                  <h4>{item.title}</h4>

                  {item.link ? (
                    <a
                      href={item.link}
                      target={
                        item.title === "Email"
                          ? "_self"
                          : "_blank"
                      }
                      rel={
                        item.title === "Email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      style={{
                        overflowWrap: "anywhere",
                      }}
                    >
                      {item.value}

                      {item.title !== "Email" && (
                        <FiExternalLink
                          aria-hidden="true"
                          style={{
                            marginLeft: "6px",
                            fontSize: "12px",
                          }}
                        />
                      )}

                    </a>
                  ) : (
                    <p>{item.value}</p>
                  )}

                </div>

              </div>
            ))}

          </div>

          {/* Career Interests */}

          <div
            className="contact-career-interests"
            style={{
              marginTop: "30px",
            }}
          >

            <h4
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "15px",
              }}
            >
              <FiBriefcase
                aria-hidden="true"
                style={{
                  color: "var(--primary)",
                }}
              />

              Career Interests

            </h4>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
              }}
            >

              {careerInterests.map((role) => (
                <span
                  key={role}
                  className="career-interest-tag"
                  style={{
                    background: "rgba(56, 189, 248, 0.08)",
                    border: "1px solid rgba(56, 189, 248, 0.2)",
                    color: "var(--primary)",
                    padding: "7px 12px",
                    borderRadius: "6px",
                    fontSize: "12px",
                  }}
                >
                  {role}
                </span>
              ))}

            </div>

          </div>

          {/* Download Resume */}

          <div
            className="contact-resume"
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

        </motion.div>

        {/* Right Side - Contact Form */}

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, x: 30 }
          }
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
        >

          <h3>Send a Message</h3>

          <p
            style={{
              color: "var(--secondary)",
              fontSize: "14px",
              lineHeight: 1.7,
              marginBottom: "25px",
            }}
          >
            Have a job opportunity, project idea or
            collaboration in mind? Feel free to reach out.
          </p>

          {/* Name and Email */}

          <div className="form-row">

            <div className="form-group">

              <label htmlFor="contact-name">
                Your Name *
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                maxLength={100}
                required
              />

            </div>

            <div className="form-group">

              <label htmlFor="contact-email">
                Your Email *
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                maxLength={254}
                required
              />

            </div>

          </div>

          {/* Subject */}

          <div className="form-group">

            <label htmlFor="contact-subject">
              Subject *
            </label>

            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Job opportunity / Collaboration"
              value={formData.subject}
              onChange={handleChange}
              maxLength={150}
              required
            />

          </div>

          {/* Message */}

          <div className="form-group">

            <label htmlFor="contact-message">
              Message *
            </label>

            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message here..."
              rows={7}
              value={formData.message}
              onChange={handleChange}
              maxLength={1500}
              required
            />

            <span
              style={{
                display: "block",
                textAlign: "right",
                color: "var(--secondary)",
                fontSize: "12px",
                marginTop: "6px",
              }}
            >
              {formData.message.length} / 1500
            </span>

          </div>

          {/* Validation Error */}

          {error && (
            <div
              className="form-error"
              role="alert"
              style={{
                color: "#F87171",
                background: "rgba(248, 113, 113, 0.08)",
                border: "1px solid rgba(248, 113, 113, 0.25)",
                padding: "12px",
                borderRadius: "8px",
                fontSize: "13px",
                marginBottom: "15px",
              }}
            >
              {error}
            </div>
          )}

          {/* Submit Button */}

          <button
            type="submit"
            className="send-btn"
          >
            <FiSend aria-hidden="true" />
            Open Email Draft
          </button>

          {/* Email Draft Information */}

          {submitted && (
            <div
              className="form-success"
              role="status"
            >

              <FiInfo aria-hidden="true" />

              <span>
                Complete and send the message from your
                email application. If it did not open,
                contact me directly at {email}.
              </span>

            </div>
          )}

          {/* Form Information */}

          <p
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "8px",
              color: "var(--secondary)",
              fontSize: "12px",
              lineHeight: 1.7,
              marginTop: "18px",
            }}
          >

            <FiInfo
              aria-hidden="true"
              style={{
                flexShrink: 0,
                marginTop: "3px",
              }}
            />

            This form opens your default email application
            with a prefilled message. No information is
            stored by this portfolio.

          </p>

        </motion.form>

      </div>

    </section>
  );
}

export default Contact;
