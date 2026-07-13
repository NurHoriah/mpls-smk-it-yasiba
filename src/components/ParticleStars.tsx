import { motion } from 'framer-motion';

const ParticleStars = () => {
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 30 + 20,
    delay: Math.random() * 10,
    twinkleDuration: Math.random() * 3 + 1,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/40"
          style={{
            top: `${particle.top}%`,
            left: `${particle.left}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            boxShadow: `0 0 ${particle.size * 2}px rgba(255,255,255,0.3)`,
          }}
          animate={{
            y: ['0%', '-10%', '0%'],
            x: ['0%', '5%', '0%'],
            opacity: [0.3, 0.9, 0.3],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            opacity: {
              duration: particle.twinkleDuration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: particle.delay,
            },
            scale: {
              duration: particle.twinkleDuration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: particle.delay,
            },
          }}
        />
      ))}
    </div>
  );
};

export default ParticleStars;
