'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Code, Cpu, Award } from 'lucide-react';

interface TimelineItem {
  year: string;
  title: string;
  institution: string;
  description: string;
  icon: React.ReactNode;
}

export default function Timeline() {
  const timelineData: TimelineItem[] = [
    {
      year: "2027 (Expected)",
      title: "Bachelor of Technology in Computer Science",
      institution: "C. V. Raman Global University, Bhubaneswar",
      description: "Nearing completion of undergraduate degree focusing on Software Engineering, Database Systems, Advanced Algorithm Design, and Machine Learning.",
      icon: <GraduationCap size={16} className="text-accent-blue" />,
    },
    {
      year: "2025",
      title: "AI Job Agent Development & Selenium Automation",
      institution: "Independent Project",
      description: "Designed a vector-matching algorithm to parser and map resumes utilizing Natural Language Processing (NLP) workflows, automating applications autonomously.",
      icon: <Cpu size={16} className="text-accent-purple" />,
    },
    {
      year: "2024",
      title: "Event Organizer & Spring Boot Architectures",
      institution: "Academic Portfolio Project",
      description: "Developed and launched RESTful backend architectures, integrating SQLite with birthday/anniversary automatic scheduling capabilities.",
      icon: <Code size={16} className="text-accent-blue" />,
    },
    {
      year: "2024",
      title: "Professional Database Certifications",
      institution: "Oracle & HackerRank",
      description: "Earned Oracle Databases for Developers next-level qualification and HackerRank Basic SQL certification to master enterprise relational systems.",
      icon: <Award size={16} className="text-accent-purple" />,
    },
  ];

  return (
    <section
      id="timeline"
      className="relative min-h-screen w-full py-24 px-6 md:px-16 lg:px-24 flex flex-col justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute left-[5%] bottom-[10%] w-[350px] h-[350px] rounded-full filter blur-[150px] bg-accent-blue/5 pointer-events-none -z-10"></div>

      <div className="max-w-4xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-20 text-center items-center">
          <span className="font-mono text-xs text-accent-purple uppercase tracking-[0.3em] font-bold mb-3">
            04 / Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            Experience Timeline
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-accent-purple to-accent-blue mt-4"></div>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 pl-8 md:pl-12 flex flex-col gap-12">
          {/* Pulsing neon vertical glow trail */}
          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent-blue via-accent-purple to-transparent -translate-x-[1px]"></div>

          {timelineData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col md:flex-row gap-4 md:gap-8 items-start"
            >
              {/* Year stamp (Desktop only absolute position left of line) */}
              <div className="hidden md:block absolute right-full mr-12 text-right w-24">
                <span className="font-mono text-sm font-bold text-accent-blue block">{item.year}</span>
                <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block mt-1">Milestone</span>
              </div>

              {/* Pulsing Node Dot */}
              <div className="absolute left-0 -translate-x-[41px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#050505] border border-white/20 z-10 group-hover:border-accent-blue transition-colors duration-300">
                <div className="h-2 w-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple animate-pulse"></div>
              </div>

              {/* Card content */}
              <div className="w-full p-6 rounded-2xl glassmorphism hover-shine-card">
                <div className="flex flex-col text-left">
                  {/* Mobile Year stamp */}
                  <span className="font-mono text-xs text-accent-blue font-bold md:hidden mb-2">{item.year}</span>
                  
                  <div className="flex items-center gap-3 mb-2">
                    {item.icon}
                    <h3 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-xs text-zinc-400 font-medium mb-3 block">
                    {item.institution}
                  </span>
                  <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
