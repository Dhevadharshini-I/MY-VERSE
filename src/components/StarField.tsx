import { useMemo } from 'react';

interface Star {
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
  layer: number;
}

interface Particle {
  left: string;
  size: number;
  delay: string;
  duration: string;
  color: string;
}

export function StarField({ count = 150 }: { count?: number }) {
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: count }, () => {
      const layer = Math.random() < 0.5 ? 0 : Math.random() < 0.7 ? 1 : 2;
      const baseSize = layer === 0 ? 0.5 : layer === 1 ? 1.5 : 2.5;
      return {
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: baseSize + Math.random() * 1,
        delay: `${Math.random() * 4}s`,
        duration: `${Math.random() * 3 + 2}s`,
        layer,
      };
    });
  }, [count]);

  const particles = useMemo<Particle[]>(() => {
    const colors = [
      'rgba(168, 85, 247, 0.4)',
      'rgba(236, 72, 153, 0.3)',
      'rgba(96, 165, 250, 0.3)',
      'rgba(255, 255, 255, 0.4)',
    ];
    return Array.from({ length: 20 }, () => ({
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      delay: `${Math.random() * 15}s`,
      duration: `${Math.random() * 10 + 12}s`,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Nebula clouds */}
      <div
        className="nebula-layer animate-nebula-drift"
        style={{
          top: '5%',
          left: '10%',
          width: '400px',
          height: '300px',
          background: 'radial-gradient(ellipse, rgba(124, 47, 238, 0.12), transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="nebula-layer animate-nebula-drift"
        style={{
          bottom: '10%',
          right: '5%',
          width: '350px',
          height: '250px',
          background: 'radial-gradient(ellipse, rgba(236, 72, 153, 0.1), transparent 70%)',
          filter: 'blur(40px)',
          animationDelay: '10s',
        }}
      />
      <div
        className="nebula-layer animate-nebula-drift"
        style={{
          top: '40%',
          left: '50%',
          width: '300px',
          height: '200px',
          background: 'radial-gradient(ellipse, rgba(59, 130, 246, 0.08), transparent 70%)',
          filter: 'blur(50px)',
          animationDelay: '5s',
        }}
      />

      {/* Stars - 3 parallax layers */}
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
            boxShadow: star.size > 1.5
              ? `0 0 ${star.size * 2}px rgba(255,255,255,0.7), 0 0 ${star.size * 4}px rgba(168,85,247,0.3)`
              : 'none',
            opacity: star.layer === 0 ? 0.4 : star.layer === 1 ? 0.7 : 1,
          }}
        />
      ))}

      {/* Floating particles */}
      {particles.map((p, i) => (
        <div
          key={`p-${i}`}
          className="cosmic-particle animate-particle-rise"
          style={{
            bottom: '0',
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}

      {/* Shooting stars */}
      <div className="shooting-star" style={{ top: '15%', right: '10%', animationDelay: '0s' }} />
      <div className="shooting-star" style={{ top: '35%', right: '60%', animationDelay: '6s', animationDuration: '5s' }} />
      <div className="shooting-star" style={{ top: '60%', right: '20%', animationDelay: '12s', animationDuration: '6s' }} />
      <div className="shooting-star" style={{ top: '75%', right: '45%', animationDelay: '18s', animationDuration: '7s' }} />
    </div>
  );
}
