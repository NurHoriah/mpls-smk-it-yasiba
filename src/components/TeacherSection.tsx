import { useRef, useEffect, useState } from 'react';
import { Teacher } from '../data/teachers';
import { MapPin } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShootingStarManager, ShootingStarRef } from './ShootingStarManager';

gsap.registerPlugin(ScrollTrigger);

interface TeacherSectionProps {
  teacher: Teacher;
  index: number;
}

export const TeacherSection = ({ teacher, index }: TeacherSectionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<ShootingStarRef>(null);

  const [inView, setInView] = useState(false);
  const isEven = index % 2 === 0;

  useEffect(() => {
    const container = containerRef.current;
    
    if (!container) return;

    ScrollTrigger.create({
      trigger: container,
      start: "top 60%",
      end: "bottom 40%",
      onEnter: () => {
        setInView(true);
        starRef.current?.triggerStar();
      },
      onLeave: () => setInView(false),
      onEnterBack: () => setInView(true),
      onLeaveBack: () => setInView(false)
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 70%",
        end: "bottom 30%",
        toggleActions: "play reverse play reverse",
      }
    });

    gsap.fromTo(
      imageRef.current,
      { y: 60, scale: 1.05, opacity: 0, filter: 'blur(10px)' },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          end: "center center",
          scrub: 1,
        }
      }
    );

    const elements = contentRef.current?.children;
    if (elements) {
      tl.fromTo(
        elements,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: "power3.out" }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if (t.vars.trigger === container) t.kill();
      });
      tl.kill();
    };
  }, []);

  const firstName = teacher.name.split(' ')[0];
  const remainingName = teacher.name.substring(firstName.length).trim();

  return (
    <section 
      ref={containerRef} 
      className="relative w-full min-h-[100vh] flex items-center justify-center overflow-hidden py-24 px-8 md:px-16 lg:px-24"
    >
      <ShootingStarManager ref={starRef} autoStart={inView} intervalMin={8000} intervalMax={15000} />

      <div className="w-full max-w-6xl mx-auto grid grid-cols-12 gap-12 lg:gap-20 items-center z-10 relative">
        
        {/* Photo Area */}
        <div className={`col-span-5 flex relative ${isEven ? 'justify-start' : 'justify-end order-last'}`}>
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-600/20 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative w-full max-w-md aspect-[3/4] p-3 md:p-4 bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]">
            <div className="relative w-full h-full overflow-hidden rounded-[1.8rem] bg-[#0A1128]">
              <div className="absolute inset-0 bg-gradient-to-t from-[#02040F] via-transparent to-transparent z-10 opacity-80" />
              <img 
                ref={imageRef}
                src={teacher.image} 
                alt={teacher.name}
                className="absolute inset-0 w-full h-full object-cover filter contrast-110 brightness-90 saturate-50"
              />
            </div>
          </div>
        </div>

        {/* Typography Area */}
        <div 
          ref={contentRef}
          className={`col-span-7 flex flex-col items-start text-left ${isEven ? '' : 'order-first'}`}
        >
          {/* Role Badge */}
          <div className="mb-8 px-5 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-md">
            <span className="text-sm font-medium tracking-widest text-blue-300 uppercase">
              {teacher.position}
            </span>
          </div>

          <h2 className="text-[3.5rem] md:text-[5rem] lg:text-[5.5rem] xl:text-[6rem] leading-[0.9] font-bold tracking-tighter text-white mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60">
              {firstName}
            </span>
            <br />
            <span className="inline-block relative">
              {remainingName}
              {teacher.degree && (
                <span className="text-[0.35em] ml-3 font-normal align-top tracking-normal text-white/50 inline-block mt-3">
                  {teacher.degree}
                </span>
              )}
            </span>
          </h2>

          <div className="flex flex-col gap-3 mb-10 pl-6 border-l-2 border-blue-500/30">
            <p className="text-xl md:text-2xl text-white/80 font-light">
              {teacher.subject}
            </p>
            {teacher.address && (
              <div className="flex items-center gap-2 mt-2">
                <MapPin size={16} className="text-blue-400" />
                <p className="text-md text-white/50 font-mono tracking-tight">
                  {teacher.address}
                </p>
              </div>
            )}
          </div>

          {teacher.motto && (
            <blockquote className="text-lg md:text-xl text-white/60 font-light leading-relaxed max-w-xl italic">
              "{teacher.motto}"
            </blockquote>
          )}
        </div>
        
      </div>
    </section>
  );
};
