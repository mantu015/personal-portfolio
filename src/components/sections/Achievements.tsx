'use client';

import { motion } from 'framer-motion';
import { Award, ShieldCheck, Trophy, Sparkles } from 'lucide-react';

interface Achievement {
  title: string;
  provider: string;
  detail: string;
  icon: React.ReactNode;
}

export default function Achievements() {
  const certifications: Achievement[] = [
    {
      title: "Innovation Design",
      provider: "NPTEL – IIT Bombay",
      detail: "Completed specialized training in Design Thinking, user empathy, prototyping, and user-centric architecture formulation.",
      icon: <Sparkles size={20} className="text-accent-blue" />,
    },
    {
      title: "Databases for Developers: Next Level",
      provider: "Oracle (Taught by Chris Saxon)",
      detail: "Mastered advanced SQL queries, window functions, relational database normalization, indexing strategies, and query optimizations.",
      icon: <ShieldCheck size={20} className="text-accent-purple" />,
    },
    {
      title: "Basic SQL Certification",
      provider: "HackerRank",
      detail: "Verified expertise in standard queries, subqueries, relational filters, aggregations, and data formatting procedures.",
      icon: <Trophy size={20} className="text-accent-blue" />,
    },
    {
      title: "Java Full Stack Development & DSA",
      provider: "Seeding Minds",
      detail: "Rigorous program in object-oriented programming, data structures, backend service configuration, and algorithms analysis.",
      icon: <Award size={20} className="text-accent-purple" />,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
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
      id="achievements"
      className="relative min-h-screen w-full py-24 px-6 md:px-16 lg:px-24 flex flex-col justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute left-[30%] top-[-10%] w-[500px] h-[500px] rounded-full filter blur-[160px] bg-accent-blue/5 pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16 text-left">
          <span className="font-mono text-xs text-accent-purple uppercase tracking-[0.3em] font-bold mb-3">
            06 / Merits
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            Certifications
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-accent-purple to-accent-blue mt-4"></div>
        </div>

        {/* Certifications Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="p-8 rounded-2xl glassmorphism hover-shine-card flex flex-col justify-between"
            >
              <div className="flex flex-col text-left">
                {/* Header Icon + Provider */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                    {cert.icon}
                  </div>
                  <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase font-semibold">
                    Verified Credential
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 uppercase tracking-wide">
                  {cert.title}
                </h3>
                <span className="text-xs text-accent-blue font-semibold mb-4 block">
                  {cert.provider}
                </span>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-normal">
                  {cert.detail}
                </p>
              </div>

              <div className="mt-8 flex justify-end">
                <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
                  Status: Active
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
