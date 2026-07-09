'use client';

import { motion } from 'framer-motion';
import { BookOpen, User, Calendar, Award } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      id="about"
      className="relative min-h-screen w-full py-24 px-6 md:px-16 lg:px-24 flex flex-col justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background soft glow elements */}
      <div className="absolute top-1/2 left-[-10%] w-[450px] h-[450px] rounded-full filter blur-[150px] bg-accent-blue/5 pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16 text-left">
          <span className="font-mono text-xs text-accent-purple uppercase tracking-[0.3em] font-bold mb-3">
            01 / Identity
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            About Me
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-accent-purple to-accent-blue mt-4"></div>
        </div>

        {/* Bento Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch"
        >
          {/* Main Summary Card (Span 8) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-8 p-8 rounded-2xl glassmorphism flex flex-col justify-between hover-shine-card relative group"
          >
            <div className="flex flex-col">
              <div className="flex items-center gap-3 text-accent-blue mb-6">
                <User size={20} />
                <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">Biography</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                Pioneering Next-Gen Applications & Intelligent Systems
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-normal">
                I am a motivated Computer Science undergraduate student at C. V. Raman Global University, 
                with a deep passion for building high-performance full-stack web architectures and intelligent mobile applications. 
                My focus lies at the intersection of robust backend engines, sleek user interfaces, and automated workflows. 
              </p>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-normal mt-4">
                I thrive in collaborative, high-energy settings where I can apply my expertise in programming languages like Java, 
                Python, JavaScript, and Kotlin to solve complex real-world challenges.
              </p>
            </div>
            
            <div className="mt-8 flex items-center gap-4 text-xs font-mono text-zinc-500">
              <span>DESIGN PHILOSOPHY: CLEAN, MINIMAL, FAST</span>
            </div>
          </motion.div>

          {/* Quick Stats / Highlights Card (Span 4) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-4 p-8 rounded-2xl glassmorphism flex flex-col justify-between hover-shine-card border-l border-white/5"
          >
            <div className="flex flex-col gap-6">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold">Metrics</span>
              
              <div className="flex flex-col">
                <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-white leading-none">
                  8.56
                </span>
                <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest mt-1">B.Tech CGPA</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-white leading-none">
                  3+
                </span>
                <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest mt-1">Core Projects</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500 leading-none">
                  4+
                </span>
                <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest mt-1">Certifications</span>
              </div>
            </div>
          </motion.div>

          {/* Education Card (Span 7) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-7 p-8 rounded-2xl glassmorphism flex flex-col justify-between hover-shine-card"
          >
            <div className="flex flex-col">
              <div className="flex items-center gap-3 text-accent-purple mb-6">
                <BookOpen size={20} />
                <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">Education</span>
              </div>
              
              <h4 className="text-lg sm:text-xl font-bold text-white mb-2">
                Bachelor of Technology in Computer Science
              </h4>
              <p className="text-accent-blue text-sm font-semibold mb-3">
                C. V. Raman Global University
              </p>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                Focusing on algorithms, advanced data structures, database design, software engineering methodologies, 
                and full-stack development technologies. Located in Bhubaneswar, Odisha.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-2 text-xs text-zinc-500 font-mono">
              <Calendar size={14} className="text-zinc-500" />
              <span>Expected Graduation: April 2027</span>
            </div>
          </motion.div>

          {/* Certifications Highlights (Span 5) */}
          <motion.div
            variants={cardVariants}
            className="md:col-span-5 p-8 rounded-2xl glassmorphism flex flex-col justify-between hover-shine-card"
          >
            <div className="flex flex-col">
              <div className="flex items-center gap-3 text-accent-blue mb-6">
                <Award size={20} />
                <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">Key Certifications</span>
              </div>

              <ul className="flex flex-col gap-4">
                <li className="flex flex-col border-b border-white/5 pb-2">
                  <span className="text-xs sm:text-sm text-white font-medium">Innovation Design</span>
                  <span className="text-[10px] text-zinc-500 font-mono uppercase mt-0.5">IIT Bombay (NPTEL)</span>
                </li>
                <li className="flex flex-col border-b border-white/5 pb-2">
                  <span className="text-xs sm:text-sm text-white font-medium">Databases for Developers</span>
                  <span className="text-[10px] text-zinc-500 font-mono uppercase mt-0.5">Oracle Academy</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-xs sm:text-sm text-white font-medium">Java Full Stack Development</span>
                  <span className="text-[10px] text-zinc-500 font-mono uppercase mt-0.5">Seeding Minds</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
