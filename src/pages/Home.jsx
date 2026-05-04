import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import LocomotiveScroll from 'locomotive-scroll';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import Footer from '../components/Footer';
import 'locomotive-scroll/dist/locomotive-scroll.css';

export default function Home() {
  const scrollRef = useRef(null);
  const [locoReady, setLocoReady] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let scroll;
    const timer = setTimeout(() => {
      scroll = new LocomotiveScroll({
        el: scrollRef.current,
        smooth: true,
        multiplier: 1,
        lerp: 0.05,
        smartphone: { smooth: true },
        tablet: { smooth: true }
      });

      // Dispatch scroll event for Navbar
      scroll.on('scroll', (args) => {
        window.dispatchEvent(new CustomEvent('loco-scroll', { detail: { scroll: args.scroll } }));
      });

      const updateTimer = setTimeout(() => {
        scroll.update();
        setLocoReady(true);
      }, 800);

      return () => clearTimeout(updateTimer);
    }, 100);

    return () => {
      clearTimeout(timer);
      if (scroll) scroll.destroy();
    };
  }, [location.pathname]);

  const testimonials = [
    { name: 'James Whitmore', title: 'CEO · Whitmore Dev', quote: 'Roca Group delivered our flagship HQ with exceptional quality. Truly world-class craftsmanship.' },
    { name: 'Sarah Mitchell', title: 'Director · Apex Living', quote: 'Their attention to detail and adherence to deadlines is unmatched in the industry today.' }
  ];

  return (
    <>
      <Loader locomotiveReady={locoReady} />
      <div data-scroll-container ref={scrollRef}>
        
        {/* HERO SECTION */}
        <section className="hero" data-scroll-section style={{ height: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: -1 }}>
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} 
              alt="Architecture"
              data-scroll
              data-scroll-speed="-2"
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(11,11,11,0.8), rgba(11,11,11,0.2), rgba(11,11,11,1))' }}></div>
          </div>

          <div className="container">
            <div style={{ maxWidth: '900px' }}>
              <span className="eyebrow" data-scroll data-scroll-speed="1">Established 2005</span>
              <h1 style={{ lineHeight: '0.85', marginBottom: '40px' }} data-scroll data-scroll-speed="2">
                Building <br />
                <span style={{ color: 'var(--accent)' }}>Defining</span> <br />
                The Future
              </h1>
              <div className="hero-btns" data-scroll data-scroll-speed="1.5">
                <Link to="/projects" className="btn btn-primary">Our Portfolio</Link>
                <Link to="/approach" className="btn btn-outline">Our Approach</Link>
              </div>
            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section data-scroll-section className="section-padding" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
              {[
                { val: '200+', label: 'Projects Completed' },
                { val: '18+', label: 'Years of Mastery' },
                { val: '12', label: 'Active Sectors' },
                { val: '98%', label: 'Client Retention' }
              ].map((stat, i) => (
                <div key={i} data-scroll data-scroll-speed={1 + i * 0.2}>
                  <h3 style={{ fontSize: '48px', color: 'var(--accent)', marginBottom: '8px' }}>{stat.val}</h3>
                  <p style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.6 }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CRAFTED SECTION */}
        <section data-scroll-section className="section-padding">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '80px', alignItems: 'center' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ overflow: 'hidden', borderRadius: '4px' }}>
                  <img 
                    src="https://cdn.pixabay.com/photo/2020/03/12/13/42/engineer-4925135_1280.jpg" 
                    alt="Craftsmanship" 
                    data-scroll 
                    data-scroll-speed="1.2"
                  />
                </div>
                <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', border: '1px solid var(--accent)', zIndex: -1 }} data-scroll data-scroll-speed="-0.5"></div>
              </div>

              <div>
                <span className="eyebrow">Our Philosophy</span>
                <h2 style={{ marginBottom: '32px' }}>Crafted with Purpose, <br /> Built with Precision</h2>
                <div className="gold-line"></div>
                <p style={{ opacity: 0.7, lineHeight: '1.8', marginBottom: '40px' }}>
                  Since 2005, Roca Group has been at the forefront of the UK's construction industry. We believe that every brick laid is a commitment to quality and every structure built is a legacy in the making. Our approach combines rigorous engineering with visionary design to deliver outcomes that exceed expectations.
                </p>
                <Link to="/approach" className="btn btn-outline">Explore Strategy</Link>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION (RE-ADDED) */}
        <section data-scroll-section className="section-padding" style={{ backgroundColor: '#0a0a0a' }}>
          <div className="container">
            <span className="eyebrow">Endorsements</span>
            <h2 style={{ marginBottom: '60px' }}>What Our <br /> Clients <span style={{ color: 'var(--accent)' }}>Say</span></h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px' }}>
              {testimonials.map((t, i) => (
                <div key={i} style={{ background: 'var(--surface)', padding: '60px', borderRadius: '4px' }} data-scroll data-scroll-speed={0.5 + i * 0.2}>
                  <p className="font-serif" style={{ fontSize: '24px', fontStyle: 'italic', marginBottom: '40px', opacity: 0.8 }}>"{t.quote}"</p>
                  <div>
                    <h4 style={{ fontSize: '18px', color: 'var(--accent)', marginBottom: '4px' }}>{t.name}</h4>
                    <p style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.5 }}>{t.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTORS PREVIEW */}
        <section data-scroll-section className="section-padding">
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px' }}>
              <div>
                <span className="eyebrow">Expertise</span>
                <h2 style={{ fontSize: '64px' }}>Industries We <br /> <span style={{ color: 'var(--accent)' }}>Transform</span></h2>
              </div>
              <Link to="/sectors" style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid var(--accent)', paddingBottom: '8px' }}>View All Sectors</Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}>
              {[
                { title: 'Commercial', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800' },
                { title: 'Residential', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800' },
                { title: 'Infrastructure', img: 'https://www.smrholdings.in/images/benefits-ready-to-move-villas-bandlaguda-tspa-junction.jpg' }
              ].map((sector, i) => (
                <div key={i} style={{ position: 'relative', height: '500px', overflow: 'hidden', borderRadius: '4px' }} className="sector-card">
                  <img src={sector.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={sector.title} data-scroll data-scroll-speed={0.5 + i * 0.2} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', display: 'flex', alignItems: 'flex-end', padding: '40px' }}>
                    <h3 style={{ fontSize: '32px' }}>{sector.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section data-scroll-section className="section-padding" style={{ backgroundColor: 'var(--accent)', color: 'var(--bg)', textAlign: 'center' }}>
          <div className="container">
            <h2 style={{ fontSize: 'clamp(40px, 8vw, 100px)', marginBottom: '40px' }} data-scroll data-scroll-speed="1">Ready to build <br /> your vision?</h2>
            <Link to="/contact" className="btn btn-outline" style={{ borderColor: 'var(--bg)', color: 'var(--bg)' }}>Start a Conversation</Link>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
