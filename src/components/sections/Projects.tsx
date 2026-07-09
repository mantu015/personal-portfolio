'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code, Cpu, Smartphone } from 'lucide-react';
import Image from 'next/image';

const GITHUB_PROFILE = 'https://github.com/mantu015';

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  description: string;
  type: string;
  image: string;
  tags: string[];
  features: string[];
  github: string;
  demo?: string;
  icon: React.ReactNode;
  accentLabel: string;
  stat: string;
}

const projects: Project[] = [
  {
    title: "Autonomous Job Application Agent",
    description: "An AI-powered automation engine that parses user profiles, crawls online boards, matches profiles, and automates job applications dynamically using Selenium and NLP.",
    type: "Artificial Intelligence / Automation",
    image: "/project1.svg",
    tags: ["Python", "Machine Learning", "NLP", "Selenium", "MongoDB"],
    features: [
      "Resume parsing that turns messy profiles into a structured skill graph",
      "Vector-based matching that recommends better-fit opportunities",
      "Autonomous workflow automation for applications and follow-ups"
    ],
    github: GITHUB_PROFILE,
    icon: <Cpu size={24} className="text-accent-blue" />,
    accentLabel: "AI-driven workflow",
    stat: "Automates outreach end-to-end",
  },
  {
    title: "Event Organizer Web Platform",
    description: "A secure calendar and planner application designed to manage and schedule custom events, birthdays, and anniversaries with Spring Boot REST APIs.",
    type: "Full Stack Web Application",
    image: "/project2.svg",
    tags: ["React.js", "Spring Boot", "SQLite", "RESTful APIs"],
    features: [
      "A polished event dashboard for planning milestones and reminders",
      "A scalable Spring Boot API layer for managing schedules and guests",
      "Secure data storage for personal events and shared calendars"
    ],
    github: GITHUB_PROFILE,
    icon: <Code size={24} className="text-accent-purple" />,
    accentLabel: "Product experience",
    stat: "Designed for calm planning",
  },
  {
    title: "Mobile Timer Application",
    description: "A highly responsive countdown and count-up utility mobile application incorporating background threading, custom visual alerts, and persistent system triggers.",
    type: "Mobile Development",
    image: "/project3.svg",
    tags: ["Kotlin", "Android SDK", "DBMS", "Notifications API"],
    features: [
      "A distraction-free timer experience with focus and break modes",
      "Persistent notifications and smart alerts during long sessions",
      "An accessibility-first UI designed for daily productivity"
    ],
    github: GITHUB_PROFILE,
    icon: <Smartphone size={24} className="text-accent-blue" />,
    accentLabel: "Focus-first utility",
    stat: "Built for deep work sessions",
  },
];

