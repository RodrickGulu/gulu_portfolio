import "./App.css";
import { useEffect, useMemo, useRef, useState } from "react";

/*
  Content here mirrors the CV (same headline, profile, projects, experience,
  skills). If you change one, change the other.
*/

const headline = "Software Developer | ICT Officer | AI & Machine Learning";

const skills = [
  "React",
  "JavaScript",
  "HTML & CSS",
  "Python",
  "Java",
  "C",
  "Flask",
  "Spring Boot",
  "Django",
  "Express.js",
  "Deep Learning",
  "Computer Vision",
  "Cloud & Security Basics",
  "Networking",
  "Wireshark",
  "Cisco Packet Tracer",
  "Git & GitHub",
];

const featuredSkills = [
  "React",
  "Python",
  "Java",
  "Flask",
  "Spring Boot",
  "Deep Learning",
];

const services = [
  {
    title: "Web Development",
    text: "Responsive React frontends backed by Flask, Spring Boot, Django or Express.js, built to be fast and easy to maintain.",
  },
  {
    title: "AI & Machine Learning",
    text: "Deep learning and computer vision models, taken from training notebooks all the way to a live prediction site.",
  },
  {
    title: "ICT Systems & Support",
    text: "System maintenance, user support, technical documentation and ICT policy work, learned inside a government ICT department.",
  },
];

const experience = [
  {
    title: "ICT Intern",
    place: "NGAAF Headquarters (National Government Affirmative Action Fund)",
    date: "2026",
    description:
      "Provide day-to-day ICT support and system maintenance. Contributed to formulating and amending the organization’s ICT Policy, covering data protection, incident escalation, backup and retention, business continuity and disaster recovery, and risk assessment. Work daily with senior government officials.",
  },
  {
    title: "Cloud Computing & Security Training",
    place: "Konza Technopolis",
    date: "2026",
    description:
      "A week of training that prepares the NGAAF ICT team to take over administration of the cloud services hosting the organization’s website database and ERP system.",
  },
  {
    title: "BSc Information Technology",
    place: "Dedan Kimathi University of Technology",
    date: "2025",
    description:
      "Specialized in software development. Final year deep learning project graded A, with training notebooks published on GitHub.",
  },
  {
    title: "IT Attachment",
    place: "The Kenya National Archives and Documentation Service (KNAADS)",
    date: "2022",
    description:
      "Worked on digital records management and documentation systems.",
  },
];

const projects = [
  {
    title: "GlaucoVision",
    description:
      "Glaucoma detection system: a deep learning model that detects glaucoma from retinal images, built in Python with convolutional neural networks. Final year project, graded A.",
    link: "https://github.com/RodrickGulu/Final_Year_Project/blob/main/training_model_with_blurry_image_filter.ipynb",
    linkLabel: "View Code",
    demoUrl: "https://glaucoma-detection.vercel.app/",
    tag: "AI & Machine Learning",
    preview:
      "Retinal image screening model with a hosted prediction site.",
    previewUrl: "https://glaucoma-detection.vercel.app/",
  },
  {
    title: "Retinal Image Classifier",
    description:
      "Checks whether an uploaded image is a retinal scan before it reaches the diagnosis model, so invalid inputs are caught early.",
    link: "https://github.com/RodrickGulu/Final_Year_Project/blob/main/retinal1.ipynb",
    linkLabel: "View Code",
    tag: "AI & Machine Learning",
    preview:
      "Input validation step for the glaucoma pipeline. Opens on GitHub because notebooks can’t be embedded here.",
  },
  {
    title: "Hit After Hit Studio Website",
    description:
      "Responsive website that presents a creative studio with a clean, editorial layout and a clear path to get in touch.",
    link: "https://hahrec.vercel.app/",
    linkLabel: "Visit Site",
    tag: "Web Development",
    preview: "Studio landing page.",
    previewUrl: "https://hahrec.vercel.app/",
  },
  {
    title: "More on GitHub",
    description:
      "React, Flask and machine learning work, including the notebooks behind my deep learning project.",
    link: "https://github.com/RodrickGulu",
    linkLabel: "Open GitHub",
    tag: "Open Source",
    preview: "My GitHub profile, with all repositories.",
  },
];

