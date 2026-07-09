'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Set initial position centered
    gsap.set(dot, { xPercent: -50, yPercent: -50 });
    gsap.set(ring, { xPercent: -50, yPercent: -50 });

    const onMouseMove = (e: MouseEvent) => {
      // Instant follow for the inner dot
      gsap.to(dot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0,
      });

      // Butter-smooth follow for the outer ring
      gsap.to(ring, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.2,
        ease: 'power3.out',
      });
    };

    const onMouseEnterLink = () => {
      dot.classList.add('active');
      ring.classList.add('active');
    };

    const onMouseLeaveLink = () => {
      dot.classList.remove('active');
      ring.classList.remove('active');
    };

    window.addEventListener('mousemove', onMouseMove);

    // Watch all clickables (links, buttons, custom inputs, clickable elements)
    const attachListeners = () => {
      const clickables = document.querySelectorAll('a, button, input, textarea, select, [role="button"], .clickable');
      clickables.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnterLink);
        el.addEventListener('mouseleave', onMouseLeaveLink);
      });
    };

    attachListeners();

    // Observe layout updates to wire up dynamic content automatically
    const observer = new MutationObserver(() => {
      attachListeners();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      observer.disconnect();
      const clickables = document.querySelectorAll('a, button, input, textarea, select, [role="button"], .clickable');
      clickables.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterLink);
        el.removeEventListener('mouseleave', onMouseLeaveLink);
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="custom-cursor hidden md:block" />
      <div ref={ringRef} className="custom-cursor-follower hidden md:block" />
    </>
  );
}
