import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { OpeningSequence } from './components/OpeningSequence';
import { GalaxyBackground } from './components/GalaxyBackground';
import { WelcomeSection } from './components/WelcomeSection';
import { TeacherSection } from './components/TeacherSection';
import { StaffSection } from './components/StaffSection';
import { UIOverlay } from './components/UIOverlay';
import { ProgramLeadersSection } from './components/ProgramLeadersSection';
import { teachers } from './data/teachers';

function App() {
  const [showOpening, setShowOpening] = useState(true);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    // Calculate scale based on viewport width
    const calculateScale = () => {
      const minWidth = 1200; // Desktop design width
      const viewportWidth = window.innerWidth;
      const newScale = viewportWidth < minWidth ? viewportWidth / minWidth : 1;
      setScale(newScale);
    };

    calculateScale();
    window.addEventListener('resize', calculateScale);
    return () => window.removeEventListener('resize', calculateScale);
  }, []);

  useEffect(() => {
    // Only init lenis after opening sequence is done
    if (showOpening) return;

    const lenis = new Lenis({
      duration: 1.5,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8, // slower for cinematic feel
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [showOpening]);

  return (
    <div className="bg-transparent min-h-screen text-white font-sans selection:bg-white/20">
      {showOpening && <OpeningSequence onComplete={() => setShowOpening(false)} />}
      
      {!showOpening && (
        <div className="relative">
          <GalaxyBackground />
          <UIOverlay />
          
          <div 
            className="relative z-10 flex flex-col"
            style={{ 
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              width: scale < 1 ? `${100 / scale}%` : '100%',
            }}
          >
            <WelcomeSection />
            
            <div className="flex flex-col">
              {teachers.filter(t => ['1', '2', '3'].includes(t.id)).map((teacher, index) => (
                <TeacherSection 
                  key={teacher.id} 
                  teacher={teacher} 
                  index={index} 
                />
              ))}
            </div>
            
            <ProgramLeadersSection />
            
            <StaffSection />
            
            {/* End buffer */}
            <section className="py-16 flex items-center justify-center">
              <p className="text-sm tracking-[0.5em] text-white/30 uppercase">
                © 2026 SMK IT Yasiba | Developed by Nur Horiah
              </p>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
