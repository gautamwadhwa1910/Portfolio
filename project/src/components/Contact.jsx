import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thanks for reaching out! This is a demo form.');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: '📱',
      label: 'Phone',
      value: '+91 9414409914',
      link: 'tel:+919414409914'
    },
    {
      icon: '💼',
      label: 'LinkedIn',
      value: 'gautam-wadhwa',
      link: 'https://www.linkedin.com/in/gautam-wadhwa-758977276'
    },
    {
      icon: '🔱',
      label: 'GitHub',
      value: 'gautamwadhwa1910',
      link: 'https://github.com/gautamwadhwa1910'
    },
    {
      icon: '💻',
      label: 'LeetCode',
      value: 'GautamWadhwa1916',
      link: 'https://leetcode.com/u/GautamWadhwa1916/'
    }
  ];

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Let's work together on your next project
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3 className="info-title">Contact Information</h3>
            <p className="info-description">
              Feel free to reach out through any of these channels. I'm always
              open to discussing new projects and opportunities.
            </p>

            <div className="contact-links">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="link-icon">{info.icon}</div>
                  <div className="link-content">
                    <span className="link-label">{info.label}</span>
                    <span className="link-value">{info.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Message
                <span className="btn-arrow">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
