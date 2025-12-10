import './About.css';

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <div className="title-underline"></div>
        </div>

        <div className="about-content">
          <div className="about-card">
            <div className="card-icon">👨‍💻</div>
            <h3>Who I Am</h3>
            <p>
              Hi, I'm <strong>Gautam Wadhwa</strong>, a passionate software developer
              with an insatiable curiosity for learning new technologies and solving
              complex problems. I believe in continuous growth and staying updated
              with the latest industry trends.
            </p>
          </div>

          <div className="about-card">
            <div className="card-icon">🎓</div>
            <h3>Education</h3>
            <p>
              Currently pursuing <strong>Bachelor of Computer Applications (BCA)</strong>
              <br />
              <span className="highlight">Graduating in 2025</span>
            </p>
            <p className="education-detail">
              Building a strong foundation in computer science, software development,
              and modern web technologies.
            </p>
          </div>

          <div className="about-card highlight-card">
            <div className="card-icon">💼</div>
            <h3>Professional Experience</h3>
            <p>
              Completed a <strong>Machine Learning Internship</strong> at a
              prestigious company based in <strong>Nagpur, Maharashtra</strong>.
            </p>
            <p className="experience-detail">
              Gained hands-on experience in ML algorithms, data analysis, and
              building intelligent systems that solve real-world problems.
            </p>
          </div>

          <div className="about-card">
            <div className="card-icon">🚀</div>
            <h3>What Drives Me</h3>
            <p>
              I'm passionate about creating elegant solutions to complex problems.
              Whether it's building responsive web applications, diving into machine
              learning models, or exploring new frameworks, I approach every project
              with enthusiasm and dedication.
            </p>
          </div>
        </div>

        <div className="decorative-elements">
          <span className="deco-icon">🔥</span>
          <span className="deco-icon">✨</span>
          <span className="deco-icon">🎯</span>
        </div>
      </div>
    </section>
  );
}

export default About;
