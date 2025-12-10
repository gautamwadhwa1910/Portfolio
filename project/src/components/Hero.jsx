import './Hero.css';

function Hero() {
  const techStack = ['JavaScript', 'React', 'Node.js', 'Python', 'Next.js', 'Machine Learning'];

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-left">
          <div className="glowing-circle">
            <img
              src="c:\Users\gauta\Downloads\WhatsAp"
              alt="Gautam Wadhwa"
              className="profile-pic"
            />
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-stickers">
            <span className="sticker">💻</span>
            <span className="sticker">🚀</span>
            <span className="sticker">⚡</span>
          </div>
          <h1 className="hero-title">
            Hi, I'm <span className="name-highlight">Gautam Wadhwa</span>
          </h1>
          <h2 className="hero-subtitle">Software Developer</h2>
          <p className="hero-bio">
            I am a software developer and always eager to learn.
          </p>
          <div className="tech-stack">
            {techStack.map((tech, index) => (
              <span key={index} className="tech-tag" style={{ animationDelay: `${index * 0.2}s` }}>
                {tech}
              </span>
            ))}
          </div>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </div>
      </div>
      <div className="hero-background">
        <div className="wine-glow wine-glow-1"></div>
        <div className="wine-glow wine-glow-2"></div>
        <div className="wine-glow wine-glow-3"></div>
      </div>
    </section>
  );
}

export default Hero;
