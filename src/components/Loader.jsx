import { useEffect, useState } from 'react';
import { gsap } from 'gsap';

export default function Loader({ locomotiveReady }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Force completion after 3 seconds if locomotive is taking too long
    const timeout = setTimeout(() => {
      if (!done) setDone(true);
    }, 3000);

    if (locomotiveReady) {
      const tl = gsap.timeline({
        onComplete: () => {
          clearTimeout(timeout);
          setDone(true);
        }
      });

      tl.to('.loader-bar', {
        width: '100%',
        duration: 1.2,
        ease: 'power4.inOut'
      })
      .to('.loader-text', {
        opacity: 0,
        y: -100,
        duration: 0.8,
        ease: 'power4.inOut'
      }, '-=0.2')
      .to('.loader-wrap', {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.1')
      .set('.loader-wrap', { visibility: 'hidden' });
    }

    return () => clearTimeout(timeout);
  }, [locomotiveReady, done]);

  if (done) return null;

  return (
    <div className="loader-wrap">
      <div className="loader-text">
        <div style={{ color: 'var(--fg)' }}>ROCA</div>
      </div>
      <div className="loader-bar-bg">
        <div className="loader-bar"></div>
      </div>
    </div>
  );
}
