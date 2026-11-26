
import { useState } from "react";
import "./App.css";

const email = "radhikamurari14@gmail.com";
const linkedin = "https://www.linkedin.com/in/radhika-murari-9b4a46301/";

const projects = [
  {
    number: "01",
    name: "DocBuilder",
    category: "B2B SAAS · FULL STACK",
    description:
      "A document-generation application for creating quotations and invoices with customizable templates, dynamic fields, and document sharing.",
    tags: ["React", "Document Generation", "SaaS"],
    icon: "▤",
  },
  {
    number: "02",
    name: "TravelMate",
    category: "JAVA FULL STACK · WEB APP",
    description:
      "A travel itinerary and booking planner that helps users organize trips, manage itineraries, and explore AI-based travel recommendations.",
    tags: ["Java", "Spring Boot", "React", "MySQL"],
    icon: "✈",
  },
  {
    number: "03",
    name: "Pneumonia Image Classification",
    category: "RESEARCH · DEEP LEARNING",
    description:
      "A comparative study of deep-learning approaches for classifying chest X-ray images, including CNN, ResNet-based, ViT-based, and CPNet models.",
    tags: ["Python", "Deep Learning", "Image Classification"],
    icon: "⌘",
  },
].filter((project) => project.name !== "Pneumonia Image Classification");

const skillGroups = [
  {
    title: "Programming",
    items: ["Java", "Python", "SQL", "JavaScript"],
  },
  {
    title: "Web Development",
    items: ["HTML", "CSS", "React.js", "Spring Boot", "REST APIs"],
  },
  {
    title: "Databases & Tools",
    items: ["MySQL", "MongoDB", "Git", "GitHub"],
  },
  {
    title: "Areas of Interest",
    items: ["Full Stack Development", "AI/ML", "Problem Solving"],
  },
];

