import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSession } from '../context/SessionContext';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, setAuthModalOpen, logout } = useSession();
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
    setUserMenuOpen(false);
  }, [pathname]);

  const handleMobileDropdown = (e, name) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      setOpenDropdown((prev) => (prev === name ? null : name));
    }
  };

  const isActive = (path) => pathname === path;

  return (
    <>
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-left">
            <span>
              <i className="fas fa-phone-alt"></i> +233 534285440
            </span>
            <span>
              <i className="fas fa-envelope"></i> info@atech.com
            </span>
          </div>
          <div className="top-bar-right">
            <a href="#facebook" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#twitter" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#instagram" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#linkedin" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container">
          <Link to="/" className="logo">
            <img src="/images/logo.png" alt="A-TECH LIMITED Logo" className="site-logo" />
          </Link>

          <nav>
            <ul className={`nav ${menuOpen ? 'open' : ''}`} id="mainNav">
              <li className={isActive('/') ? 'active' : ''}>
                <Link to="/">Home</Link>
              </li>
              <li
                className={`${isActive('/services') ? 'active' : ''} ${
                  openDropdown === 'services' ? 'open' : ''
                }`.trim()}
              >
                <Link to="/services" onClick={(e) => handleMobileDropdown(e, 'services')}>
                  Services <i className="fas fa-chevron-down" style={{ fontSize: 10, marginLeft: 4 }}></i>
                </Link>
                <ul className="dropdown">
                  <li>
                    <Link to="/services">All Services</Link>
                  </li>
                  <li>
                    <Link to="/services#web">Web Development</Link>
                  </li>
                  <li>
                    <Link to="/services#software">Software Development</Link>
                  </li>
                  <li>
                    <Link to="/services#uiux">UI/UX &amp; Branding</Link>
                  </li>
                  <li>
                    <Link to="/services#marketing">Digital Marketing &amp; SEO</Link>
                  </li>
                </ul>
              </li>
              <li
                className={`${
                  ['/about', '/team', '/pricing', '/faq'].includes(pathname) ? 'active' : ''
                } ${openDropdown === 'pages' ? 'open' : ''}`.trim()}
              >
                <Link to="/about" onClick={(e) => handleMobileDropdown(e, 'pages')}>
                  Pages <i className="fas fa-chevron-down" style={{ fontSize: 10, marginLeft: 4 }}></i>
                </Link>
                <ul className="dropdown">
                  <li>
                    <Link to="/about">About Us</Link>
                  </li>
                  <li>
                    <Link to="/team">Our Team</Link>
                  </li>
                  <li>
                    <Link to="/pricing">Pricing</Link>
                  </li>
                  <li>
                    <Link to="/faq">FAQ</Link>
                  </li>
                </ul>
              </li>
              <li className={isActive('/portfolio') ? 'active' : ''}>
                <Link to="/portfolio">Portfolio</Link>
              </li>
              <li className={isActive('/blog') ? 'active' : ''}>
                <Link to="/blog">Blog</Link>
              </li>
              <li className={isActive('/contact') ? 'active' : ''}>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </nav>

          <div className="nav-actions">
            {user ? (
              <div className="user-profile-dropdown" style={{ position: 'relative' }}>
                <button
                  type="button"
                  className="user-avatar-btn"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    background: 'var(--light)',
                    border: '1px solid var(--border)',
                    borderRadius: 999,
                    padding: '4px 12px 4px 4px',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <span>{user.name}</span>
                </button>
                {userMenuOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: '110%',
                      background: 'white',
                      border: '1px solid var(--border)',
                      borderRadius: 12,
                      boxShadow: 'var(--shadow-hover)',
                      padding: 12,
                      minWidth: 180,
                      zIndex: 1000,
                    }}
                  >
                    <div style={{ fontSize: 12, color: '#666', marginBottom: 8 }}>{user.email}</div>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ width: '100%', padding: '6px 12px', fontSize: 13 }}
                      onClick={logout}
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-outline"
                style={{ padding: '8px 16px', fontSize: 13 }}
                onClick={() => setAuthModalOpen(true)}
              >
                Sign In
              </button>
            )}
            <Link to="/contact" className="btn btn-primary">
              Free Quote
            </Link>
            <button
              type="button"
              className={`menu-toggle ${menuOpen ? 'open' : ''}`}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mainNav"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
