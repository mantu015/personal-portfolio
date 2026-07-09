'use client';

import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Layout & Core components
import WebGLCanvas from '@/components/WebGLCanvas';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';

// Section components
import Preloader from '@/components/sections/Preloader';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Timeline from '@/components/sections/Timeline';
import TechStack from '@/components/sections/TechStack';
import Achievements from '@/components/sections/Achievements';
import Contact from '@/components/sections/Contact';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      // Connect dynamic scroll progress line width to scroll triggers
      const progressAnim = gsap.to('.scroll-progress', {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });

      return () => {
        progressAnim.scrollTrigger?.kill();
        progressAnim.kill();
      };
    }
  }, [isLoaded]);

  return (
    <>
      {/* Top sticky scroll indicator */}
      {isLoaded && <div className="scroll-progress" />}

      {/* Futuristic WebGL background */}
      <WebGLCanvas />

      {/* Smooth Cursor trail follower */}
      <CustomCursor />

      {/* Preloading screen */}
      {!isLoaded && <Preloader onComplete={() => setIsLoaded(true)} />}

      {/* Page Content wrapped in smooth-scroll engine */}
      {isLoaded && (
        <SmoothScroll>
          <div className="flex flex-col w-full relative z-10 overflow-x-hidden">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Timeline />
            <TechStack />
            <Achievements />
            <Contact />
          </div>
        </SmoothScroll>
      )}
    </>
  );
}
