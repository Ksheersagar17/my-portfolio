

const skillGroups = [
  {
    title: "Programming Languages",
    skills: ["Python", "C++"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "PostgreSQL"],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    title: "Tools & Industrial Software",
    skills: ["SCADA", "PDC", "Jira", "Confluence"],
  },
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
    <a href="#experience">Experience</a>
    <a href="#education">Education</a>
    <a href="#certifications">Certifications</a>
    
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>

  <a href="#contact" className="nav-button">
    Let's Connect ↗
  </a>

  <details className="mobile-menu">
    <summary aria-label="Open navigation menu">
      ☰
    </summary>

    <div className="mobile-menu-links">
      <a href="#about">About</a>
      <a href="#experience">Experience</a>
      <a href="#education">Education</a>
      <a href="#certifications">Certifications</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </div>
  </details>
</nav>


      <section className="hero">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            BACKEND DEVELOPMENT · AI
          </div>

          
<p className="hero-intro">Hello, I'm Ksheersagar.</p>

<h1>
  Software Engineer
  <br />
  Focused on <span>Backend & AI.</span>
</h1>


          
<p className="hero-description">
  Associate Engineer at L&T with a background in Computer
  Science and AI & ML. Experienced in enterprise software
  systems, database management, and system integration.
  Passionate about building scalable backend systems and
  intelligent AI-powered applications.
</p>


          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>
          <a href="/resume.pdf"
          download="Ksheersagar_S_Nair_Resume.pdf"
          className="secondary-button"
          >
          Download Resume ↓
          </a>  

            <a href="#about" className="secondary-button">
              More About Me
            </a>
          </div>

          
<div className="social-links">
  <a href="https://github.com/Ksheersagar17" target="_blank" rel="noreferrer">
    GitHub ↗
  </a>

  <a href="https://www.linkedin.com/in/ksheersagar-s-nair/" target="_blank" rel="noreferrer">
    LinkedIn ↗
  </a>

  <a href="mailto:kssnair25@gmail.com">
    Email ↗
  </a>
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
                name = <span className="code-green">"Ksheersagar"</span>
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
  <p>02 / TECHNICAL SKILLS & TECHNOLOGIES</p>

  <div className="skills-grid">
    {skillGroups.map((group) => (
      <div className="skill-group" key={group.title}>
        <h3>{group.title}</h3>

        <div className="skill-list">
          {group.skills.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>


<section className="experience-section" id="experience">
  <p className="section-label">03 / PROFESSIONAL EXPERIENCE</p>

  <div className="experience-card">
    <div className="experience-header">
      <div>
        <h3>Associate Engineer</h3>
        <p className="company-name">Larsen & Toubro · Digital Energy Solutions</p>
      </div>
      <span className="experience-period">JUL 2025 — PRESENT</span>
    </div>

    <p className="experience-description">
  Associate Engineer in the Renewable Technology Domestic team,
  delivering technical support for enterprise SCADA and PDC
  software solutions across client environments.
</p>

<ul className="experience-points">
  <li>
    Deliver remote and on-site technical support for SCADA
    and PDC software deployments across client environments.
  </li>
  <li>
    Diagnose application issues, investigate data
    synchronization problems, and coordinate resolutions
    to minimize operational downtime.
  </li>
  <li>
    Manage incident tracking, technical documentation,
    and knowledge sharing using Jira and Confluence.
  </li>
  <li>
    Explore AI-assisted and agent-based solutions to
    streamline support workflows and enhance industrial
    software usability.
  </li>
</ul>

    <div className="experience-tags">
      <span>SCADA</span>
      <span>PDC</span>
      <span>Jira</span>
      <span>Confluence</span>
      <span>Technical Support</span>
    </div>
  </div>
</section>

<section className="education-section" id="education">
  <p className="section-label">04 / EDUCATION</p>

  <div className="education-card">
    <div className="education-header">
      <div>
        <h3>B.Tech — Computer Science and Engineering</h3>
        <p className="education-specialization">
          Specialization in Artificial Intelligence & Machine Learning
        </p>
      </div>

      <span className="education-period">DEC 2021 — MAY 2025</span>
    </div>

    <p className="education-institution">
      National Institute of Technology Puducherry
    </p>

    <div className="education-details">
      <span>CGPA: 6.59</span>
      <span>Undergraduate Degree</span>
    </div>
  </div>

  <div className="education-card school-card">
    <div className="education-header">
      <div>
        <h3>Higher Secondary Education</h3>
        <p className="education-institution">
  Indian School Al Maabela · Muscat, Oman
</p>
      </div>

      <span className="education-period">2021</span>
    </div>

    <div className="education-details">
      <span>88.2%</span>
    </div>
  </div>

  <div className="education-card school-card">
    <div className="education-header">
      <div>
        <h3>Secondary Education</h3>
        <p className="education-institution">
  Indian School Al Maabela · Muscat, Oman
</p>
      </div>

      <span className="education-period">2019</span>
    </div>

    <div className="education-details">
      <span>86%</span>
    </div>
  </div>
</section>


<section className="certifications-section" id="certifications">
  <p className="section-label">05 / CERTIFICATIONS</p>

  <div className="certifications-grid">
    <div className="certification-card">
      <h3>The Complete Python Bootcamp from Zero to Hero in Python</h3>
      <p>Udemy</p>
    </div>

    <div className="certification-card">
      <h3>Application Security Course</h3>
      <p>Great Learning</p>
    </div>

    <div className="certification-card">
      <h3>Python for Data Science and Machine Learning Bootcamp</h3>
      <p>Udemy</p>
    </div>
  </div>
</section>



      <section className="projects-section" id="projects">
  <p className="section-label">06 / SELECTED WORK</p>

  <div className="projects-heading">
    <div>
      <h2>
        Research & <span>Projects.</span>
      </h2>
      <p>
        Exploring machine learning, natural language processing
        and intelligent systems through academic research.
      </p>
    </div>

    <span className="project-count">02 PROJECTS</span>
  </div>

  <div className="projects-grid">

    {/* Project 01 */}
    <article className="project-card">
      <div className="project-top">
        <span className="project-number">01</span>
        <span className="project-type">RESEARCH PROJECT</span>
      </div>

      <div className="project-content">
        <h3>
          Multimodal Multitemporal Cloud Removal
          using Deep Learning
        </h3>

        <p>
          Developed a hybrid deep learning model for
          cloud removal in satellite imagery using the
          SEN12MS-CR-TS dataset.
        </p>

        <p>
          Integrated spectral attention, temporal fusion
          and per-band uncertainty estimation to improve
          reconstruction quality and prediction reliability.
        </p>
      </div>

      <div className="project-tags">
        <span>Deep Learning</span>
        <span>Satellite Imaging</span>
        <span>Computer Vision</span>
        <span>Research</span>
      </div>
    </article>

    {/* Project 02 */}
    <article className="project-card">
      <div className="project-top">
        <span className="project-number">02</span>
        <span className="project-type">RESEARCH PROJECT</span>
      </div>

      <div className="project-content">
        <h3>Unsolicited Email Filtering</h3>

        <p>
          Developed an email spam classification system
          using Natural Language Processing and
          sentiment analysis.
        </p>

        <p>
          Compared Naive Bayes, Support Vector Machine
          and Random Forest classifiers, identifying
          Naive Bayes as the best-performing model
          in the evaluation.
        </p>
      </div>

      <div className="project-tags">
        <span>Python</span>
        <span>NLP</span>
        <span>Machine Learning</span>
        <span>Classification</span>
      </div>
    </article>

  </div>
</section>

      
<section className="contact-section" id="contact">
  <p className="section-label">07 / GET IN TOUCH</p>

  <div className="contact-content">
    <h2>
      Have an idea?
      <br />
      <span>Let's connect.</span>
    </h2>

    <p>
      I'm interested in backend engineering, AI-powered
      applications and opportunities to build meaningful
      software. Feel free to reach out.
    </p>

    <a
      href="mailto:kssnair25@gmail.com"
      className="primary-button"
    >
      Send Me an Email ↗
    </a>
  </div>

  <div className="contact-links">
    <a href="https://github.com/Ksheersagar17" target="_blank" rel="noreferrer">
      GitHub ↗
    </a>

    <a href="https://www.linkedin.com/in/ksheersagar-s-nair/" target="_blank" rel="noreferrer">
      LinkedIn ↗
    </a>

    <a href="mailto:kssnair25@gmail.com">
      Email ↗
    </a>
  </div>
</section>


      <footer>
        <p>Designed & built with code.</p>
        <p>© 2026 · All rights reserved.</p>
      </footer>
    </main>
  );
}
