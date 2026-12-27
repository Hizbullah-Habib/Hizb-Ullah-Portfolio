import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  FiGithub as Github,
  FiLinkedin as Linkedin,
  FiMail as Mail,
  FiArrowUpRight as ArrowUpRight,
  FiMenu as Menu,
  FiX as X,
  FiCode as Code2,
  FiMapPin as MapPin,
  FiStar as Sparkles,
} from 'react-icons/fi'
import './App.css'

const navLinks = [
  'Home',
  'About',
  'Skills',
  'Experience',
  'Projects',
  'Certifications',
  'Contact',
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        <span className="logo-icon">H</span>
        <span>Hizb<span className="accent">.</span></span>
      </a>

      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
          >
            {link}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-contact">
        Let's Talk <ArrowUpRight size={16} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero section-container" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="availability">
          <span className="status-dot"></span>
          Available for Internships & Opportunities
        </div>

        <p className="hero-greeting">HELLO, I'M</p>

        <h1>
          Hizb Ullah
          <span className="name-dot">.</span>
        </h1>

        <h2>
          Software Engineering Student
          <br />
          <span>Full-Stack & Mobile App Developer</span>
        </h2>

        <p className="hero-description">
          I build modern web and mobile applications with a focus on
          clean architecture, practical solutions, and user-friendly
          experiences. Passionate about turning ideas into real-world
          software.
        </p>

        <div className="location">
          <MapPin size={16} />
          Islamabad, Pakistan
        </div>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            View My Work <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="secondary-button">
            Contact Me
          </a>

          <a
            href="/resume.pdf"
            download="Hizb_Ullah_CV.pdf"
            className="secondary-button"
          >
            Download CV
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/Hizbullah-Habib"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github />
          </a>

          <a
            href="https://linkedin.com/in/hizb-ullah-6a1912374"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>

          <a
            href="mailto:hizbullahhabib371@gmail.com"
            aria-label="Email"
          >
            <Mail />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
      >
        <div className="visual-glow"></div>

        <div className="profile-card">
          <div className="card-top">
            <span className="card-dot"></span>
            <span className="card-dot"></span>
            <span className="card-dot"></span>
            <span className="card-label">DEVELOPER PROFILE</span>
          </div>

          <div className="profile-avatar">H</div>

          <h3>Hizb Ullah</h3>
          <p>Software Engineer in Progress</p>

          <div className="profile-divider"></div>

          <div className="profile-info">
            <div>
              <Code2 size={17} />
              <span>Building Digital Products</span>
            </div>
            <div>
              <Sparkles size={17} />
              <span>Learning & Creating</span>
            </div>
          </div>

          <div className="tech-tags">
            <span>React</span>
            <span>Flutter</span>
            <span>Firebase</span>
          </div>
        </div>

        <div className="floating-tag tag-one">React.js</div>
        <div className="floating-tag tag-two">Flutter</div>
        <div className="floating-tag tag-three">Node.js</div>
      </motion.div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="about-section section-container" id="about">
      <div className="about-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
        <p className="about-subtitle">
          A little introduction about my journey and passion for technology.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-main">
          <h3>Building Ideas Into Digital Experiences</h3>

          <p>
            I am a 7th-semester Software Engineering student at
            Sir Syed CASE Institute of Technology, Islamabad.
            I enjoy developing web and mobile applications that
            solve practical problems and provide meaningful user
            experiences.
          </p>

          <p>
            My development journey includes working with Flutter
            and Dart for cross-platform mobile applications, as
            well as React, JavaScript, Node.js and Express for
            full-stack web development.
          </p>

          <p>
            Through academic projects and virtual internships,
            I have gained practical experience with databases,
            Firebase, application architecture and software
            development workflows. I am continuously learning
            and improving my problem-solving skills.
          </p>
        </div>

        <div className="about-details">
          <div className="about-detail-card">
            <span className="detail-icon">🎓</span>
            <div>
              <h4>Education</h4>
              <p>BS Software Engineering</p>
              <small>Sir Syed CASE Institute of Technology</small>
            </div>
          </div>

          <div className="about-detail-card">
            <span className="detail-icon">💻</span>
            <div>
              <h4>Development</h4>
              <p>Full-Stack & Mobile Apps</p>
              <small>Web and Cross-Platform Development</small>
            </div>
          </div>

          <div className="about-detail-card">
            <span className="detail-icon">📍</span>
            <div>
              <h4>Location</h4>
              <p>Islamabad, Pakistan</p>
              <small>Open to Internship Opportunities</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillsSection() {
  const groups = [
    { number: "01", title: "Programming Languages", skills: ["JavaScript", "Dart", "Java", "Python", "C++", "C#"] },
    { number: "02", title: "Frontend Development", skills: ["HTML5", "CSS3", "React.js"] },
    { number: "03", title: "Backend Development", skills: ["Node.js", "Express.js", "REST APIs"] },
    { number: "04", title: "Mobile Development", skills: ["Flutter", "Dart", "Kotlin"] },
    { number: "05", title: "Databases", skills: ["MySQL", "MongoDB", "Firebase", "Firestore"] },
    { number: "06", title: "Tools & Technologies", skills: ["Git", "GitHub", "VS Code", "Android Studio", "Postman"] },
  ]

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="skills-heading">
          <span className="section-label">WHAT I WORK WITH</span>
          <h2>Technical <span>Skills</span></h2>
          <p>Technologies and tools I use to build web applications, mobile apps, and practical software solutions.</p>
        </div>

        <div className="skills-grid">
          {groups.map((group, index) => (
            <motion.div
              className="skill-card"
              key={group.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="skill-card-top">
                <span className="skill-number">{group.number}</span>
                <span className="skill-indicator">✦</span>
              </div>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.skills.map(skill => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceSection() {
  const experiences = [
    {
      type: "INTERNSHIP",
      date: "20 Nov – 20 Dec 2026",
      role: "App Development Intern",
      company: "CodeAlpha",
      description: "Completed a virtual app development internship focused on building cross-platform mobile applications and strengthening practical development skills.",
      technologies: ["Flutter", "Dart", "Firebase", "SharedPreferences", "Kotlin"],
    },
    {
      type: "INTERNSHIP",
      date: "August 2026",
      role: "Full-Stack Development Intern",
      company: "CodeAlpha",
      description: "Gained practical experience in full-stack web development, working with frontend technologies, server-side development and relational and NoSQL databases.",
      technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js", "MySQL", "MongoDB"],
    },
    {
      type: "TRAINING",
      date: "May 2026 · 20 Training Hours",
      role: "AWS Academy Graduate – Cloud Foundations",
      company: "AWS Academy",
      description: "Completed foundational cloud training covering core cloud computing concepts and AWS services.",
      technologies: ["Cloud Computing", "AWS", "Cloud Infrastructure"],
    },
  ]

  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        <div className="experience-heading">
          <span className="section-label">MY PROFESSIONAL JOURNEY</span>
          <h2>Experience & <span>Training</span></h2>
          <p>
            My internships and professional learning experiences
            that have helped me grow as a software developer.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((item, index) => (
            <motion.div
              className="experience-card"
              key={item.role}
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <div className="experience-marker">
                <span></span>
              </div>

              <div className="experience-content">
                <div className="experience-top">
                  <span className="experience-type">{item.type}</span>
                  <span className="experience-date">{item.date}</span>
                </div>

                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p className="experience-description">{item.description}</p>

                <div className="experience-tags">
                  {item.technologies.map(tech => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectsSection() {
  const projects = [
    {
      name: "Earnova",
      category: "Mobile Application",
      description: "A student-focused project marketplace featuring client, student and admin workflows, skill matching and Firebase-powered services.",
      tech: ["Flutter", "Dart", "Firebase", "MVVM"],
      github: "https://github.com/Hizbullah-Habib/earnova-flutter",
      featured: true,
      images: [
        "/images/projects/earnova/login.png",
        "/images/projects/earnova/login.png",
        "/images/projects/earnova/project-details.png",
        "/images/projects/earnova/student-profile.png",
      ],
    },
    {
      name: "Project Management Tool",
      category: "Full-Stack Web Application",
      description: "A full-stack project management platform with user authentication, Kanban-based task organization and collaborative inline comments.",
      tech: ["React", "Node.js", "Express.js", "MySQL"],
      github: "https://github.com/Hizbullah-Habib/CodeAlpha_ProjectManagementTool",
    },
    {
      name: "E-Commerce Store",
      category: "Web Application",
      description: "A full-stack e-commerce application built with Node.js, Express and MySQL, demonstrating server-side development and database integration.",
      tech: ["Node.js", "Express.js", "MySQL", "JavaScript"],
      github: "https://github.com/Hizbullah-Habib/CodeAlpha_EcommerceStore",
    },
    {
      name: "FitPulse",
      category: "Mobile Application",
      description: "A fitness tracking application with daily step and calorie goals, workout logging, weekly activity charts and locally stored data.",
      tech: ["Flutter", "Dart", "SharedPreferences"],
      github: "https://github.com/Hizbullah-Habib/CodeAlpha_FitnessTrackerApp",
    },
    {
      name: "Flashcard Quiz App",
      category: "Mobile Application",
      description: "An interactive flashcard learning application featuring card navigation and local create, read, update and delete operations.",
      tech: ["Flutter", "Dart", "SharedPreferences"],
      github: "https://github.com/Hizbullah-Habib/CodeAlpha_FlashcardQuizApp",
    },
    {
      name: "Social Media App",
      category: "Full-Stack Web Application",
      description: "A full-stack social media application supporting user authentication, post management and comment-based interactions.",
      tech: ["JavaScript", "Node.js", "Express.js", "MySQL"],
      github: "https://github.com/Hizbullah-Habib/CodeAlpha_SocialMediaApp",
    },
  ]

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="projects-heading">
          <span className="section-label">SOME THINGS I'VE BUILT</span>
          <h2>Featured <span>Projects</span></h2>
          <p>
            A selection of academic, personal and internship projects
            demonstrating my development experience.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card ${project.featured ? "project-featured" : ""}`}
              key={project.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
            >
              <div className={`project-visual ${project.featured ? "project-visual-gallery" : ""}`}>
                {project.featured ? (
                  <div className="earnova-gallery">
                    <img
                      src="/images/projects/earnova/login.png"
                      alt="Earnova login screen interface"
                    />
                  </div>
                ) : (
                  <span className="project-visual-icon">{"</>"}</span>
                )}
              </div>
              {project.featured && (
                <div className="project-featured-meta">
                  <span className="featured-label">FEATURED PROJECT</span>
                  <span className="featured-meta-text">Earnova · Mobile Application</span>
                </div>
              )}

              <div className="project-content">
                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tech.map(tech => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Github size={17} />
                    <span>Source Code</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function CertificationsSection() {
  const certifications = [
    {
      title: "AWS Academy Graduate – Cloud Foundations",
      issuer: "AWS Academy",
      date: "May 2026",
      detail: "20 hours of training in cloud computing fundamentals and AWS services.",
      type: "CLOUD TRAINING",
    },
    {
      title: "App Development Virtual Internship",
      issuer: "CodeAlpha",
      date: "November – December 2026",
      detail: "Practical experience in cross-platform mobile application development.",
      type: "INTERNSHIP CERTIFICATE",
    },
    {
      title: "Full-Stack Development Virtual Internship",
      issuer: "CodeAlpha",
      date: "August 2026",
      detail: "Experience with frontend, backend and database technologies.",
      type: "INTERNSHIP CERTIFICATE",
    },
    {
      title: "Machine Learning & Data Analytics",
      issuer: "CloudSphereX",
      date: "2026",
      detail: "Three-month learning program with a five-day workshop.",
      type: "TRAINING PROGRAM",
    },
    {
      title: "Career Building Webinar",
      issuer: "CloudSphereX · TeleNest Co.",
      date: "April 2026",
      detail: "Professional career development and industry insights.",
      type: "WEBINAR",
    },
  ]

  return (
    <section id="certifications" className="certifications-section">
      <div className="section-container">
        <div className="certifications-heading">
          <span className="section-label">LEARNING & DEVELOPMENT</span>
          <h2>Certifications & <span>Achievements</span></h2>
          <p>
            Training programs, internships and learning experiences
            contributing to my professional growth.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((item, index) => (
            <motion.div
              className="certification-card"
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <div className="certification-icon">✧</div>
              <span className="certification-type">{item.type}</span>
              <h3>{item.title}</h3>
              <h4>{item.issuer}</h4>
              <p>{item.detail}</p>
              <div className="certification-date">{item.date}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState({ type: "", message: "" })

  const contacts = [
    {
      label: "Email",
      value: "hizbullahhabib371@gmail.com",
      detail: "Send me an email",
      link: "mailto:hizbullahhabib371@gmail.com",
      icon: "✉",
    },
    {
      label: "Phone",
      value: "+92 316 0531266",
      detail: "Let's have a conversation",
      link: "tel:+923160531266",
      icon: "☎",
    },
    {
      label: "LinkedIn",
      value: "Connect professionally",
      detail: "Visit my LinkedIn profile",
      link: "https://linkedin.com/in/hizb-ullah-6a1912374",
      icon: "in",
    },
    {
      label: "GitHub",
      value: "Explore my repositories",
      detail: "View my development work",
      link: "https://github.com/Hizbullah-Habib",
      icon: "⌘",
    },
  ]

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (sending) return

    const form = event.currentTarget
    const formData = new FormData(form)

    const templateParams = {
      name: formData.get("name").trim(),
      email: formData.get("email").trim(),
      message: formData.get("message").trim(),
      time: new Date().toLocaleString(),
    }

    setSending(true)
    setStatus({ type: "", message: "" })

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )

      setStatus({
        type: "success",
        message: "Your message has been sent successfully. Thank you for reaching out!",
      })

      form.reset()
    } catch (error) {
      console.error("EmailJS error:", error?.status, error?.text, error)

      setStatus({
        type: "error",
        message: "Unable to send your message right now. Please try again or contact me directly by email.",
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">GET IN TOUCH</span>
          <h2>Let's Build Something <span>Together</span></h2>
          <p>
            I'm open to internship opportunities, collaboration
            and connecting with people who are passionate about technology.
          </p>
          <a className="contact-main-button" href="mailto:hizbullahhabib371@gmail.com">
            <Mail size={18} />
            Say Hello
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <div className="contact-form-wrapper">
          <div className="contact-form-heading">
            <h3>Send Me a Message</h3>
            <p>Have a project or opportunity in mind? I'd love to hear from you.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  minLength="2"
                  maxLength="100"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  maxLength="150"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about your project or opportunity..."
                rows="6"
                minLength="10"
                maxLength="4000"
                required
              />
            </div>

            {status.message && (
              <div
                className={`contact-status ${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </div>
            )}

            <button
              className="contact-submit-button"
              type="submit"
              disabled={sending}
            >
              {sending ? "Sending Message..." : "Send Message"}
              <ArrowUpRight size={17} />
            </button>
          </form>
        </div>

        <div className="contact-grid">
          {contacts.map((item, index) => (
            <motion.a
              className="contact-card"
              href={item.link}
              key={item.label}
              target={item.label === "LinkedIn" || item.label === "GitHub" ? "_blank" : undefined}
              rel={item.label === "LinkedIn" || item.label === "GitHub" ? "noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <span className="contact-icon">{item.icon}</span>
              <div>
                <h3>{item.label}</h3>
                <p>{item.value}</p>
                <small>{item.detail}</small>
              </div>
              <ArrowUpRight className="contact-arrow" size={18} />
            </motion.a>
          ))}
        </div>

        <div className="contact-bottom">
          <span>Based in Islamabad, Pakistan</span>
          <span>Open to opportunities worldwide</span>
        </div>
      </div>
    </section>
  )
}
function PlaceholderSection({ id, title }) {
  return (
    <section id={id} className="placeholder-section section-container">
      <p className="section-label">MORE ABOUT MY JOURNEY</p>
      <h2>{title}</h2>
      <p>Content coming soon.</p>
    </section>
  )
}

function App() {
  return (
    <>
      <div className="background-glow glow-left"></div>
      <div className="background-glow glow-right"></div>

      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <a href="#home" className="footer-brand">
            Hizb<span>.</span>
          </a>

          <p>
            © {new Date().getFullYear()} Hizb Ullah.
            Crafted with React & passion.
          </p>

          <div className="footer-links">
            <a
              href="https://github.com/Hizbullah-Habib"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>

            <a
              href="https://linkedin.com/in/hizb-ullah-6a1912374"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>

            <a href="#home" className="back-to-top">
              Back to Top <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App



















