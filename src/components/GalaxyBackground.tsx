import { useEffect, useRef } from 'react';

export const GalaxyBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; radius: number; opacity: number; type: 'star' | 'dust'; vx: number; vy: number; twinkleSpeed: number; baseOpacity: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const width = canvas.width;
      const height = canvas.height;

      // Layer 7: Star field
      const numStars = Math.floor(Math.random() * 100) + 150; // 150-250 stars
      for (let i = 0; i < numStars; i++) {
        const baseOpacity = Math.random() * 0.5 + 0.1;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.5 + 0.5,
          opacity: baseOpacity,
          baseOpacity,
          type: 'star',
          vx: 0,
          vy: 0,
          twinkleSpeed: (Math.random() * 0.02) + 0.005,
        });
      }

      // Layer 8: Galaxy dust
      const numDust = 80;
      for (let i = 0; i < numDust; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 2 + 1,
          opacity: Math.random() * 0.2 + 0.05,
          baseOpacity: 0.1,
          type: 'dust',
          vx: (Math.random() - 0.5) * 0.1,
          vy: (Math.random() - 0.5) * 0.1 - 0.05, // drifting slowly upwards
          twinkleSpeed: 0,
        });
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        if (p.type === 'star') {
          // Twinkle logic
          p.opacity = p.baseOpacity + Math.sin(time * p.twinkleSpeed) * 0.2;
          if (p.opacity < 0) p.opacity = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
          ctx.fill();
        } else if (p.type === 'dust') {
          // Float logic
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
          // Soft blur for dust
          ctx.shadowBlur = 4;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw(0);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-10] pointer-events-none overflow-hidden">
      
      {/* Layer 1: Base Color */}
      <div className="absolute inset-0 z-[1] bg-[#02040F]" />
      
      {/* Layer 2: Animated Blue Nebula */}
      {/* Shape 1 */}
      <div className="absolute z-[2] -top-[20%] -left-[10%] w-[120vw] h-[120vh] bg-[radial-gradient(ellipse_at_center,#0B2F6B_0%,#184A9D_20%,transparent_60%)] opacity-[0.15] blur-[100px] mix-blend-screen animate-nebula-float-1" />
      {/* Shape 2 */}
      <div className="absolute z-[2] top-[20%] right-[5%] w-[100vw] h-[100vh] bg-[radial-gradient(circle_at_center,#1D74D6_0%,#3BA3FF_15%,transparent_50%)] opacity-[0.1] blur-[120px] mix-blend-screen animate-nebula-float-2" />
      
      {/* Layer 3: Cyan Glow */}
      <div className="absolute z-[3] bottom-[-20%] left-[20%] w-[80vw] h-[80vh] bg-[radial-gradient(circle_at_center,#59D6FF_0%,transparent_50%)] opacity-[0.1] blur-[150px] mix-blend-screen animate-cyan-pulse" />

      {/* Layer 4: Violet Depth */}
      <div className="absolute z-[4] top-[10%] left-[40%] w-[60vw] h-[60vh] bg-[radial-gradient(circle_at_center,#8B5CF6_0%,transparent_40%)] opacity-[0.05] blur-[150px] mix-blend-screen animate-violet-drift" />

      {/* Layer 5: Noise Texture */}
      <div className="absolute z-[5] inset-0 opacity-[0.02] mix-blend-overlay"
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}
      />

      {/* Layer 6: Vignette */}
      <div className="absolute z-[6] inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#02040F_120%)]" />

      {/* Layer 7 & 8: Canvas Stars and Galaxy Dust */}
      <canvas ref={canvasRef} className="absolute z-[7] inset-0 w-full h-full" />
    </div>
  );
};