const projectCategories = [
  "All",
  ...new Set(projects.map((project) => project.tag)),
];

const socialLinks = [
  {
    name: "Email",
    href: "mailto:rodrickgulu13@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M3.75 5.75h16.5v12.5H3.75z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="m4.5 6.5 7.5 6 7.5-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/RodrickGulu",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.77 2.56 3.92 1.82.1-.72.39-1.22.7-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.43-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/254791008970",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M12.04 2a9.87 9.87 0 0 0-8.48 14.92L2.2 22l5.2-1.36A9.93 9.93 0 1 0 12.04 2Zm0 18.2a8.22 8.22 0 0 1-4.19-1.15l-.3-.18-3.08.81.82-3-.2-.31A8.22 8.22 0 1 1 12.04 20.2Zm4.52-6.16c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.12-1.06-.39-2.02-1.25-.75-.67-1.25-1.5-1.4-1.75-.14-.25-.01-.39.11-.52.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.44-.07-.12-.57-1.37-.78-1.88-.2-.5-.41-.43-.57-.44h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.02 2.61c.13.17 1.77 2.7 4.28 3.78.6.26 1.07.42 1.43.54.6.19 1.15.16 1.58.1.48-.07 1.48-.61 1.69-1.2.21-.59.21-1.09.15-1.2-.06-.1-.23-.17-.48-.29Z" />
      </svg>
    ),
  },
];

