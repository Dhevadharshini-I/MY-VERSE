export function FloatingPlanets() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Planet 1 - top right, large purple with ring */}
      <div
        className="absolute animate-float-slow"
        style={{ top: '8%', right: '6%' }}
      >
        <div className="relative">
          <div
            className="rounded-full"
            style={{
              width: '70px',
              height: '70px',
              background: 'radial-gradient(circle at 35% 35%, #c4a0ff, #7c2fee 60%, #4a0e8e)',
              boxShadow: '0 0 40px rgba(168, 85, 247, 0.3)',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              top: '50%',
              left: '50%',
              width: '90px',
              height: '16px',
              border: '2px solid rgba(196, 160, 255, 0.25)',
              transform: 'translate(-50%, -50%) rotate(-15deg)',
            }}
          />
        </div>
      </div>

      {/* Planet 2 - left side, medium pink */}
      <div
        className="absolute animate-float-medium"
        style={{ top: '45%', left: '3%' }}
      >
        <div
          className="rounded-full"
          style={{
            width: '50px',
            height: '50px',
            background: 'radial-gradient(circle at 35% 35%, #f9a0ff, #ec4899 60%, #900f54)',
            boxShadow: '0 0 30px rgba(236, 72, 153, 0.25)',
          }}
        />
      </div>

      {/* Planet 3 - bottom right, small blue with ring */}
      <div
        className="absolute animate-float-fast"
        style={{ bottom: '12%', right: '8%' }}
      >
        <div className="relative">
          <div
            className="rounded-full"
            style={{
              width: '40px',
              height: '40px',
              background: 'radial-gradient(circle at 35% 35%, #67e8f9, #3b82f6 60%, #1e3a5f)',
              boxShadow: '0 0 25px rgba(59, 130, 246, 0.25)',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              top: '50%',
              left: '50%',
              width: '70px',
              height: '14px',
              border: '1.5px solid rgba(103, 232, 249, 0.4)',
              transform: 'translate(-50%, -50%) rotate(-20deg)',
            }}
          />
        </div>
      </div>

      {/* Planet 4 - far bottom left, warm orange */}
      <div
        className="absolute animate-float-slow"
        style={{ bottom: '20%', left: '10%', animationDelay: '2s' }}
      >
        <div
          className="rounded-full opacity-60"
          style={{
            width: '30px',
            height: '30px',
            background: 'radial-gradient(circle at 35% 35%, #fbbf24, #f59e0b 60%, #92400e)',
            boxShadow: '0 0 20px rgba(251, 191, 36, 0.2)',
          }}
        />
      </div>

      {/* Small moon - purple */}
      <div
        className="absolute animate-float-medium"
        style={{ top: '25%', left: '15%', animationDelay: '1s' }}
      >
        <div
          className="rounded-full opacity-50"
          style={{
            width: '20px',
            height: '20px',
            background: 'radial-gradient(circle at 35% 35%, #e0d0ff, #a78bfa 60%, #6d28d9)',
            boxShadow: '0 0 15px rgba(167, 139, 250, 0.2)',
          }}
        />
      </div>

      {/* Tiny distant planet - top center */}
      <div
        className="absolute animate-float-fast"
        style={{ top: '15%', left: '48%', animationDelay: '3s' }}
      >
        <div
          className="rounded-full opacity-40"
          style={{
            width: '12px',
            height: '12px',
            background: 'radial-gradient(circle at 35% 35%, #c4a0ff, #a855f7)',
            boxShadow: '0 0 10px rgba(168, 85, 247, 0.2)',
          }}
        />
      </div>

      {/* Tiny planet - middle right */}
      <div
        className="absolute animate-float-slow"
        style={{ top: '55%', right: '20%', animationDelay: '4s' }}
      >
        <div
          className="rounded-full opacity-40"
          style={{
            width: '15px',
            height: '15px',
            background: 'radial-gradient(circle at 35% 35%, #f9a0ff, #ec4899)',
            boxShadow: '0 0 10px rgba(236, 72, 153, 0.15)',
          }}
        />
      </div>
    </div>
  );
}
