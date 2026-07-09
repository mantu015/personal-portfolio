'use client';

import { useEffect, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const counterObj = { value: 0 };
    const timeline = gsap.timeline({
      onComplete: () => {
        const exitTl = gsap.timeline({
          onComplete: onComplete,
        });

        exitTl.to('.preloader-number', {
          opacity: 0,
          y: -80,
          duration: 0.6,
          ease: 'power4.inOut',
        });

        exitTl.to('.preloader-bg', {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
          duration: 1.2,
          ease: 'power4.inOut',
        }, '-=0.3');
      }
    });

    timeline.to(counterObj, {
      value: 100,
      duration: 2.0,
      ease: 'power3.inOut',
      onUpdate: () => {
        setCount(Math.floor(counterObj.value));
      },
    });
  }, [onComplete]);

  return (
    <div className="preloader-bg fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#050505] select-none [clip-path:polygon(0%_0%,_100%_0%,_100%_100%,_0%_100%)]">
      <div className="absolute top-8 left-8 flex items-center space-x-2">
        <div className="h-2 w-2 rounded-full bg-accent-blue animate-pulse"></div>
        <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-[0.25em]">Initializing Portfolio</span>
      </div>

      <div className="preloader-number text-[15vw] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-700 leading-none">
        {count}%
      </div>

      <div className="absolute bottom-8 flex flex-col items-center gap-1 font-mono text-[10px] text-zinc-600 tracking-[0.15em] uppercase">
        <span>© {new Date().getFullYear()} M. K. Prusty</span>
        <span>Premium Dev Portfolio</span>
      </div>
    </div>
  );
}
