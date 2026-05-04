import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import LocomotiveScroll from 'locomotive-scroll';
import Loader from '../components/Loader';
import Footer from '../components/Footer';

export default function Projects() {
  const scrollRef = useRef(null);
  const [locoReady, setLocoReady] = useState(false);
  const [activeTab, setActiveTab] = useState('current');
  const location = useLocation();

  useEffect(() => {
    let scroll;
    const timer = setTimeout(() => {
      scroll = new LocomotiveScroll({
        el: scrollRef.current,
        smooth: true,
        multiplier: 1,
        lerp: 0.05
      });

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

  const currentProjects = [
    { name: 'Kingsgate Tower', city: 'London', type: 'Commercial', progress: 72, img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200' },
    { name: 'Elmwood Phase III', city: 'Manchester', type: 'Residential', progress: 45, img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200' },
    { name: 'Northern Relief Road', city: 'Leeds', type: 'Infrastructure', progress: 88, img: 'https://cdn.pixabay.com/photo/2021/12/24/20/22/arches-6891727_1280.jpg' },
    { name: 'Oakfield Academy', city: 'Birmingham', type: 'Education', progress: 30, img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200' },
  ];

  const completedProjects = [
    { name: 'Meridian Tower', year: '2023', type: 'Commercial', value: '£42M', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1200' },
    { name: 'Harbour View', year: '2022', type: 'Residential', value: '£22M', img: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200' },
    { name: 'River Crossing', year: '2022', type: 'Infrastructure', value: '£19M', img: 'https://www.smrholdings.in/images/benefits-ready-to-move-villas-bandlaguda-tspa-junction.jpg' },
    { name: 'Grand Park Hotel', year: '2021', type: 'Hospitality', value: '£31M', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200' },
  ];

  return (
    <>
      <Loader locomotiveReady={locoReady} />
      <div data-scroll-container ref={scrollRef}>
        <section data-scroll-section className="hero" style={{ height: '70vh', display: 'flex', alignItems: 'center', backgroundColor: '#0e0e0e' }}>
          <div className="container">
            <span className="eyebrow">Portfolio</span>
            <h1 style={{ lineHeight: '1' }}>Building <br /> <span style={{ color: 'var(--accent)' }}>Landmarks</span></h1>
          </div>
        </section>

        <section data-scroll-section className="section-padding">
          <div className="container">
            <div style={{ display: 'flex', gap: '40px', marginBottom: '60px', borderBottom: '1px solid var(--border)' }}>
              <button 
                onClick={() => setActiveTab('current')}
                style={{ background: 'none', border: 'none', padding: '20px 0', cursor: 'pointer', color: activeTab === 'current' ? 'var(--accent)' : 'var(--fg)', fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: activeTab === 'current' ? '2px solid var(--accent)' : '2px solid transparent', transition: '0.3s' }}
              >
                Current Projects
              </button>
              <button 
                onClick={() => setActiveTab('completed')}
                style={{ background: 'none', border: 'none', padding: '20px 0', cursor: 'pointer', color: activeTab === 'completed' ? 'var(--accent)' : 'var(--fg)', fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: activeTab === 'completed' ? '2px solid var(--accent)' : '2px solid transparent', transition: '0.3s' }}
              >
                Completed Projects
              </button>
            </div>

            {activeTab === 'current' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px' }}>
                {currentProjects.map((p, i) => (
                  <div key={i} className="project-card" data-scroll data-scroll-speed={0.2 + (i % 2) * 0.2}>
                    <div style={{ height: '400px', overflow: 'hidden', borderRadius: '4px', marginBottom: '24px' }}>
                      <img src={p.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={p.name} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ fontSize: '28px', marginBottom: '8px' }}>{p.name}</h3>
                        <p style={{ opacity: 0.5, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>{p.type} — {p.city}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--accent)' }}>{p.progress}%</div>
                        <div style={{ width: '100px', height: '2px', background: 'var(--border)', marginTop: '8px', position: 'relative' }}>
                          <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', background: 'var(--accent)', width: `${p.progress}%` }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
                {completedProjects.map((p, i) => (
                  <div key={i} className="project-card" data-scroll data-scroll-speed={0.2 + (i % 3) * 0.1}>
                    <div style={{ height: '350px', overflow: 'hidden', borderRadius: '4px', marginBottom: '24px' }}>
                      <img src={p.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={p.name} />
                    </div>
                    <h3 style={{ fontSize: '26px', marginBottom: '8px' }}>{p.name}</h3>
                    <p style={{ opacity: 0.5, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>{p.type} | {p.year} | {p.value}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
