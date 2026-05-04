import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import LocomotiveScroll from 'locomotive-scroll';
import Loader from '../components/Loader';
import Footer from '../components/Footer';

export default function Approach() {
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

  const timeline = [
    { num: '01', title: 'Consultation', desc: 'Understanding your vision and constraints before the first drawing.' },
    { num: '02', title: 'Planning', desc: 'Detailed engineering and phasing schedules built for efficiency.' },
    { num: '03', title: 'Procurement', desc: 'Sourcing premium materials through our global supply chain.' },
    { num: '04', title: 'Construction', desc: 'Rigorous on-site execution managed by industry experts.' },
    { num: '05', title: 'Handover', desc: 'Exhaustive quality checks and 12 months of guaranteed support.' },
  ];

  const values = [
    { title: 'Integrity', desc: 'Honest partnerships with full financial transparency on every contract.' },
    { title: 'Precision', desc: 'Engineering excellence that measures success in millimetres, not metres.' },
    { title: 'Innovation', desc: 'Adopting cutting-edge BIM and pre-fab technologies to accelerate delivery.' }
  ];

  return (
    <>
      <Loader locomotiveReady={locoReady} />
      <div data-scroll-container ref={scrollRef}>
        <section data-scroll-section className="hero" style={{ height: '70vh', display: 'flex', alignItems: 'center', backgroundColor: '#0e0e0e' }}>
          <div className="container">
            <span className="eyebrow">Our Methodology</span>
            <h1 style={{ lineHeight: '1' }}>The Roca <br /> <span style={{ color: 'var(--accent)' }}>Approach</span></h1>
          </div>
        </section>

        {/* TIMELINE */}
        <section data-scroll-section className="section-padding">
          <div className="container">
            <span className="eyebrow">Execution</span>
            <h2 style={{ marginBottom: '60px' }}>Project <br /> <span style={{ color: 'var(--accent)' }}>Lifecycle</span></h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
              {timeline.map((step, i) => (
                <div key={i} style={{ padding: '40px', background: 'var(--surface)', borderRadius: '4px' }} data-scroll data-scroll-speed={0.5 + i * 0.1}>
                  <div style={{ fontSize: '14px', color: 'var(--accent)', fontWeight: '700', marginBottom: '20px' }}>{step.num}</div>
                  <h3 style={{ fontSize: '28px', marginBottom: '16px' }}>{step.title}</h3>
                  <p style={{ opacity: 0.6, fontSize: '14px', lineHeight: '1.6' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VALUES (RE-ADDED) */}
        <section data-scroll-section className="section-padding" style={{ borderTop: '1px solid var(--border)' }}>
          <div className="container">
            <span className="eyebrow">Principles</span>
            <h2 style={{ marginBottom: '60px' }}>Core <br /> <span style={{ color: 'var(--accent)' }}>Values</span></h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
              {values.map((v, i) => (
                <div key={i} data-scroll data-scroll-speed="0.5">
                  <h3 style={{ fontSize: '32px', marginBottom: '20px' }}>{v.title}</h3>
                  <div className="gold-line"></div>
                  <p style={{ opacity: 0.7, lineHeight: '1.7' }}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-scroll-section className="section-padding" style={{ backgroundColor: '#0a0a0a' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '80px', alignItems: 'center' }}>
              <div style={{ overflow: 'hidden', borderRadius: '4px' }}>
                <img src="https://cdn.pixabay.com/photo/2020/03/12/13/42/engineer-4925135_1280.jpg" alt="Team" data-scroll data-scroll-speed="-0.5" />
              </div>
              <div>
                <h2 style={{ marginBottom: '32px' }}>People Behind <br /> The Projects</h2>
                <p style={{ opacity: 0.7, lineHeight: '1.8' }}>
                  Our team is comprised of industry veterans, visionary architects, and dedicated project managers. We foster a culture of safety, innovation, and continuous improvement. Every member of the Roca Group is committed to the highest standards of professional excellence.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
