import { useState, useEffect, forwardRef, useImperativeHandle } from 'react';

export interface ShootingStarRef {
  triggerStar: () => void;
}

export const ShootingStarManager = forwardRef<ShootingStarRef, { 
  autoStart?: boolean;
  intervalMin?: number;
  intervalMax?: number;
}>(({ autoStart = true, intervalMin = 8000, intervalMax = 15000 }, ref) => {
  const [star, setStar] = useState<{ id: number; top: number; left: number; angle: number } | null>(null);

  const triggerStar = () => {
    const top = Math.random() * 30; // 0% to 30%
    const left = Math.random() * 60 + 10; // 10% to 70%
    const angle = 45; // Diagonal bottom-right
    
    setStar({ id: Date.now(), top, left, angle });
    
    // Clear after animation finishes
    setTimeout(() => setStar(null), 1500);
  };

  useImperativeHandle(ref, () => ({
    triggerStar
  }));

  useEffect(() => {
    if (!autoStart) return;

    let timeoutId: ReturnType<typeof setTimeout>;
    
    const scheduleNext = () => {
      triggerStar();
      const nextDelay = Math.random() * (intervalMax - intervalMin) + intervalMin;
      timeoutId = setTimeout(scheduleNext, nextDelay);
    };

    // Initial delay
    timeoutId = setTimeout(scheduleNext, Math.random() * 5000 + 3000);

    return () => clearTimeout(timeoutId);
  }, [autoStart, intervalMin, intervalMax]);

  if (!star) return null;

  return (
    <div 
      key={star.id}
      className="absolute pointer-events-none z-0"
      style={{
        top: `${star.top}%`,
        left: `${star.left}%`,
        transform: `rotate(${star.angle}deg)`,
      }}
    >
      <div className="w-[150px] h-[2px] bg-gradient-to-r from-transparent via-white/50 to-white rounded-full animate-shooting-star" />
    </div>
  );
});

ShootingStarManager.displayName = 'ShootingStarManager';
