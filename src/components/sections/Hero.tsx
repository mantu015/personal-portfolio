'use client';

import { useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, Mail } from 'lucide-react';
import Magnetic from '../Magnetic';

const GITHUB_PROFILE = 'https://github.com/mantu015';

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" rx="1" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
import Image from 'next/image';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardParentRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Mouse movement parallax for the background light glows
    const handleParallax = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPercent = (clientX / window.innerWidth - 0.5) * 40; // max 20px offset
      const yPercent = (clientY / window.innerHeight - 0.5) * 40;

      gsap.to('.hero-glow-1', {
        x: xPercent,
        y: yPercent,
        duration: 1.5,
        ease: 'power2.out',
      });
      gsap.to('.hero-glow-2', {
        x: -xPercent,
        y: -yPercent,
        duration: 1.5,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleParallax);
    return () => window.removeEventListener('mousemove', handleParallax);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;
    const rotateX = -(y / (height / 2)) * 12; // tilt max 12 degrees
    const rotateY = (x / (width / 2)) * 12;

    gsap.to(card, {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleCardMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power2.out',
    });
  };

  // Split name for cinematic stagger reveal
  const name = "MangalaKiran Prusty";
  const letters = name.split("");

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between py-12 px-6 md:px-16 lg:px-24 overflow-hidden bg-[#050505]"
    >
      {/* Dynamic ambient lights inside hero */}
      <div className="hero-glow-1 absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full filter blur-[120px] bg-gradient-to-tr from-accent-blue/15 to-transparent pointer-events-none -z-10"></div>
      <div className="hero-glow-2 absolute bottom-[20%] right-[10%] w-[350px] h-[350px] rounded-full filter blur-[120px] bg-gradient-to-tr from-accent-purple/15 to-transparent pointer-events-none -z-10"></div>

      {/* Top Header Navbar */}
      <div className="w-full flex items-center justify-between z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="font-mono text-sm font-semibold tracking-wider text-white"
        >
          MKP<span className="text-accent-blue">.</span>DEV
        </motion.div>
        
        <div className="flex items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="hidden sm:flex items-center gap-6 text-xs font-mono uppercase tracking-[0.2em] text-zinc-400"
          >
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="hover:text-white transition-colors duration-300">About</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }} className="hover:text-white transition-colors duration-300">Skills</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }} className="hover:text-white transition-colors duration-300">Projects</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="hover:text-white transition-colors duration-300">Contact</a>
          </motion.div>

          <div className="flex items-center gap-3">
            <Magnetic>
              <a
                href={GITHUB_PROFILE}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
                title="Visit my GitHub profile"
                className="h-9 w-9 flex items-center justify-center rounded-full glassmorphism text-zinc-400 hover:text-white transition-colors duration-300"
              >
                <GithubIcon size={16} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="https://www.linkedin.com/in/mangal-kiran-prusty-6947452a4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my LinkedIn profile"
                title="Visit my LinkedIn profile"
                className="h-9 w-9 flex items-center justify-center rounded-full glassmorphism text-zinc-400 hover:text-white transition-colors duration-300"
              >
                <LinkedinIcon size={16} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="mailto:mangalkiranp@gmail.com"
                aria-label="Send me an email"
                title="Send me an email"
                className="h-9 w-9 flex items-center justify-center rounded-full glassmorphism text-zinc-400 hover:text-white transition-colors duration-300"
              >
                <Mail size={16} />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Main Hero content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center my-auto z-10 w-full">
        {/* Left text intro */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-center text-left">
          {/* Over-title tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-ping"></span>
            <span className="font-mono text-xs text-accent-blue tracking-[0.25em] uppercase font-bold">
              Available for Full-time Roles
            </span>
          </motion.div>

          {/* Large Header */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05] text-white">
            <span className="block text-zinc-500 font-medium text-lg sm:text-xl font-mono uppercase tracking-[0.3em] mb-4">
              I am
            </span>
            <span className="inline-block">
              {letters.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5 + index * 0.03,
                    ease: [0.215, 0.61, 0.355, 1],
                  }}
                  className="inline-block whitespace-pre"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-6 text-zinc-400 text-base sm:text-lg md:text-xl max-w-xl font-normal leading-relaxed"
          >
            A computer science undergraduate and full-stack software engineer building sleek,
            highly-performant, and visually cinematic digital applications. 
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mt-10 flex flex-wrap gap-4 items-center"
          >
            <Magnetic>
              <a
                href="#projects"
                className="px-8 py-4 rounded-full bg-white text-black font-semibold text-sm tracking-wide shadow-lg shadow-white/5 hover:bg-zinc-200 transition-all duration-300 inline-block clickable"
              >
                View Projects
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="px-8 py-4 rounded-full border border-white/10 glassmorphism text-white font-medium text-sm tracking-wide hover:border-white/20 transition-all duration-300 inline-block clickable"
              >
                Get In Touch
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right 3D Interactive Profile Photo */}
        <div
          ref={cardParentRef}
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
          className="col-span-1 lg:col-span-5 flex justify-center lg:justify-end items-center cursor-grab active:cursor-grabbing perspective-1000"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 25 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            ref={cardRef}
            className="hero-card-3d relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-3xl overflow-hidden glassmorphism flex items-center justify-center p-3 group border border-white/10"
          >
            {/* Holographic inner border lines */}
            <div className="absolute inset-0 border border-gradient-to-tr from-accent-blue/40 to-accent-purple/40 rounded-3xl pointer-events-none z-10 m-1 opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Profile Photo Element */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-black/40">
              <Image
                src="/profile.jpg"
                alt="MangalaKiran Prusty Portrait"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105 saturate-75 brightness-95 group-hover:saturate-100"
              />
              
              {/* Dark overlay with dynamic color shifts */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 z-10"></div>
              
              {/* Glitch/Scanline overlays */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,6px_100%] pointer-events-none opacity-40"></div>
            </div>

            {/* Floating details banner (3D depth effect) */}
            <div
              className="hero-card-badge absolute bottom-6 left-6 right-6 p-4 rounded-xl glassmorphism z-20 flex justify-between items-center border border-white/5 transition-transform duration-300"
            >
              <div className="flex flex-col text-left">
                <span className="font-mono text-[9px] text-accent-blue tracking-[0.2em] uppercase font-bold">Location</span>
                <span className="text-xs text-white font-medium">Bhubaneswar, IN</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="font-mono text-[9px] text-accent-purple tracking-[0.2em] uppercase font-bold">B.Tech</span>
                <span className="text-xs text-zinc-300 font-medium">Graduation 2027</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer Scroll Down CTA */}
      <div className="w-full flex justify-between items-center mt-12 z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="hidden md:flex items-center gap-3 font-mono text-[9px] text-zinc-500 uppercase tracking-[0.2em]"
        >
          <span>Scroll down to enter the grid</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 1.6,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="mx-auto md:mx-0"
        >
          <a
            href="#about"
            aria-label="Scroll to the about section"
            title="Scroll to the about section"
            className="flex items-center justify-center h-10 w-10 rounded-full border border-white/10 glassmorphism text-zinc-400 hover:text-white transition-colors duration-300 clickable"
          >
            <ArrowDown size={16} />
          </a>
        </motion.div>

        <div className="hidden md:block font-mono text-[9px] text-zinc-500 tracking-[0.2em] uppercase">
          Build 02.26
        </div>
      </div>
    </section>
  );
}
