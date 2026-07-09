'use client';

import { motion } from 'framer-motion';

interface Skill {
  name: string;
  level: number; // percentage (0 - 100)
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: "Programming",
      skills: [
        { name: "Java", level: 85 },
        { name: "Python", level: 80 },
        { name: "JavaScript", level: 85 },
        { name: "Kotlin", level: 65 },
        { name: "SQL", level: 75 },
      ],
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", level: 90 },
        { name: "HTML5 & CSS3", level: 95 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Next.js", level: 80 },
      ],
    },
    {
      title: "Backend & Databases",
      skills: [
        { name: "Spring Boot", level: 75 },
        { name: "Node.js", level: 70 },
        { name: "MongoDB", level: 75 },
        { name: "MySQL / SQLite", level: 80 },
      ],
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

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full py-24 px-6 md:px-16 lg:px-24 flex flex-col justify-center bg-[#050505] overflow-hidden"
    >
      {/* Background neon glows */}
      <div className="absolute right-[-10%] top-[10%] w-[400px] h-[400px] rounded-full filter blur-[150px] bg-accent-purple/5 pointer-events-none -z-10"></div>
      
      <div className="max-w-6xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16 text-left">
          <span className="font-mono text-xs text-accent-blue uppercase tracking-[0.3em] font-bold mb-3">
            02 / Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
            Technical Skills
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-accent-blue to-accent-purple mt-4"></div>
        </div>

        {/* Skill Groups Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start"
        >
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={categoryVariants}
              className="p-8 rounded-2xl glassmorphism hover-shine-card flex flex-col"
            >
              <h3 className="text-lg font-mono uppercase tracking-[0.15em] text-white border-b border-white/5 pb-4 mb-6 font-bold flex justify-between items-center">
                <span>{cat.title}</span>
                <span className="text-[10px] text-zinc-500">0{idx + 1}</span>
              </h3>

              <div className="flex flex-col gap-6">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex flex-col">
                    {/* Skill Info */}
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono text-zinc-500 font-bold">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Track */}
                    <div className="h-2 w-full rounded-full overflow-hidden border border-white/10 bg-zinc-900/90 shadow-[inset_0_1px_2px_rgba(255,255,255,0.08)] relative">
                      {/* Animating Fill */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 * sIdx }}
                        className="h-full rounded-full relative bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-cyan-400 shadow-[0_0_16px_rgba(0,210,255,0.35)]"
                      >
                        {/* Glow tip at the end of progress */}
                        <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/90 blur-[3px] opacity-90"></div>
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
