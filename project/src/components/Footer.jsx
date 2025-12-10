import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: '💼', name: 'LinkedIn', url: 'https://www.linkedin.com/in/gautam-wadhwa-758977276' },
    { icon: '🔱', name: 'GitHub', url: 'https://github.com/gautamwadhwa1910' },
    { icon: '💻', name: 'LeetCode', url: 'https://leetcode.com/u/GautamWadhwa1916/' },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-logo">Gautam Wadhwa</h3>
            <p className="footer-tagline">
              Software Developer | Always Eager to Learn
            </p>
          </div>

          <div className="footer-links">
            <h4 className="footer-heading">Quick Links</h4>
            <div className="footer-nav">
              <a href="#home" className="footer-link">Home</a>
              <a href="#about" className="footer-link">About</a>
              <a href="#skills" className="footer-link">Skills</a>
              <a href="#projects" className="footer-link">Projects</a>
              <a href="#services" className="footer-link">Services</a>
              <a href="#contact" className="footer-link">Contact</a>
            </div>
          </div>

          <div className="footer-social">
            <h4 className="footer-heading">Connect With Me</h4>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.name}
                >
                  <span className="social-icon">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} Gautam Wadhwa. All rights reserved.
          </p>
          <p className="footer-credit">
            Built with passion and dedication
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
