import { useState } from 'react'
import { motion } from 'framer-motion'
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

const CURRENT_YEAR = new Date().getFullYear()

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

      <div id="mobile-navigation" className={`nav-links ${menuOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
          >
            {link}
          </a>
        ))}
        <a
          href="#contact"
          className="mobile-nav-contact"
          onClick={() => setMenuOpen(false)}
        >
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </div>

      <a href="#contact" className="nav-contact">
        Let's Talk <ArrowUpRight size={16} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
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
          <span>Full-Stack & Mobile Developer</span>
        </h2>

        <p className="hero-description">
  I build modern web and mobile applications using React and Flutter,
  while expanding my knowledge of Cloud Computing, Machine Learning
  and Data Analytics. I enjoy turning practical ideas into useful
  digital experiences through continuous learning and development.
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
            <span>React.js</span>
            <span>Flutter</span>
            <span>Dart</span>
            <span>Node.js</span>
            <span>Firebase</span>
            <span>AWS</span>
            <span>Python</span>
            <span>Machine Learning</span>
            <span>Power BI</span>
            <span>Data Analytics</span>
          </div>
        </div>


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
    Sir Syed CASE Institute of Technology, Islamabad,
    passionate about developing practical web and mobile
    applications that deliver meaningful user experiences.
  </p>

  <p>
    My development experience includes cross-platform mobile
    development with Flutter and Dart, alongside full-stack
    web development using React, JavaScript, Node.js and Express.js.
  </p>

  <p>
    Beyond application development, I am expanding my knowledge
    of Cloud Computing, Machine Learning and Data Analytics through
    structured training, including AWS Academy Cloud Foundations
    and a Machine Learning and Data Analytics program.
  </p>

  <p>
    Through academic projects and virtual internships, I have
    developed practical experience with databases, Firebase,
    application architecture and modern software development
    workflows. I am continuously improving my technical and
    problem-solving skills.
  </p>
</div>

<div className="about-details">
          <div className="about-detail-card">
            <span className="detail-icon">??</span>
            <div>
              <h4>Education</h4>
              <p>BS Software Engineering</p>
              <small>Sir Syed CASE Institute of Technology</small>
            </div>
          </div>

          <div className="about-detail-card">
            <span className="detail-icon">??</span>
            <div>
              <h4>Development</h4>
              <p>Full-Stack & Mobile Apps</p>
              <small>Web and Cross-Platform Development</small>
            </div>
          </div>

          <div className="about-detail-card">
            <span className="detail-icon">??</span>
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
    { number: "06", title: "Cloud Computing", skills: ["AWS Cloud Foundations", "Cloud Computing Concepts", "AWS Services Fundamentals"] },
    { number: "07", title: "Machine Learning", skills: ["Machine Learning Fundamentals", "Python", "Google Colab", "RapidMiner", "Weka"] },
    { number: "08", title: "Data Analytics & Visualization", skills: ["Power BI", "Tableau", "Data Visualization"] },
    { number: "09", title: "Development Tools", skills: ["Git", "GitHub", "VS Code", "Android Studio", "Postman"] },
  ]

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="skills-heading">
          <span className="section-label">WHAT I WORK WITH</span>
          <h2>Technical <span>Skills</span></h2>
          <p>Technologies I use in application development, alongside tools and concepts I am exploring in cloud computing, machine learning and data analytics.</p>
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
                <span className="skill-indicator">?</span>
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
    {
      type: "TRAINING",
      date: "2026 · 3-month program + 5-day workshop",
      role: "Machine Learning & Data Analytics Program",
      company: "CloudSphereX",
      description: "Completed a structured learning program covering introductory machine learning and data analytics concepts.",
      technologies: ["Machine Learning", "Data Analytics", "Python", "Power BI"],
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
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      name: "Earnova",
      category: "Mobile Application",
      description: "A student-focused project marketplace connecting clients with student talent through role-based workflows and skill matching.",
      tech: ["Flutter", "Dart", "Firebase", "MVVM"],
      github: "https://github.com/Hizbullah-Habib/earnova-flutter",
      featured: true,
      image: "/images/projects/earnova/login.png",
      gallery: [
        { src: "/images/projects/earnova/login.png", alt: "Earnova login interface" },
        { src: "/images/projects/earnova/project-details.png", alt: "Earnova project details" },
        { src: "/images/projects/earnova/student-dashboard.png", alt: "Earnova student dashboard" },
        { src: "/images/projects/earnova/student-profile.png", alt: "Earnova student profile" },
      ],
      overview: "Earnova is a student-focused project marketplace concept built to connect clients who need project work with students looking to apply their technical skills.",
      problem: "Students need opportunities to gain practical experience, while clients need a way to discover emerging talent and communicate project requirements.",
      solution: "A cross-platform mobile application bringing client, student and admin workflows together, supported by Firebase services and a local skill-matching engine.",
      features: [
        "Role-based client, student and admin workflows.",
        "Local skill-matching engine.",
        "Firebase-powered authentication and database workflows.",
        "Account deletion workflow.",
        "Android App Bundle release preparation and policy documentation.",
      ],
      architecture: "Flutter and Dart with an MVVM-style project structure and Firebase-powered services.",
      testing: "11 passing unit tests.",
    },
    {
      name: "Project Management Tool",
      category: "Full-Stack Web Application",
      description: "A collaborative project management platform with authentication, Kanban task tracking and inline comments.",
      tech: ["React", "Node.js", "Express.js", "MySQL"],
      github: "https://github.com/Hizbullah-Habib/CodeAlpha_ProjectManagementTool",
      overview: "A full-stack project management application designed to organize project tasks and support collaboration.",
      problem: "Project work can become difficult to organize when tasks, progress and team discussions are spread across different places.",
      solution: "A web application combining task organization with collaborative project workflows.",
      features: [
        "User authentication.",
        "Kanban-based task tracking.",
        "Inline task comments.",
        "React-based frontend.",
        "Node.js and Express backend with MySQL.",
      ],
      architecture: "React frontend connected to a Node.js and Express backend with MySQL data storage.",
    },
    {
      name: "E-Commerce Store",
      category: "Web Application",
      description: "A full-stack e-commerce application demonstrating server-side development and relational database integration.",
      tech: ["Node.js", "Express.js", "MySQL", "JavaScript"],
      github: "https://github.com/Hizbullah-Habib/CodeAlpha_EcommerceStore",
      overview: "A web-based e-commerce project built to practice full-stack development and database-driven application workflows.",
      problem: "An online store needs a frontend experience supported by server-side application logic and structured data storage.",
      solution: "A full-stack application using JavaScript, Express and MySQL.",
      features: [
        "Server-side application development.",
        "Express.js backend.",
        "MySQL database integration.",
        "Frontend built with HTML, CSS and JavaScript.",
      ],
      architecture: "HTML, CSS and JavaScript frontend with Node.js, Express.js and MySQL.",
    },
    {
      name: "FitPulse",
      category: "Mobile Application",
      description: "A fitness tracker featuring daily activity goals, workout logging, weekly charts and locally stored data.",
      tech: ["Flutter", "Dart", "SharedPreferences"],
      github: "https://github.com/Hizbullah-Habib/CodeAlpha_FitnessTrackerApp",
      overview: "FitPulse is a cross-platform fitness tracking application focused on personal activity monitoring.",
      problem: "Users need a convenient way to keep track of everyday fitness goals and workout activity.",
      solution: "A mobile application that brings daily goals, workout logging and weekly activity summaries together.",
      features: [
        "Daily step goals.",
        "Daily calorie goals.",
        "Workout logging.",
        "Weekly activity charts.",
        "Local data persistence with SharedPreferences.",
      ],
      architecture: "Flutter and Dart mobile application with local persistence using SharedPreferences.",
    },
    {
      name: "Flashcard Quiz App",
      category: "Mobile Application",
      description: "An interactive learning application with flashcard navigation and local create, read, update and delete operations.",
      tech: ["Flutter", "Dart", "SharedPreferences"],
      github: "https://github.com/Hizbullah-Habib/CodeAlpha_FlashcardQuizApp",
      overview: "A mobile flashcard application designed to support simple and interactive learning.",
      problem: "Learners need a straightforward way to review question-and-answer cards and manage their learning content.",
      solution: "An interactive flashcard interface with sequential navigation and local data management.",
      features: [
        "Interactive flashcard flipping.",
        "Sequential card navigation.",
        "Local create, read, update and delete operations.",
        "Persistent local data storage.",
      ],
      architecture: "Flutter and Dart with SharedPreferences for local persistence.",
    },
    {
      name: "Social Media App",
      category: "Full-Stack Web Application",
      description: "A full-stack social application supporting user authentication, posts and comment-based interactions.",
      tech: ["JavaScript", "Node.js", "Express.js", "MySQL"],
      github: "https://github.com/Hizbullah-Habib/CodeAlpha_SocialMediaApp",
      overview: "A full-stack social media project focused on account-based interaction and user-generated content.",
      problem: "Social applications need a way for users to manage accounts and interact through shared content.",
      solution: "A web application built around authentication, post management and comments.",
      features: [
        "User authentication.",
        "Post management.",
        "Comment-based interactions.",
        "Node.js and Express backend.",
        "MySQL database integration.",
      ],
      architecture: "JavaScript application using Node.js, Express.js and MySQL.",
    },
    {
      name: "Executive Sales Dashboard",
      category: "Data Analytics Dashboard",
      description: "A Power BI dashboard project focused on presenting executive sales information through visual reporting.",
      tech: ["Power BI", "Data Analytics", "Data Visualization"],
      github: null,
      overview: "An executive sales dashboard developed using Power BI to present sales information in a visual reporting format.",
      problem: "Business information can be difficult to review when it is presented without a clear visual reporting structure.",
      solution: "A Power BI dashboard project focused on organizing sales information for executive-level review.",
      features: [
        "Executive-oriented sales reporting.",
        "Visual presentation of sales information.",
        "Power BI dashboard development.",
      ],
      architecture: "Power BI-based data visualization and reporting.",
    },
  ]

  if (selectedProject) {
    const project = selectedProject

    return (
      <section id="projects" className="projects-section project-detail-section">
        <div className="section-container">
          <button
            className="detail-back-button"
            onClick={() => {
              setSelectedProject(null)
              window.setTimeout(() => {
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }, 50)
            }}
          >
            ? Back to Projects
          </button>

          <motion.div
            className="project-detail"
            key={project.name}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="detail-hero">
              <span className="section-label">PROJECT CASE STUDY</span>
              <p className="detail-category">{project.category}</p>
              <h2>{project.name}<span>.</span></h2>
              <p className="detail-description">{project.description}</p>
              <div className="detail-tech">
                {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
              </div>
            </div>

            {project.gallery && (
              <div className="detail-gallery">
                {project.gallery.map((image) => (
                  <figure key={image.src}>
                    <img src={image.src} alt={image.alt} loading="lazy" />
                    <figcaption>{image.alt}</figcaption>
                  </figure>
                ))}
              </div>
            )}

            <div className="detail-content-grid">
              <article className="detail-main-content">
                <div className="detail-block">
                  <span>01 / OVERVIEW</span>
                  <h3>Project Overview</h3>
                  <p>{project.overview}</p>
                </div>

                <div className="detail-block">
                  <span>02 / CHALLENGE</span>
                  <h3>Problem Statement</h3>
                  <p>{project.problem}</p>
                </div>

                <div className="detail-block">
                  <span>03 / APPROACH</span>
                  <h3>Solution</h3>
                  <p>{project.solution}</p>
                </div>

                <div className="detail-block">
                  <span>04 / IMPLEMENTATION</span>
                  <h3>Key Features</h3>
                  <ul>
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="detail-block">
                  <span>05 / ENGINEERING</span>
                  <h3>Technology & Architecture</h3>
                  <p>{project.architecture}</p>
                </div>

                {project.testing && (
                  <div className="detail-block detail-testing">
                    <span>06 / QUALITY</span>
                    <h3>Testing & Quality</h3>
                    <p>{project.testing}</p>
                  </div>
                )}
              </article>

              <aside className="detail-sidebar">
                <div className="detail-sidebar-card">
                  <span className="detail-sidebar-label">PROJECT</span>
                  <h4>{project.name}</h4>
                  <div className="detail-sidebar-divider"></div>
                  <span className="detail-sidebar-label">CATEGORY</span>
                  <p>{project.category}</p>
                  <div className="detail-sidebar-divider"></div>
                  <span className="detail-sidebar-label">TECHNOLOGIES</span>
                  <div className="detail-sidebar-tech">
                    {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="detail-github-button">
                      <Github size={17} /> View Source Code <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </aside>
            </div>

            {project.github && (
              <div className="detail-bottom">
                <div>
                  <span className="section-label">EXPLORE THE CODE</span>
                  <h3>Interested in the implementation?</h3>
                  <p>Visit the project repository to explore its source code.</p>
                </div>
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub Repository <ArrowUpRight size={17} />
                </a>
              </div>
            )}

            <button
              className="detail-back-button detail-bottom-back"
              onClick={() => setSelectedProject(null)}
            >
              ? Back to All Projects
            </button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="projects-heading">
          <span className="section-label">SOME THINGS I'VE BUILT</span>
          <h2>Selected <span>Projects</span></h2>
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
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
            >
              <button
                className={`project-visual ${project.featured ? "project-visual-gallery" : "project-placeholder"}`}
                onClick={() => setSelectedProject(project)}
                aria-label={`View ${project.name} case study`}
              >
                {project.featured ? (
                  <img src={project.image} alt="Earnova application preview" loading="lazy" />
                ) : (
                  <span className="project-visual-icon">{"</>"}</span>
                )}
                {project.featured && <span className="featured-label">FEATURED PROJECT</span>}
                <span className="project-image-overlay">Explore Project <ArrowUpRight size={17} /></span>
              </button>

              <div className="project-content">
                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Github size={17} /> Source Code <ArrowUpRight size={15} />
                    </a>
                  )}
                  <button
                    className="case-study-button"
                    onClick={() => setSelectedProject(project)}
                  >
                    Case Study <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="projects-bottom-note">
          <span>MORE PROJECTS & EXPERIMENTS</span>
          <a href="https://github.com/Hizbullah-Habib" target="_blank" rel="noreferrer">
            Explore my GitHub profile <ArrowUpRight size={16} />
          </a>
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
              <div className="certification-icon">?</div>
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
      icon: "?",
    },
    {
      label: "Phone",
      value: "+92 316 0531266",
      detail: "Let's have a conversation",
      link: "tel:+923160531266",
      icon: "?",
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
      icon: "?",
    },
  ]

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (sending) return

    const form = event.currentTarget
    const formData = new FormData(form)

    const payload = {
      name: formData.get("name").trim(),
      email: formData.get("email").trim(),
      subject: formData.get("subject").trim(),
      message: formData.get("message").trim(),
      website: formData.get("website")?.trim() || "",
    }

    setSending(true)
    setStatus({ type: "", message: "" })

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/v1/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || "Unable to send your message.")
      }

      setStatus({
        type: "success",
        message: "Your message has been sent successfully. Thank you for reaching out!",
      })

      form.reset()
    } catch (error) {
      console.error("Contact form error:", error)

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
            <input
              type="text"
              name="website"
              tabIndex="-1"
              autoComplete="off"
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "-10000px",
                width: "1px",
                height: "1px",
                opacity: 0,
                pointerEvents: "none",
              }}
            />

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  minLength="2"
                  maxLength="80"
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
                  maxLength="254"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What is this regarding?"
                minLength="3"
                maxLength="120"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about your project or opportunity..."
                rows="6"
                minLength="10"
                maxLength="2000"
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
            © {CURRENT_YEAR} Hizb Ullah.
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
