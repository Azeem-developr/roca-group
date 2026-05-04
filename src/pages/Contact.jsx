import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import LocomotiveScroll from 'locomotive-scroll';
import Loader from '../components/Loader';
import Footer from '../components/Footer';

export default function Contact() {
  const scrollRef = useRef(null);
  const [locoReady, setLocoReady] = useState(false);
  const [success, setSuccess] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let scroll;
    const timer = setTimeout(() => {
      scroll = new LocomotiveScroll({ el: scrollRef.current, smooth: true, multiplier: 1, lerp: 0.05 });
      
      scroll.on('scroll', (args) => {
        window.dispatchEvent(new CustomEvent('loco-scroll', { detail: { scroll: args.scroll } }));
      });

      const updateTimer = setTimeout(() => { scroll.update(); setLocoReady(true); }, 800);
      return () => clearTimeout(updateTimer);
    }, 100);
    return () => { clearTimeout(timer); if (scroll) scroll.destroy(); };
  }, [location.pathname]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    e.target.reset();
  };

  return (
    <>
      <Loader locomotiveReady={locoReady} />
      <div data-scroll-container ref={scrollRef}>
        <section data-scroll-section className="hero" style={{ height: '70vh', display: 'flex', alignItems: 'center', backgroundColor: '#0e0e0e' }}>
          <div className="container">
            <span className="eyebrow">Connect</span>
            <h1 style={{ lineHeight: '1' }}>Let's Build <br /> <span style={{ color: 'var(--accent)' }}>Together</span></h1>
          </div>
        </section>

        <section data-scroll-section className="section-padding">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '80px' }}>
              <div data-scroll data-scroll-speed="1">
                <h2 style={{ fontSize: '48px', marginBottom: '32px' }}>Start a Conversation</h2>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '24px' }}>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.5 }}>Full Name</label>
                    <input required type="text" style={{ background: 'var(--surface)', border: '1px solid var(--border)', padding: '16px', color: '#fff', outline: 'none', borderRadius: '4px' }} />
                  </div>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.5 }}>Email Address</label>
                    <input required type="email" style={{ background: 'var(--surface)', border: '1px solid var(--border)', padding: '16px', color: '#fff', outline: 'none', borderRadius: '4px' }} />
                  </div>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.5 }}>Message</label>
                    <textarea required rows="6" style={{ background: 'var(--surface)', border: '1px solid var(--border)', padding: '16px', color: '#fff', outline: 'none', borderRadius: '4px', resize: 'none' }}></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                  {success && <p style={{ color: 'var(--accent)', fontSize: '14px', fontWeight: '700', marginTop: '10px' }}>Thank you. We will be in touch shortly.</p>}
                </form>
              </div>

              <div data-scroll data-scroll-speed="-0.5">
                <div style={{ background: 'var(--surface)', padding: '60px', borderRadius: '4px' }}>
                  <h3 style={{ fontSize: '32px', marginBottom: '40px' }}>Office Info</h3>
                  
                  <div style={{ marginBottom: '32px' }}>
                    <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent)', marginBottom: '8px' }}>Address</p>
                    <p style={{ opacity: 0.7, fontSize: '18px' }}>14 Canary Wharf, <br /> London E14 5AB</p>
                  </div>

                  <div style={{ marginBottom: '32px' }}>
                    <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent)', marginBottom: '8px' }}>Phone</p>
                    <p style={{ opacity: 0.7, fontSize: '18px' }}>+44 (0)20 7946 0123</p>
                  </div>

                  <div>
                    <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent)', marginBottom: '8px' }}>Email</p>
                    <p style={{ opacity: 0.7, fontSize: '18px' }}>enquiries@rocagroup.co.uk</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
