import "./App.css";
import { useEffect, useMemo, useState } from "react";

const skills = [
  "React",
  "JavaScript",
  "Python",
  "Java",
  "Flask",
  "Spring Boot",
  "Machine Learning",
  "Deep Learning",
  "Git & GitHub",
];

const services = [
  {
    title: "Brand Identity",
    text: "Visual systems and creative direction that make a brand feel clear, premium, and memorable.",
  },
  {
    title: "UX / UI Design",
    text: "Thoughtful interfaces built for ease, clarity, and conversion across digital products.",
  },
  {
    title: "Web Experiences",
    text: "Responsive, high-performing websites that blend design polish with strong technical execution.",
  },
];

const experience = [
  {
    title: "ICT Intern",
    place: "NGAAF Headquarters",
    date: "2026",
    description: "Supported internal IT systems, troubleshooting workflows, and digital operations for a modern workplace.",
  },
  {
    title: "IT Attachment",
    place: "Kenya National Archives",
    date: "2022",
    description: "Worked on records systems and documentation workflows to make information easier to manage and access.",
  },
  {
    title: "BSc Information Technology",
    place: "DeKUT",
    date: "2025",
    description: "Focused on software engineering, AI, and systems design with hands-on project development.",
  },
];

const projects = [
  {
    title: "Glaucoma AI Detection",
    description: "Deep learning model for glaucoma diagnosis built around medical image analysis and healthcare insight.",
    link: "https://github.com/RodrickGulu/Final_Year_Project/blob/main/training_model_with_blurry_image_filter.ipynb",
    tag: "AI / Healthcare",
    preview: "AI-driven medical screening workflow focused on high-clarity patient diagnostics.",
    previewUrl: "https://glaucoma-detection.vercel.app/",
  },
  {
    title: "Retinal Image Classifier",
    description: "A classifier to validate retinal images and identify unsupported uploads with strong visual signal processing.",
    link: "https://github.com/RodrickGulu/Final_Year_Project/blob/main/retinal1.ipynb",
    tag: "Computer Vision",
    preview: "Image-validation system designed to flag unsupported inputs before classification.",
    previewUrl: "https://github.com/RodrickGulu/Final_Year_Project",
  },
  {
    title: "Hit After Hit Studio Website",
    description: "A refined studio website showcasing a creative business through a calm, premium digital presence.",
    link: "https://hahrec.vercel.app/",
    tag: "Web Design",
    preview: "Editorial-style landing page with a soft luxury aesthetic and clear conversion flow.",
    previewUrl: "https://hahrec.vercel.app/",
  },
  {
    title: "GitHub Portfolio",
    description: "A curated collection of React, Flask, and machine learning work built with clarity and purpose.",
    link: "https://github.com/RodrickGulu",
    tag: "Open Source",
    preview: "A curated developer portfolio hub tying together code experiments and product work.",
    previewUrl: "https://github.com/RodrickGulu",
  },
];

const projectCategories = ["All", ...new Set(projects.map((project) => project.tag))];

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

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedProject, setExpandedProject] = useState(null);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    document.body.classList.toggle("premium", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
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

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projects;
    }

    return projects.filter((project) => project.tag === activeFilter);
  }, [activeFilter]);

  return (
    <div className={`app ${darkMode ? "dark-mode" : ""}`}>
      <header className="navbar">
        <div className="brand">Rodrick Gulu</div>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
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
            <span className="eyebrow">Designer • Developer • Creative Technologist</span>
            <h1>Designing elegant digital experiences that feel as good as they work.</h1>
            <p>
              I build thoughtful interfaces, polished web experiences, and AI-driven products that balance function, taste, and clarity.
            </p>

            <div className="hero__actions">
              <a className="primary-btn" href="#projects">
                View Projects
              </a>
              <a className="secondary-btn" href="/cv.pdf" download>
                Download CV
              </a>
            </div>

            <div className="hero__meta">
              <span>Available for freelance</span>
              <span>Based in Kenya</span>
            </div>
          </div>

          <div className="hero__panel">
            <div className="profile-stage">
              <div className="profile-visual">
                <div className="portrait">
                  <div className="portrait__glow" />
                  <div className="portrait__figure">
                    <div className="portrait__head" />
                    <div className="portrait__body" />
                  </div>
                  <div className="portrait__ring portrait__ring--one" />
                  <div className="portrait__ring portrait__ring--two" />
                </div>
                <div className="status-pill">Available for projects</div>
              </div>

              <div className="profile-card">
                <div className="profile-card__top">
                  <img
                    className="profile-badge"
                    src="/resources/Friendly Office Selfie.png"
                    alt="Rodrick Gulu profile logo"
                  />
                  <span className="mini-tag">Portfolio 2026</span>
                </div>
                <div className="profile-meta">
                  <span className="label">Current focus</span>
                  <h3>Brand systems, product interfaces, and AI-enhanced experiences.</h3>
                </div>
                <div className="stack-list">
                  {skills.slice(0, 6).map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services section reveal" id="services">
          <div className="section-header">
            <span className="eyebrow">Capabilities</span>
            <h2>Designing with clarity, emotion, and purpose.</h2>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <span className="service-number">0{services.indexOf(service) + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about section reveal" id="about">
          <div className="section-header">
            <span className="eyebrow">About</span>
            <h2>Turning ideas into useful digital products.</h2>
          </div>

          <div className="about__grid">
            <div className="about__text">
              <p>
                I am Rodrick Gulu, an IT graduate from Dedan Kimathi University of Technology,
                driven by the belief that technology should be both useful and beautifully considered.
              </p>
              <p>
                My work spans web development, backend systems, and machine learning projects,
                including retinal image analysis and deep learning-powered healthcare tools.
              </p>
            </div>

            <div className="about__card">
              <span className="quote-mark">“</span>
              <p>
                I bring together clean design thinking and practical engineering to create products
                that feel refined and work smoothly.
              </p>
            </div>
          </div>
        </section>

        <section className="experience section reveal" id="experience">
          <div className="section-header">
            <span className="eyebrow">Experience</span>
            <h2>My journey so far.</h2>
          </div>

          <div className="timeline">
            {experience.map((item) => (
              <div className="timeline-item" key={`${item.title}-${item.date}`}>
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
                    View Project
                  </a>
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
            <h2>Let’s build something meaningful together.</h2>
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

      <footer className="footer">
        <div className="footer__brand">
          <img className="footer__mark" src="/logo192.png" alt="Rodrick Gulu logo" />
          <div>
            <strong>Rodrick Gulu</strong>
            <span>Creative developer</span>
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
        <p>Built with React • Crafted for premium digital storytelling</p>
      </footer>
    </div>
  );
}

export default App;