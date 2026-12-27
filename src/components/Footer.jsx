import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    alert('Subscribed to newsletter!');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <img src="/images/logo.png" alt="A-TECH LIMITED Logo" className="site-logo" />
            </Link>
            <p>Professional IT and business solutions for the digital age.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/pricing">Pricing</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul className="footer-links">
              <li>
                <Link to="/services#web">Web Development</Link>
              </li>
              <li>
                <Link to="/services#software">Software Development</Link>
              </li>
              <li>
                <Link to="/services#uiux">UI/UX Design</Link>
              </li>
              <li>
                <Link to="/services#marketing">Digital Marketing</Link>
              </li>
            </ul>
          </div>
          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Subscribe">
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 A-TECH LIMITED. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
