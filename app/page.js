
const skills = [
  "Python",
  "C++",
  "Backend Development",
  "AI / ML",
  "Agentic AI",
  "SCADA / PDC",
  "Jira",
  "Confluence",
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a href="#" className="logo">
          KS<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Connect ↗
        </a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            BACKEND DEVELOPMENT · AI
          </div>

          <p className="hero-intro">Hello, I'm</p>

          <h1>
            A Developer
            <br />
            Building <span>Intelligent</span>
            <br />
            Solutions.
          </h1>

          <p className="hero-description">
            An engineer interested in building scalable backend
            systems and intelligent applications. Currently
            working with enterprise software systems and
            exploring the intersection of backend engineering
            and AI.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>

            <a href="#about" className="secondary-button">
              More About Me
            </a>
          </div>

          <div className="social-links">
            <a href="#contact">GitHub ↗</a>
            <a href="#contact">LinkedIn ↗</a>
            <a href="#contact">Email ↗</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="code-card">
            <div className="code-header">
              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span>developer.py</span>
            </div>

            <div className="code-content">
              <p><span className="code-purple">class</span> Developer:</p>
              <p className="indent">
                name = <span className="code-green">"Engineer"</span>
              </p>
              <p className="indent">
                focus = <span className="code-green">"Backend & AI"</span>
              </p>
              <p className="indent">
                mindset = <span className="code-green">"Always Learning"</span>
              </p>
              <br />
              <p><span className="code-purple">def</span> build(self):</p>
              <p className="indent">
                <span className="code-purple">return</span>{" "}
                <span className="code-green">"Ideas into Reality"</span>
              </p>
            </div>
          </div>

          <div className="visual-caption">
            <span className="status-dot"></span>
            Turning ideas into working software.
          </div>
        </div>
      </section>

      <section className="skills-preview" id="skills">
        <p>TECHNOLOGIES & AREAS OF INTEREST</p>

        <div className="skill-list">
          {skills.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <p className="section-label">01 / ABOUT ME</p>

        <h2>
          Engineering experience.
          <br />
          <span>Curiosity for what's next.</span>
        </h2>

        <p>
          I have a background in Computer Science and Engineering
          (AI & ML) and professional experience supporting
          enterprise software products in the digital energy
          domain. My current focus is developing deeper expertise
          in backend engineering and AI-powered applications.
        </p>
      </section>

      <section className="placeholder-section" id="projects">
        <p className="section-label">02 / PROJECTS</p>
        <h2>Things I'm building.</h2>
        <p>Project showcases coming soon.</p>
      </section>

      <section className="placeholder-section" id="contact">
        <p className="section-label">03 / CONTACT</p>
        <h2>Let's build something.</h2>
        <p>Contact details coming soon.</p>
      </section>

      <footer>
        <p>Designed & built with code.</p>
        <p>© 2026 · All rights reserved.</p>
      </footer>
    </main>
  );
}
