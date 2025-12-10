import './Skills.css';

function Skills() {
  const skills = [
    { name: 'JavaScript', icon: '⚡', level: 90 },
    { name: 'React.js', icon: '⚛️', level: 85 },
    { name: 'Next.js', icon: '▲', level: 80 },
    { name: 'Node.js', icon: '🟢', level: 85 },
    { name: 'Python', icon: '🐍', level: 80 },
    { name: 'Tailwind CSS', icon: '🎨', level: 90 },
    { name: 'HTML & CSS', icon: '🌐', level: 95 },
    { name: 'Git & GitHub', icon: '🔱', level: 85 },
    { name: 'MongoDB', icon: '🍃', level: 75 },
    { name: 'Express.js', icon: '🚂', level: 80 },
    { name: 'Machine Learning', icon: '🤖', level: 70 },
    { name: 'REST APIs', icon: '🔌', level: 85 },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <div className="section-header">
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Technologies I work with to bring ideas to life
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="skill-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="skill-icon">{skill.icon}</div>
              <h3 className="skill-name">{skill.name}</h3>
              <div className="skill-bar">
                <div
                  className="skill-progress"
                  style={{
                    width: `${skill.level}%`,
                    animationDelay: `${index * 0.1 + 0.5}s`
                  }}
                ></div>
              </div>
              <span className="skill-level">{skill.level}%</span>
            </div>
          ))}
        </div>

        <div className="skills-footer">
          <p className="plus-more">...and many more! 🚀</p>
          <p className="learning-text">Always learning, always growing</p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
