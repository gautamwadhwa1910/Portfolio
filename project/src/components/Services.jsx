import './Services.css';

function Services() {
  const services = [
    {
      icon: '💻',
      title: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces with modern frameworks like React, Next.js, and elegant CSS styling.',
      features: ['Responsive Design', 'Modern UI/UX', 'Performance Optimization', 'Cross-browser Compatible']
    },
    {
      icon: '⚙️',
      title: 'Backend Development',
      description: 'Creating robust server-side applications with Node.js, Express, and efficient database management.',
      features: ['RESTful APIs', 'Database Design', 'Authentication & Security', 'Scalable Architecture']
    },
    {
      icon: '🚀',
      title: 'Full Stack Development',
      description: 'End-to-end web application development combining powerful frontend and backend technologies.',
      features: ['Complete Web Apps', 'API Integration', 'Real-time Features', 'Deployment & Hosting']
    },
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <div className="section-header">
          <h2 className="section-title">What I Offer</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Professional web development services tailored to your needs
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="service-icon-wrapper">
                <div className="service-icon">{service.icon}</div>
                <div className="icon-glow"></div>
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="service-feature">
                    <span className="feature-bullet">▹</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
