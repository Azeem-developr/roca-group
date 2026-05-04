import { NavLink } from 'react-router-dom';

export default function Footer() {
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/approach', label: 'Approach' },
    { path: '/sectors', label: 'Sectors' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <footer data-scroll-section className="footer section-padding" style={{ backgroundColor: '#050505', borderTop: '1px solid var(--border)', position: 'relative', zIndex: 10 }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '60px' }}>
          <div>
            <div className="logo" style={{ marginBottom: '24px' }}>ROCA <span>GROUP</span></div>
            <p style={{ opacity: 0.6, fontSize: '14px', lineHeight: '1.8' }}>
              Defining excellence in construction since 2005. We build structures that stand the test of time, combining traditional craftsmanship with modern innovation.
            </p>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '24px', fontSize: '16px', color: 'var(--accent)' }}>Quick Links</h4>
            <ul style={{ display: 'grid', gap: '12px' }}>
              {navLinks.map(link => (
                <li key={link.path}>
                  <NavLink to={link.path} style={{ fontSize: '14px', opacity: 0.6, transition: '0.3s' }}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '24px', fontSize: '16px', color: 'var(--accent)' }}>Contact</h4>
            <p style={{ opacity: 0.6, fontSize: '14px', marginBottom: '8px' }}>14 Canary Wharf, London E14 5AB</p>
            <p style={{ opacity: 0.6, fontSize: '14px', marginBottom: '8px' }}>+44 (0)20 7946 0123</p>
            <p style={{ opacity: 0.6, fontSize: '14px' }}>enquiries@rocagroup.co.uk</p>
          </div>

          <div>
            <h4 style={{ marginBottom: '24px', fontSize: '16px', color: 'var(--accent)' }}>Social</h4>
            <div style={{ display: 'flex', gap: '20px' }}>
              <a href="#" style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '700' }}>LinkedIn</a>
              <a href="#" style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '700' }}>Instagram</a>
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', opacity: 0.4, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          <p>© 2025 Roca Group</p>
          <div style={{ display: 'flex', gap: '30px' }}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
