import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export let Settings = () => {
  const containerRef = useRef(null);
  const overlayRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const content = contentRef.current;
    const container = containerRef.current;

    // Set initial styles
    gsap.set(overlay, { 
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      zIndex: 100,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white',
      fontSize: '3rem'
    });

    // Create scroll animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        pin: true,
        anticipatePin: 1
      }
    });

    // Animate overlay opacity
    tl.to(overlay, {
      opacity: 0,
      duration: 1,
      ease: 'power2.inOut'
    });

    // Animate overlay content
    tl.to(overlay.querySelector('.overlay-content'), {
      y: -100,
      opacity: 0,
      duration: 0.5
    }, 0);

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <div ref={overlayRef}>
        <div className="overlay-content">Scroll Down</div>
      </div>
      
      <div ref={contentRef} style={{ minHeight: '200vh', padding: '20px' }}>
        <h1>Main Content</h1>
        <p>Your content here...</p>
      </div>
    </div>
  );
};

// export default ScrollOverlay;