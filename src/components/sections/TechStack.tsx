'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

interface TechItem {
  name: string;
  category: string;
  glowColor: string; // e.g. "rgba(0, 210, 255, 0.15)"
}

function TechCard({ item }: { item: TechItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    // Center glow under cursor
    gsap.to(glow, {
      left: `${x}px`,
      top: `${y}px`,
      opacity: 1,
      duration: 0.1,
    });

    // 3D Tilt calculation
    const rotateX = -((y - height / 2) / (height / 2)) * 12; // max 12 deg
    const rotateY = ((x - width / 2) / (width / 2)) * 12;

    gsap.to(card, {
      rotateX,
      rotateY,
      transformPerspective: 800,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card) return;

    if (glow) {
      gsap.to(glow, { opacity: 0, duration: 0.4 });
    }

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power2.out',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative p-6 rounded-xl glassmorphism-light overflow-hidden flex flex-col justify-between h-32 select-none border border-white/5 cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Dynamic Cursor Spotlight Glow */}
      <div
        ref={glowRef}
        className="absolute w-32 h-32 rounded-full pointer-events-none opacity-0 blur-2xl -translate-x-1/2 -translate-y-1/2"
        style={{
          background: `radial-gradient(circle, ${item.glowColor} 0%, rgba(0,0,0,0) 70%)`,
        }}
      ></div>

      <div className="flex flex-col text-left" style={{ transform: 'translateZ(10px)' }}>
        <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 mb-1">
          {item.category}
        </span>
        <h4 className="text-lg font-black text-white uppercase tracking-wide">
          {item.name}
        </h4>
      </div>

      <div className="flex justify-end items-center" style={{ transform: 'translateZ(15px)' }}>
        <span className="text-[10px] font-mono text-zinc-600 font-bold uppercase group-hover:text-white">Active</span>
      </div>
    </div>
  );
}

export default function TechStack() {
  const techs: TechItem[] = [
    // Languages
    { name: "Java", category: "Language", glowColor: "rgba(0, 210, 255, 0.15)" },
    { name: "Python", category: "Language", glowColor: "rgba(157, 78, 221, 0.15)" },
    { name: "JavaScript", category: "Language", glowColor: "rgba(0, 210, 255, 0.15)" },
    { name: "Kotlin", category: "Language", glowColor: "rgba(157, 78, 221, 0.15)" },
    
    // Frontend
    { name: "React.js", category: "Frontend", glowColor: "rgba(0, 210, 255, 0.15)" },
    { name: "HTML5 / CSS3", category: "Frontend", glowColor: "rgba(157, 78, 221, 0.15)" },
    { name: "Next.js", category: "Frontend", glowColor: "rgba(0, 210, 255, 0.15)" },
    
    // Backend
    { name: "Spring Boot", category: "Backend", glowColor: "rgba(157, 78, 221, 0.15)" },
    { name: "Node.js", category: "Backend", glowColor: "rgba(0, 210, 255, 0.15)" },
    
    // Databases
    { name: "MongoDB", category: "Database", glowColor: "rgba(157, 78, 221, 0.15)" },
    { name: "MySQL", category: "Database", glowColor: "rgba(0, 210, 255, 0.15)" },
    { name: "SQLite", category: "Database", glowColor: "rgba(157, 78, 221, 0.15)" },
  ];

  return (
    <section
      id="tech"
      className="relative min-h-screen w-full py-24 px-6 md:px-16 lg:px-24 flex flex-col justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background glow meshes */}
      <div className="absolute right-[-5%] bottom-[-5%] w-[450px] h-[450px] rounded-full filter blur-[150px] bg-accent-purple/5 pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16 text-left">
          <span className="font-mono text-xs text-accent-blue uppercase tracking-[0.3em] font-bold mb-3">
            05 / Stack
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            Tech Stack
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-accent-blue to-accent-purple mt-4"></div>
        </div>

        {/* Responsive Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {techs.map((tech, idx) => (
            <TechCard key={idx} item={tech} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