function readSavedTheme() {
  let savedTheme;

  try {
    savedTheme = localStorage.getItem("theme");
  } catch {
    // Continue with the system preference when storage is unavailable.
  }

  if (savedTheme === "dark") return true;
  if (savedTheme === "light") return false;

  return Boolean(
    window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(readSavedTheme);
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedProject, setExpandedProject] = useState(null);
  const [isCvPreviewOpen, setIsCvPreviewOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuToggleRef = useRef(null);
  const cvPreviewTriggerRef = useRef(null);
  const cvPreviewCloseRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    document.body.classList.toggle("premium", darkMode);
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      /* storage unavailable, theme just won't persist */
    }
  }, [darkMode]);

  useEffect(() => {
    const revealItems = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.18 }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isCvPreviewOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previewTrigger = cvPreviewTriggerRef.current;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsCvPreviewOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.body.classList.add("cv-preview-open");
    window.addEventListener("keydown", closeOnEscape);
    if (cvPreviewCloseRef.current) cvPreviewCloseRef.current.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("cv-preview-open");
      window.removeEventListener("keydown", closeOnEscape);
      if (previewTrigger) previewTrigger.focus();
    };
  }, [isCvPreviewOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        if (mobileMenuToggleRef.current) mobileMenuToggleRef.current.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    if (window.innerWidth <= 800 && mobileMenuToggleRef.current) {
      mobileMenuToggleRef.current.focus();
    }
  };

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projects;
    }

    return projects.filter((project) => project.tag === activeFilter);
  }, [activeFilter]);

  return (
    <div className={`app ${darkMode ? "dark-mode" : ""}`}>
      <header className="navbar">
        <div className="navbar__top">
          <div className="brand">
            <img className="brand__mark" src="/logo192.png" alt="RG logo" />
            <span>Rodrick Gulu</span>
          </div>
          <button
            ref={mobileMenuToggleRef}
            className="navbar__menu-toggle"
            type="button"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          >
            <svg className="navbar__menu-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              {isMobileMenuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={isMobileMenuOpen ? "navbar__nav navbar__nav--open" : "navbar__nav"}
        >
          <a href="#home" onClick={closeMobileMenu}>
            Home
          </a>
          <a href="#services" onClick={closeMobileMenu}>
            Services
          </a>
          <a href="#about" onClick={closeMobileMenu}>
            About
          </a>
          <a href="#experience" onClick={closeMobileMenu}>
            Experience
          </a>
          <a href="#projects" onClick={closeMobileMenu}>
            Projects
          </a>
          <a href="#skills" onClick={closeMobileMenu}>
            Skills
          </a>
          <a href="#contact" onClick={closeMobileMenu}>
            Contact
          </a>
          <button
            className="theme-toggle"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? (
              <svg className="theme-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg className="theme-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
              </svg>
            )}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero reveal" id="home">
          <div className="hero__content">
            <span className="eyebrow">{headline}</span>
            <h1>I build web apps and AI systems that work in the real world.</h1>
            <p>
              IT graduate with hands-on experience in a government ICT
              department. I take projects from idea to a live, working product,
              from React interfaces to deep learning models.
            </p>

            <div className="hero__actions">
              <a className="primary-btn" href="#projects">
                View Projects
              </a>
              <button
                ref={cvPreviewTriggerRef}
                className="secondary-btn cv-preview-trigger"
                type="button"
                aria-haspopup="dialog"
                onClick={() => setIsCvPreviewOpen(true)}
              >
                Preview CV
              </button>
              <a className="secondary-btn" href="/Rodrick_Gulu_CV.pdf" download>
                Download CV
              </a>
            </div>

            <div className="hero__meta">
              <span>Available for freelance</span>
              <span>Based in Nairobi, Kenya</span>
            </div>
          </div>

          <div className="hero__panel">
            <div className="profile-stage">
              <div className="profile-visual">
                <svg
                  className="hero__circuit"
                  viewBox="0 0 64 128"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M56 2v22H20v20h18v20H10v24h18v18H2" />
                  <path d="M20 24h-8v12m26 8h14v18m-42 24H8v12" />
                  <circle cx="12" cy="36" r="2" />
                  <circle cx="52" cy="62" r="2" />
                  <circle cx="8" cy="98" r="2" />
                </svg>
                <div className="portrait">
                  <div className="portrait__glow" />
                  <img
                    className="portrait__photo"
                    src="/resources/Friendly Office Selfie.png"
                    alt="Rodrick Gulu"
                  />
                  <div className="portrait__ring portrait__ring--one" />
                  <div className="portrait__ring portrait__ring--two" />
                </div>
                <div className="status-pill">Available for projects</div>
              </div>

              <div className="profile-card">
                <div className="profile-card__top">
                  <img
                    className="profile-badge"
                    src="/logo192.png"
                    alt="RG logo"
                  />
                  <span className="mini-tag">Portfolio {new Date().getFullYear()}</span>
                </div>
                <div className="profile-meta">
                  <span className="label">Current focus</span>
                  <h3>Web applications, machine learning systems and ICT solutions.</h3>
                </div>
                <div className="stack-list">
                  {featuredSkills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services section reveal" id="services">
          <div className="section-header">
            <span className="eyebrow">What I do</span>
            <h2>Software, machine learning and ICT, handled end to end.</h2>
          </div>

          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span className="service-number">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about section reveal" id="about">
          <div className="section-header">
            <span className="eyebrow">About</span>
            <h2>Strong fundamentals, built on real work.</h2>
          </div>

          <div className="about__grid">
            <div className="about__text">
              <p>
                I’m Rodrick Gulu, an IT graduate of Dedan Kimathi University of
                Technology who specialized in software development. I started
                with C, moved to Java and then Python, and that foundation makes
                picking up new languages and frameworks quick.
              </p>
              <p>
                My final year deep learning project, a glaucoma detection
                system, was graded A. Today I work in the ICT department at NGAAF,
                where I support live systems, helped shape the organization’s
                ICT policy, and trained for cloud administration and security.
              </p>
            </div>

            <div className="about__card">
              <span className="quote-mark">“</span>
              <p>
                Working with senior government officials every day has taught me
                to communicate clearly, stay reliable and handle sensitive work
                with discretion.
              </p>
            </div>
          </div>
        </section>

        <section className="experience section reveal" id="experience">
          <div className="section-header">
            <span className="eyebrow">Experience</span>
            <h2>Experience and training.</h2>
          </div>

          <div className="timeline">
            {experience.map((item) => (
              <div className="timeline-item" key={`${item.title}-${item.place}`}>
                <div className="timeline-marker" aria-hidden="true" />
                <div className="timeline-content">
                  <div className="timeline-topline">
                    <h3>{item.title}</h3>
                    <span>{item.date}</span>
                  </div>
                  <p className="timeline-place">{item.place}</p>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="projects section reveal" id="projects">
          <div className="section-header">
            <span className="eyebrow">Projects</span>
            <h2>Selected work.</h2>
          </div>

          <div className="filter-bar" aria-label="Project categories">
            {projectCategories.map((category) => (
              <button
                key={category}
                className={activeFilter === category ? "filter-btn active" : "filter-btn"}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article className="project-card" key={project.title}>
                <span className="project-tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-actions">
                  <button
                    type="button"
                    className={expandedProject === project.title ? "project-btn active" : "project-btn"}
                    onClick={() =>
                      setExpandedProject((current) => (current === project.title ? null : project.title))
                    }
                  >
                    {expandedProject === project.title ? "Hide Preview" : "Preview"}
                  </button>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    {project.linkLabel || "View Project"}
                  </a>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer">
                      Live Demo
                    </a>
                  )}
                </div>

                {expandedProject === project.title && (
                  <div className="project-preview" aria-live="polite">
                    <div className="preview-window">
                      <div className="preview-window__bar">
                        <span className="preview-dot preview-dot--red" />
                        <span className="preview-dot preview-dot--yellow" />
                        <span className="preview-dot preview-dot--green" />
                        <span className="preview-label">{project.title}</span>
                      </div>

                      <div className="preview-window__body">
                        {project.previewUrl ? (
                          <div className="preview-viewport">
                            <iframe
                              src={project.previewUrl}
                              title={`${project.title} website preview`}
                              loading="lazy"
                              scrolling="no"
                              referrerPolicy="no-referrer-when-downgrade"
                            />
                          </div>
                        ) : (
                          <>
                            <div className="preview-window__hero" />
                            <div className="preview-window__content">
                              <strong>{project.title}</strong>
                              <p>{project.preview}</p>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="skills section reveal" id="skills">
          <div className="section-header">
            <span className="eyebrow">Skills</span>
            <h2>Tools and technologies I work with.</h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="contact section reveal" id="contact">
          <div className="contact-card">
            <span className="eyebrow">Contact</span>
            <h2>Have a project in mind? Let’s talk.</h2>
            <div className="contact-links">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  <span className="social-icon">{link.icon}</span>
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {isCvPreviewOpen && (
        <div
          className="cv-preview-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsCvPreviewOpen(false);
            }
          }}
        >
          <section
            className="cv-preview-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-preview-title"
          >
            <div className="cv-preview-toolbar">
              <h2 id="cv-preview-title">CV Preview</h2>
              <div className="cv-preview-toolbar__actions">
                <a className="cv-preview-download" href="/Rodrick_Gulu_CV.pdf" download>
                  Download CV
                </a>
                <button
                  ref={cvPreviewCloseRef}
                  className="cv-preview-close"
                  type="button"
                  aria-label="Close CV preview"
                  onClick={() => setIsCvPreviewOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
            <iframe
              className="cv-preview-frame"
              src="/Rodrick_Gulu_CV.pdf"
              title="Rodrick Gulu CV preview"
            />
          </section>
        </div>
      )}

      <footer className="footer">
        <div className="footer__brand">
          <img className="footer__mark" src="/logo192.png" alt="Rodrick Gulu logo" />
          <div>
            <strong>Rodrick Gulu</strong>
            <span>Software Developer</span>
          </div>
        </div>

        <div className="footer__socials">
          {socialLinks.map((link) => (
            <a
              key={`${link.name}-footer`}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={link.name}
            >
              {link.icon}
            </a>
          ))}
        </div>

        <p>© {new Date().getFullYear()} Rodrick Gulu</p>
        <p>Built with React</p>
      </footer>
    </div>
  );
}

export default App;