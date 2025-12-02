import React from "react";
import "./index.css";

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - 60,
    behavior: "smooth",
  });
}

function App() {
  return (
    <div className="page">
      {/* Top Bar */}
      <header className="top-bar">
        <div className="brand">
          <div className="brand-avatar">MT</div>
          <div className="brand-text">
            <span>Mohammed Talib</span>
            <span>Cloud &amp; DevOps Engineer</span>
          </div>
        </div>

        <div className="socials">
          {/* GitHub SVG Logo */}
          <a
            href="https://github.com/TalibRazaa"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <svg height="22" width="22" viewBox="0 0 16 16" fill="#e5e7eb">
              <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 
                0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52
                0-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95
                0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 018 3.84c.68.003 
                1.36.092 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 
                2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 
                0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"
              />
            </svg>
          </a>

          {/* LinkedIn SVG Logo */}
          <a
            href="https://www.linkedin.com/in/mohd-talib-b86a05194"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <svg height="22" width="22" viewBox="0 0 24 24" fill="#e5e7eb">
              <path d="M20.447 20.452H17.21v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 
                0-2.136 1.447-2.136 2.941v5.665H9.085V9h3.112v1.561h.044c.434-.823 
                1.494-1.691 3.073-1.691 3.287 0 3.894 2.164 3.894 4.979v6.603zM5.337 
                7.433a1.804 1.804 0 110-3.609 1.804 1.804 0 010 3.609zm1.618 13.019H3.72V9h3.235v11.452zM22.225 
                0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 
                24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              />
            </svg>
          </a>

          {/* Email Icon */}
          <a href="mailto:talib.razaa@gmail.com" aria-label="Email">
            <i className="fa-regular fa-envelope"></i>
          </a>
        </div>
      </header>

      {/* MAIN STACKED CONTENT */}
      <main className="stack">

        {/* HERO */}
        <section>
          <article className="hero-card">
            <div className="hero-pill">
              <div className="hero-pill-dot">⚡</div>
              <span>Available for <strong>Cloud / DevOps / Software Engineer roles</strong></span>
            </div>

            <p className="headline-kicker">Hey, I'm Talib 👋</p>
            <h1 className="hero-title">
              Cloud &amp; DevOps Engineer focused on <span className="accent">
                automation, scalable systems
              </span> and production-ready deployments.
            </h1>

            <p className="hero-subtitle">
              I work with AWS, Docker, Terraform, Python, and automation pipelines to build
              reliable cloud services and ship data-driven features.
            </p>

            <div className="hero-cta-row">
              <button className="btn-primary" onClick={() => scrollToSection("timeline")}>
                View experience <i className="fa-solid fa-arrow-down-long" />
              </button>

              <button
                className="btn-ghost mail-btn"
                onClick={() => (window.location.href = "mailto:talib.razaa@gmail.com")}
              >
                <i className="fa-regular fa-paper-plane" /> Mail me:
                <span className="mail-text">talib.razaa@gmail.com</span>
              </button>
            </div>

            <div className="hero-meta">
              <span>Based in Hyderabad, India (IST)</span>
              <span>AWS • Python • Docker • Terraform</span>
              <span>Senior Intern @ VitaSenseAI</span>
            </div>
          </article>
        </section>

        {/* PROFILE SECTION */}
        <section>
          <aside className="profile-card">
            <div className="profile-badge">v1.0.0 · Portfolio</div>
            <div className="profile-avatar">MT</div>
            <div className="profile-name">Mohammed Talib</div>
            <div className="profile-role">Cloud &amp; DevOps Engineer</div>

            <div className="profile-tags">
              <span>AWS (EC2, VPC, S3, Lambda, RDS)</span>
              <span>Python</span>
              <span>Docker • Git/GitHub</span>
              <span>Terraform</span>
              <span>Jenkins</span>
              <span>Streamlit • Pandas • NumPy</span>
            </div>

            <p className="profile-footnote">
              I care about reliable services, readable code, and automation that reduces ops burden.
            </p>
          </aside>
        </section>

        {/* EXPERIENCE SECTION */}
        <section>
          <h2 id="timeline" className="section-title">/** whoami --timeline */</h2>

          <article className="terminal-card">
            <div className="terminal-header">
              <div className="terminal-dots">
                <div className="terminal-dot red" />
                <div className="terminal-dot yellow" />
                <div className="terminal-dot green" />
              </div>
              <div className="terminal-title">talib@portfolio: ~</div>
            </div>

            <div className="terminal-body">
              <span className="terminal-comment">/** Loading career milestones... */</span>
              <br />
              &gt; executing <span style={{ color: "#22d3ee" }}>professionalJourney()</span>
              <br />
              &gt; status: <span style={{ color: "#4ade80" }}>200 OK</span>
            </div>

            <div className="timeline">

              {/* VitaSenseAI Experience */}
              <div className="timeline-item">
                <div className="timeline-bullet" />
                <div className="timeline-content">
                  <div className="timeline-role">Senior Intern — VitaSenseAI</div>
                  <div className="timeline-meta">Jul 2025 – Present · Remote</div>
                  <p className="timeline-desc">
                    • Built ontology-based knowledge systems using OWL/RDF + GraphDB.
                    <br />• Developed REST APIs using FastAPI/Flask for internal tools.
                    <br />• Wrote documentation for architecture and workflows.
                  </p>
                </div>
              </div>

              {/* DevOps Journey */}
              <div className="timeline-item">
                <div className="timeline-bullet" />
                <div className="timeline-content">
                  <div className="timeline-role">Cloud / DevOps Projects</div>
                  <div className="timeline-meta">2023 – 2025</div>
                  <p className="timeline-desc">
                    • AWS automation, Dockerized apps, CI/CD basics.
                    <br />• Python tooling with NumPy, Pandas, Streamlit.
                  </p>
                </div>
              </div>

              {/* Education */}
              <div className="timeline-item">
                <div className="timeline-bullet" />
                <div className="timeline-content">
                  <div className="timeline-role">Education</div>
                  <div className="timeline-meta">2020 – Present</div>
                  <p className="timeline-desc">
                    • MCS — ISL Engineering College (2024–2026)
                    <br />• Software Engineering (Data Science) — IIIT Hyderabad
                    <br />• B.Tech CSE — TKR College (CGPA 7.2)
                  </p>
                </div>
              </div>

            </div>
          </article>
        </section>

        {/* PROJECTS SECTION */}
        <section>
          <h2 className="section-title">Projects & Notes</h2>

          <div className="blogs-grid">
            <a className="blog-card" href="#!">
              <div className="blog-tag">Cloud Automation</div>
              <div className="blog-title">AWS S3 Backup & Restore Tool</div>
              <div className="blog-meta">
                <span>2025</span>
                <span>Python</span>
              </div>
              <div className="blog-arrow">Coming soon →</div>
            </a>

            <a
              className="blog-card"
              href="https://github.com/TalibRazaa/Data-visualization-using-Python-Streamlit"
              target="_blank"
              rel="noreferrer"
            >
              <div className="blog-tag">Visualization</div>
              <div className="blog-title">Streamlit Data Dashboard</div>
              <div className="blog-meta">
                <span>2025</span>
                <span>Streamlit</span>
              </div>
              <div className="blog-arrow">Open GitHub →</div>
            </a>

            <a className="blog-card" href="#!">
              <div className="blog-tag">DevOps</div>
              <div className="blog-title">Terraform Infra Automation</div>
              <div className="blog-meta">
                <span>2025</span>
                <span>Terraform</span>
              </div>
              <div className="blog-arrow">Preview →</div>
            </a>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section>
          <h2 className="section-title">Education</h2>
          <div className="edu-card">
            <div>
              <div className="edu-item-title">Master’s in Computer Science</div>
              <div className="edu-meta">ISL Engineering College · 2024–2026</div>
            </div>

            <div>
              <div className="edu-item-title">
                Software Engineering in Data Science
              </div>
              <div className="edu-meta">IIIT Hyderabad · 2024</div>
            </div>

            <div>
              <div className="edu-item-title">B.Tech Computer Science</div>
              <div className="edu-meta">
                TKR College of Engineering and Technology  202
                0–2023
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <span>
          Made with <span style={{ color: "#f97373" }}>♥</span> by{" "}
          <strong>Mohammed Talib</strong>
        </span>
      </footer>
    </div>
  );
}

export default App;
