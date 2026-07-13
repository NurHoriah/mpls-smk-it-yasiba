import { motion } from 'framer-motion';
import { ShootingStarManager } from './ShootingStarManager';
import ParticleStars from './ParticleStars';

export const WelcomeSection = () => {
  return (
    <section className="relative w-full min-h-[100vh] flex items-center overflow-hidden px-6 md:px-12 lg:px-24">
      {/* School Photo Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <img
          src="/images/yasiba.png"
          alt="Sekolah YASIBA"
          className="absolute w-full h-full object-cover"
        />
        
        {/* Dark Blue to Black Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-black opacity-75" />
        
        {/* Aurora Borealis Layers (Flowing Ribbon - Left & Right Vertical like screenshot) */}
        {/* Left Aurora */}
        <motion.div
          animate={{
            x: ['0px', '30px', '0px'],
            y: ['0px', '-40px', '0px'],
            scale: [1, 1.05, 1],
            opacity: [0.5, 0.65, 0.5],
          }}
          transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-[30%] h-full"
          style={{
            background: `
              linear-gradient(90deg, rgba(45, 212, 191, 0.7) 0%, rgba(20, 184, 166, 0.5) 30%, transparent 60%),
              radial-gradient(ellipse 50% 80% at 20% 30%, rgba(45, 212, 191, 0.6) 0%, transparent 50%)
            `,
            filter: 'blur(60px)',
          }}
        />
        {/* Right Aurora */}
        <motion.div
          animate={{
            x: ['0px', '-30px', '0px'],
            y: ['0px', '40px', '0px'],
            scale: [1, 1.05, 1],
            opacity: [0.5, 0.65, 0.5],
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-0 right-0 w-[30%] h-full"
          style={{
            background: `
              linear-gradient(-90deg, rgba(45, 212, 191, 0.7) 0%, rgba(20, 184, 166, 0.5) 30%, transparent 60%),
              radial-gradient(ellipse 50% 80% at 80% 30%, rgba(45, 212, 191, 0.5) 0%, transparent 50%)
            `,
            filter: 'blur(60px)',
          }}
        />
        
        {/* Vignette Effect */}
        <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 150px 30px rgba(0,0,0,0.6)' }} />
        
        {/* Bottom Fade Gradient to Blend with Next Section */}
        <div className="absolute bottom-0 left-0 w-full h-[40%]" style={{ background: 'linear-gradient(to bottom, transparent 0%, #020617 100%)' }} />
      </div>
      
      {/* Shooting Star System */}
      <ShootingStarManager />
      
      {/* Slow-moving Particle Stars */}
      <ParticleStars />

      <div className="max-w-7xl w-full mx-auto relative flex flex-col justify-center z-10 pt-20">
        
        {/* Top Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md self-start"
        >
          <img
            src="/images/logo.png"
            alt="Logo SMK IT YASIBA"
            className="w-6 h-6 md:w-7 md:h-7"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(37, 99, 235, 0.8))',
            }}
          />
          <span className="text-xs font-medium tracking-widest text-white/80 uppercase">
            SMK IT YASIBA • MPLS 2026/2027
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl"
        >
          <h1 className="text-[4.5rem] md:text-[7rem] lg:text-[9rem] leading-[0.9] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40 mb-6 drop-shadow-2xl">
            Selamat <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Datang.</span>
          </h1>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-light text-white/70 tracking-tight max-w-2xl">
            Generasi Masa Depan, <br className="hidden md:block" />
            Peserta Didik Baru.
          </h2>
        </motion.div>

        {/* Subtitle & Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 md:mt-32 w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-12"
        >
          <div className="max-w-md">
            <p className="text-lg md:text-xl font-light text-white/60 leading-relaxed">
              "Setiap perjalanan besar dimulai dengan sebuah perkenalan yang bermakna."
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
            <span className="text-xs font-medium tracking-[0.3em] text-white/40 uppercase">
              Scroll to Explore
            </span>
            <div className="relative w-[1px] h-16 bg-white/10 overflow-hidden">
              <motion.div
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-blue-400 to-transparent"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
