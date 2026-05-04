import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      // In Locomotive Scroll, standard scroll might still trigger if handled correctly,
      // but here we use a fallback check or standard scroll for mobile/non-loco sections
      setScrolled(window.scrollY > 50);
    };

    // Custom event for Locomotive Scroll to communicate with Navbar
    const handleLocoScroll = (e) => {
      if (e.detail && e.detail.scroll) {
        setScrolled(e.detail.scroll.y > 50);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('loco-scroll', handleLocoScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('loco-scroll', handleLocoScroll);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    document.body.style.overflow = '';
  }, [location.pathname]);

  const toggleMobile = () => {
    const nextState = !mobileOpen;
    setMobileOpen(nextState);
    if (nextState) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/approach', label: 'Approach' },
    { path: '/sectors', label: 'Sectors' },
    { path: '/projects', label: 'Projects' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <NavLink to="/" className="logo">
            ROCA <span>GROUP</span>
          </NavLink>

          <div className="nav-links">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                end={link.path === '/'}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <NavLink to="/contact" className="btn btn-outline nav-contact-btn" style={{ padding: '12px 24px', fontSize: '10px' }}>
            Get in Touch
          </NavLink>

          <div className={`mobile-toggle ${mobileOpen ? 'active' : ''}`} onClick={toggleMobile}>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <div className={`mobile-overlay ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-nav-links">
          {navLinks.concat([{ path: '/contact', label: 'Contact' }]).map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className="mobile-nav-link"
              onClick={toggleMobile}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
}
