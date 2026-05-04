import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import LocomotiveScroll from 'locomotive-scroll';
import Loader from '../components/Loader';
import Footer from '../components/Footer';

export default function Sectors() {
  const scrollRef = useRef(null);
  const [locoReady, setLocoReady] = useState(false);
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

  const sectors = [
    { title: 'Commercial', desc: 'Inspiring productivity through landmark assets and premium office environments.', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800' },
    { title: 'Residential', desc: 'Defining modern living with luxury apartments and sustainable community housing.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800' },
    { title: 'Infrastructure', desc: 'Connecting communities through critical builds including bridges and dual carriageways.', img: 'https://www.smrholdings.in/images/benefits-ready-to-move-villas-bandlaguda-tspa-junction.jpg' },
    { title: 'Industrial', desc: 'Efficiency-driven facilities for global scale logistics and high-tech manufacturing.', img: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=800' },
    { title: 'Healthcare', desc: 'Precision-built environments for patient care, research, and medical excellence.', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800' },
    { title: 'Hospitality', desc: 'Crafting luxury experiences in landmark hotels and world-class leisure venues.', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800' }
  ];

  return (
    <>
      <Loader locomotiveReady={locoReady} />
      <div data-scroll-container ref={scrollRef}>
        <section data-scroll-section className="hero" style={{ height: '70vh', display: 'flex', alignItems: 'center', backgroundColor: '#0e0e0e' }}>
          <div className="container">
            <span className="eyebrow">Our Expertise</span>
            <h1 style={{ lineHeight: '1' }}>Diverse <br /> <span style={{ color: 'var(--accent)' }}>Expertise</span></h1>
          </div>
        </section>

        <section data-scroll-section className="section-padding">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
              {sectors.map((sector, i) => (
                <div key={i} className="sector-card" style={{ height: '600px', position: 'relative', overflow: 'hidden', borderRadius: '4px' }} data-scroll data-scroll-speed={0.3 + (i % 2) * 0.4}>
                  <img src={sector.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={sector.title} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.95), transparent)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '40px' }}>
                    <h3 style={{ fontSize: '32px', marginBottom: '16px' }}>{sector.title}</h3>
                    <p style={{ opacity: 0.6, fontSize: '14px', lineHeight: '1.6', maxWidth: '400px' }}>{sector.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