function DeveloperIllustration() {
  return (
    <div className="illustration-wrap" aria-label="Developer working at a computer">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="floating-code code-top">
        <span className="lime">&lt;</span> / &gt;
      </div>
      <div className="floating-code code-bottom">
        <span className="lime">const</span> future = "build";
      </div>

      <svg
        className="developer-art"
        viewBox="0 0 440 390"
        role="img"
        aria-labelledby="developer-title"
      >
        <title id="developer-title">Illustration of a developer coding</title>
        <defs>
          <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#282828" />
            <stop offset="100%" stopColor="#101010" />
          </linearGradient>
          <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C6FF00" />
            <stop offset="100%" stopColor="#86B000" />
          </linearGradient>
        </defs>

        <circle cx="220" cy="185" r="145" fill="#C6FF00" opacity=".055" />
        <circle
          cx="220"
          cy="185"
          r="123"
          fill="none"
          stroke="#C6FF00"
          strokeOpacity=".15"
          strokeDasharray="4 10"
        />

        {/* Desk */}
        <path d="M40 326 H404" stroke="#555" strokeWidth="3" />
        <path d="M90 326 L80 365 M355 326 L365 365" stroke="#444" strokeWidth="5" />

        {/* Monitor */}
        <rect x="225" y="100" width="143" height="105" rx="9" fill="#303030" />
        <rect x="233" y="108" width="127" height="88" rx="4" fill="url(#screen)" />
        <circle cx="242" cy="117" r="2" fill="#FF6B6B" />
        <circle cx="249" cy="117" r="2" fill="#FFD166" />
        <circle cx="256" cy="117" r="2" fill="#C6FF00" />
        <path
          d="M250 137 L260 145 L250 153 M266 153 H281 M250 164 H330 M250 173 H310"
          fill="none"
          stroke="#C6FF00"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M288 205 V225 M270 225 H306" stroke="#777" strokeWidth="5" />

        {/* Chair */}
        <path
          d="M113 235 Q104 225 107 211 L115 179 Q120 164 135 171 L160 189 L167 270 H120 Z"
          fill="#292929"
          stroke="#494949"
          strokeWidth="3"
        />

        {/* Hair */}
        <path
          d="M150 97 Q151 49 199 53 Q239 54 243 96 L232 133 H166 Z"
          fill="#242424"
        />

        {/* Head */}
        <path
          d="M163 91 Q163 69 188 68 Q219 68 224 96 L219 126 Q210 149 188 144 Q166 139 162 117 Z"
          fill="#B97851"
        />
        <path
          d="M160 96 Q151 73 172 57 Q195 39 223 61 L235 89 L216 80 L205 66 Q189 86 160 96"
          fill="#242424"
        />
        <circle cx="175" cy="105" r="2.5" fill="#211915" />
        <circle cx="205" cy="105" r="2.5" fill="#211915" />
        <path
          d="M181 123 Q191 130 201 122"
          fill="none"
          stroke="#7C4430"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Body */}
        <path
          d="M155 145 Q182 134 210 146 L241 190 L225 228 L143 228 L130 184 Z"
          fill="url(#shirt)"
        />
        <path d="M180 145 L193 163 L205 145" fill="#A4D500" />
        <path d="M155 161 L132 188 L157 211" fill="none" stroke="#B97851" strokeWidth="15" strokeLinecap="round" />

        {/* Arms and hands */}
        <path d="M217 165 L236 190 L209 214" fill="none" stroke="#B97851" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M156 208 L188 224" fill="none" stroke="#B97851" strokeWidth="12" strokeLinecap="round" />

        {/* Laptop */}
        <path d="M115 236 L280 236 L305 295 L89 295 Z" fill="#333" stroke="#575757" strokeWidth="2" />
        <path d="M126 243 H270 L286 285 H108 Z" fill="#171717" />
        <path d="M89 295 H305 L291 304 H103 Z" fill="#646464" />
        <rect x="176" y="296" width="42" height="3" rx="1.5" fill="#999" />

        {/* Keyboard accents */}
        <path d="M133 255 H257 M127 263 H261 M122 271 H265" stroke="#C6FF00" strokeOpacity=".35" strokeWidth="2" />

        {/* Decorative plants */}
        <path d="M57 326 V290 M57 308 Q35 301 39 286 Q56 290 57 308 M57 316 Q75 307 76 293 Q59 298 57 316" fill="#C6FF00" fillOpacity=".7" />
        <rect x="43" y="326" width="28" height="25" rx="4" fill="#414141" />
        <path d="M384 326 V296 M384 310 Q366 306 369 290 Q383 294 384 310 M384 316 Q399 310 400 298 Q386 300 384 316" fill="#C6FF00" fillOpacity=".55" />
      </svg>

      <div className="illustration-label">
        <span className="status-dot" />
        Turning ideas into digital solutions
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formError, setFormError] = useState("");

  const closeMenu = () => setMenuOpen(false);

  function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    const name = form.name.trim();
    const sender = form.email.trim();
    const message = form.message.trim();

    if (!name || !sender || !message) {
      setFormError("Please complete all fields before continuing.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${sender}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <header className="site-header">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu}>
            radhika<span>.</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {[
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Projects", "#projects"],
              ["Education", "#education"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a className="nav-cta" href="/resume.pdf" target="_blank" rel="noreferrer">
              View Resume ↗
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero section container" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              INFORMATION TECHNOLOGY · SOFTWARE DEVELOPMENT
            </div>

            <h1>
              Hi, I'm <span className="accent">Radhika.</span>
              <br />
              I build things
              <br />
              for the <span className="outline-text">digital world.</span>
            </h1>

            <p className="hero-description">
              An Information Technology graduate with a passion for full-stack
              development, thoughtful problem-solving, and building useful
              digital experiences.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <span>↗</span>
              </a>
              <a className="button button-secondary" href="#contact">
                Let's connect
              </a>
            </div>

            <div className="hero-meta">
              <span><span className="meta-symbol">⌘</span> Java Full Stack</span>
              <span><span className="meta-symbol">◈</span> Web Development</span>
              <span><span className="meta-symbol">✦</span> Software Development</span>
              <span><span className="meta-symbol">✧</span> AI/ML Enthusiast</span>
              <span><span className="meta-symbol">▤</span> Backend Development</span>
            </div>
          </div>

          <DeveloperIllustration />

          <a className="scroll-indicator" href="#about">
            <span className="scroll-line" />
            SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section section-bordered" id="about">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">01 / A LITTLE ABOUT ME</p>
              <h2>Curious mind. <span className="accent">Practical builder.</span></h2>
            </div>

            <div className="about-grid">
              <div className="about-main">
                <p className="large-copy">
                  I enjoy turning ideas and real-world requirements into
                  functional, user-friendly software.
                </p>
                <p className="muted-copy">
                  My background in Information Technology has introduced me to
                  programming, web development, databases, and machine learning.
                  Through my Java full-stack internship and project work, I've
                  explored how frontend interfaces, backend services, and data
                  work together to solve problems.
                </p>
                <p className="muted-copy">
                  I'm interested in opportunities where I can keep learning,
                  collaborate with a team, and contribute to meaningful
                  technology and digital solutions.
                </p>
                <a className="text-link" href="#contact">
                  Get in touch <span>↗</span>
                </a>
              </div>

              <div className="about-card">
                <div className="about-card-icon">{"{ }"}</div>
                <p className="card-label">CURRENT FOCUS</p>
                <h3>Building better digital experiences</h3>
                <div className="focus-list">
                  <span>Full-stack web applications</span>
                  <span>Backend APIs & databases</span>
                  <span>AI and image classification</span>
                  <span>Continuous learning</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">02 / MY TOOLKIT</p>
              <h2>Skills & <span className="accent">technologies.</span></h2>
              <p className="section-intro">
                Technologies and areas I've worked with during my studies,
                internship, and projects.
              </p>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-card" key={group.title}>
                  <span className="skill-index">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.items.map((skill) => (
                      <span className="skill-tag" key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="small-note">
              Skills shown reflect my current learning and project experience.
            </p>
          </div>
        </section>

        <section className="section section-bordered" id="projects">
          <div className="container">
            <div className="section-heading heading-with-link">
              <div>
                <p className="section-kicker">03 / SELECTED WORK</p>
                <h2>Projects I've <span className="accent">worked on.</span></h2>
              </div>
              <span className="project-count">02 PROJECTS</span>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-top">
                    <span className="project-number">{project.number}</span>
                    <span className="project-symbol">{project.icon}</span>
                  </div>
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-bottom">
                    <span>PROJECT OVERVIEW</span>
                    <span className="accent">↗</span>
                  </div>
                </article>
              ))}
            </div>
            <p className="small-note">
              Project cards describe my work; repository and live-demo links can
              be added when they are ready to share.
            </p>
          </div>
        </section>

        <section className="section" id="education">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">04 / EDUCATION & LEARNING</p>
              <h2>Learning is <span className="accent">ongoing.</span></h2>
            </div>

            <div className="timeline">
              <article className="timeline-item">
                <span className="timeline-dot" />
                <div className="timeline-date">2022 — 2026</div>
                <div className="timeline-content">
                  <p className="card-label">BACHELOR'S DEGREE</p>
                  <h3>B.Tech in Information Technology</h3>
                  <p className="muted-copy">Narasaraopeta Engineering College</p>
                  <p className="timeline-detail">CGPA: 8.13 / 10</p>
                </div>
              </article>

              <article className="timeline-item">
                <span className="timeline-dot" />
                <div className="timeline-date">INTERNSHIP</div>
                <div className="timeline-content">
                  <p className="card-label">JAVA FULL STACK DEVELOPMENT</p>
                  <h3>DataValley</h3>
                  <p className="muted-copy">
                    Internship experience with Java full-stack development
                    and AI exposure, covering application development and
                    related technologies.
                  </p>
                  <div className="project-tags">
                    {["Java", "Spring Boot", "React.js", "Databases", "AI exposure"].map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </article>
            </div>

            <div className="certification-block">
              <p className="section-kicker">CERTIFICATIONS & COURSES</p>
              <div className="certification-list">
                <div className="certification-item">
                  <span className="cert-icon">↗</span>
                  <div>
                    <h3>Introduction to the Internet of Things</h3>
                    <p>NPTEL</p>
                  </div>
                </div>
                <div className="certification-item">
                  <span className="cert-icon">↗</span>
                  <div>
                    <h3>Python Foundation & The Basics of Python</h3>
                    <p>Infosys Springboard</p>
                  </div>
                </div>
                <div className="certification-item">
                  <span className="cert-icon">↗</span>
                  <div>
                    <h3>Natural Language Processing</h3>
                    <p>Infosys Springboard</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="resume-banner">
          <div className="container resume-banner-inner">
            <div>
              <p className="section-kicker">05 / WANT THE DETAILS?</p>
              <h2>Let's put my experience <span className="accent">on paper.</span></h2>
              <p className="muted-copy">
                View my resume for a concise overview of my education, skills,
                internship, and projects.
              </p>
            </div>
            <a className="button button-primary" href="/resume.pdf" target="_blank" rel="noreferrer">
              View resume <span>↗</span>
            </a>
          </div>
        </section>

        <section className="section section-bordered" id="contact">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">06 / GET IN TOUCH</p>
              <h2>Have an idea? <span className="accent">Let's talk.</span></h2>
              <p className="section-intro">
                Interested in working together or discussing an opportunity?
                Send me a message.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-details">
                <h3>Start a conversation.</h3>
                <p className="muted-copy">
                  I'm open to connecting about software development, projects,
                  learning, and suitable career opportunities.
                </p>

                <a className="contact-method" href={`mailto:${email}`}>
                  <span className="contact-icon">@</span>
                  <span>
                    <small>EMAIL</small>
                    <strong>{email}</strong>
                  </span>
                  <span className="contact-arrow">↗</span>
                </a>

                <a className="contact-method" href={linkedin} target="_blank" rel="noreferrer">
                  <span className="contact-icon">in</span>
                  <span>
                    <small>LINKEDIN</small>
                    <strong>Connect with me</strong>
                  </span>
                  <span className="contact-arrow">↗</span>
                </a>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  required
                />

                <label htmlFor="contact-email">Your email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  required
                />

                <label htmlFor="contact-message">Your message</label>
                <textarea
                  id="contact-message"
                  rows="5"
                  placeholder="Tell me a little about your message..."
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  required
                />

                {formError && <p className="form-error">{formError}</p>}

                <button className="button button-primary submit-button" type="submit">
                  Prepare email <span>↗</span>
                </button>
                <p className="form-hint">
                  This opens your default email application; it does not send
                  messages through a server.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand" href="#home">radhika<span>.</span></a>
          <p>Designed & built with React.</p>
          <a href="#home" className="back-to-top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;