function DesktopProjectPanel({ project, index }: { project: Project; index: number }) {
  return (
    <div
      className={`project-card-horizontal w-screen h-screen shrink-0 flex flex-col justify-center px-12 lg:px-24 py-16 relative ${index % 2 === 1 ? 'md:grid-flow-col-dense' : ''}`}
    >
      <div className="absolute top-[20%] left-[30%] w-[350px] h-[350px] rounded-full filter blur-[140px] bg-accent-blue/5 pointer-events-none -z-10" />
      <div className="max-w-6xl mx-auto w-full grid grid-cols-12 gap-12 items-center">
        <div className={`col-span-6 flex flex-col text-left ${index % 2 === 1 ? 'md:col-start-7' : ''}`}>
          <div className="flex items-center gap-3 mb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              {project.icon}
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-[0.35em]">Case study · {index + 1}/3</span>
              <span className="font-mono text-[11px] text-cyan-200 uppercase tracking-[0.3em]">{project.type}</span>
            </div>
          </div>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.3em] text-cyan-200">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            {project.accentLabel}
          </div>

          <h3 className="text-3xl lg:text-5xl font-black text-white tracking-tight uppercase mb-5 leading-none">
            {project.title}
          </h3>
          <p className="text-zinc-400 text-sm lg:text-base leading-relaxed mb-6 font-normal">
            {project.description}
          </p>

          <ul className="flex flex-col gap-3 mb-8">
            {project.features.map((feat, fIdx) => (
              <li key={fIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                <span className="text-accent-blue mt-0.5">•</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag, tIdx) => (
              <span
                key={tIdx}
                className="px-3 py-1 text-[10px] font-mono tracking-wider uppercase bg-white/5 border border-white/5 rounded-full text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 glassmorphism hover:border-white/20 text-xs font-semibold text-white tracking-wide transition-all clickable"
          >
            <GithubIcon size={14} />
            Codebase
          </a>
        </div>

        <div className="col-span-6 flex justify-center">
          <div className="relative w-full aspect-video rounded-[32px] overflow-hidden border border-white/10 bg-[#0a0a0a]/80 p-2.5 shadow-[0_30px_100px_rgba(0,0,0,0.5)] group">
            <div className="project-card-glow absolute -left-10 top-10 h-32 w-32 rounded-full bg-cyan-500/15 blur-3xl" />
            <div className="project-card-glow absolute -right-10 bottom-10 h-28 w-28 rounded-full bg-violet-500/15 blur-3xl" />

            <div className="project-visual relative w-full h-full rounded-[26px] overflow-hidden border border-white/10 bg-[#07101f] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#050505]/35 via-transparent to-transparent opacity-80" />
              <div className="absolute inset-x-4 top-4 h-1.5 rounded-full bg-white/10" />
              <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-200 backdrop-blur-sm">
                {project.accentLabel}
              </div>
              <div className="absolute right-4 bottom-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-200 backdrop-blur-sm max-w-[48%] truncate">
                {project.stat}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileProjectCard({ project }: { project: Project }) {
  return (
    <div className="p-6 rounded-2xl glassmorphism flex flex-col">
      <div className="relative w-full aspect-video rounded-[24px] overflow-hidden mb-6 border border-white/10 bg-[#0a0a0a]/80 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
        <div className="project-visual relative w-full h-full rounded-[20px] overflow-hidden border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(0,210,255,0.2),_transparent_42%),linear-gradient(135deg,_#0d1728,_#05070d)]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
          <div className="project-label-pill absolute left-3 top-3">{project.accentLabel}</div>
          <div className="project-stat-pill absolute right-3 bottom-3">{project.stat}</div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        {project.icon}
        <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">{project.type}</span>
      </div>

      <h3 className="text-xl font-bold text-white mb-4 uppercase">{project.title}</h3>
      <p className="text-zinc-400 text-xs leading-relaxed mb-6">{project.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.tags.map((tag, tIdx) => (
          <span
            key={tIdx}
            className="px-2.5 py-0.5 text-[9px] font-mono tracking-wider uppercase bg-white/5 rounded-full text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-3 rounded-full border border-white/10 bg-white/5 text-xs text-white"
      >
        <GithubIcon size={14} />
        Codebase
      </a>
    </div>
  );
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const pinSection = pinSectionRef.current;
    if (!container || !pinSection) return;

    // Register MatchMedia to handle responsive layout switching
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Horizontal scrolling scrollTrigger animation
      const scrollAnim = gsap.to(pinSection, {
        xPercent: -66.67, // Translate to reveal 3 panels (0% -> 33.3% -> 66.6%)
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1.2,
          start: 'top top',
          end: () => `+=${container.offsetWidth * 1.8}`,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        scrollAnim.scrollTrigger?.kill();
        scrollAnim.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section id="projects" ref={containerRef} className="relative bg-[#050505] overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-0 py-16">
        <div className="flex flex-col mb-16 text-left">
          <span className="font-mono text-xs text-accent-blue uppercase tracking-[0.3em] font-bold mb-3">
            03 / Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase">
            Featured Projects
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-accent-blue to-accent-purple mt-4"></div>
        </div>
      </div>

      <div className="hidden md:block">
        <div ref={pinSectionRef} className="flex w-[300vw] h-screen items-center">
          {projects.map((project, idx) => (
            <DesktopProjectPanel key={project.title} project={project} index={idx} />
          ))}
        </div>
      </div>

      <div className="block md:hidden min-h-screen py-24 px-6">
        <div className="flex flex-col gap-12">
          {projects.map((project) => (
            <MobileProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
