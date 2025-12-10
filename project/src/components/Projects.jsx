import './Projects.css';

function Projects() {
  const projects = [
    {
      title: 'Calceus',
      subtitle: 'Sneaker E-commerce Platform',
      description: 'A modern, interactive shoe-selling web platform with sleek UI, product filtering, shopping cart, and smooth checkout experience.',
      icon: '👟',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      gradient: 'linear-gradient(135deg, #722F37, #C84B31)',
    },
    {
      title: 'To-Do List App',
      subtitle: 'Productivity Management Tool',
      description: 'A simple yet efficient task management application with features like priority tagging, due dates, and progress tracking.',
      icon: '✅',
      tags: ['JavaScript', 'React', 'Local Storage'],
      gradient: 'linear-gradient(135deg, #C84B31, #8B3A3A)',
    },
    {
      title: 'Restaurant Rating Analysis',
      subtitle: 'Machine Learning Project',
      description: 'Analyzed restaurant rating patterns using ML techniques, predicting ratings based on various features and customer reviews.',
      icon: '🍽️',
      tags: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn'],
      gradient: 'linear-gradient(135deg, #8B3A3A, #722F37)',
    },
    {
      title: 'AgroTrade',
      subtitle: 'Farmer-Buyer Platform (Team Project)',
      description: 'A collaborative platform connecting farmers directly with buyers, featuring market insights, price tracking, and secure transactions.',
      icon: '🌾',
      tags: ['Next.js', 'MongoDB', 'Tailwind CSS', 'Node.js'],
      gradient: 'linear-gradient(135deg, #722F37, #A0374F)',
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Here are some of my recent works that showcase my skills
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="project-glow" style={{ background: project.gradient }}></div>
              <div className="project-icon" style={{ background: project.gradient }}>
                {project.icon}
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
