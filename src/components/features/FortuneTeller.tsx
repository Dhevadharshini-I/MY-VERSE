import { useRef, useState } from 'react';
import { Sparkles, RotateCw } from 'lucide-react';
import { fortunes } from '@/data/fortunes';
import { pickRandom } from '@/utils/random';

export function FortuneTeller() {
  const [fortune, setFortune] = useState<string>('');
  const [fadeKey, setFadeKey] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const lastFortune = useRef<string>('');

  const reveal = () => {
    setRevealing(true);
    setRevealed(false);
    setTimeout(() => {
      let next = pickRandom(fortunes);
      while (next === lastFortune.current) next = pickRandom(fortunes);
      lastFortune.current = next;
      setFortune(next);
      setRevealed(true);
      setRevealing(false);
      setFadeKey((k) => k + 1);
    }, 400);
  };

  return (
    <div className="space-y-5">
      {/* Disclaimer */}
      <div className="flex items-center gap-2 px-3 py-2 bg-yellow-500/10 border border-yellow-400/20 rounded-lg">
        <span className="text-xs text-yellow-200/80">
          Just for fun! The stars are playful, not prophetic.
        </span>
      </div>

      {/* Crystal ball / fortune display */}
      {!revealed ? (
        <div className="flex flex-col items-center gap-4 py-6">
          <button onClick={reveal} disabled={revealing} className="group disabled:opacity-60" aria-label="Reveal fortune">
            <div className="relative">
              <div
                className={`w-32 h-32 rounded-full transition-all group-hover:scale-110 ${
                  revealing ? 'crystal-shimmer scale-110' : 'crystal-shimmer'
                }`}
                style={{
                  background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.3), rgba(168,85,247,0.3) 40%, rgba(236,72,153,0.4) 80%)',
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  {revealing ? (
                    <Sparkles size={32} className="text-white/80 animate-spin" />
                  ) : (
                    <Sparkles size={32} className="text-white/60 animate-pulse" />
                  )}
                </div>
                {/* Shine */}
                <div
                  className="absolute rounded-full bg-white/20"
                  style={{ top: '15%', left: '20%', width: '30%', height: '25%', filter: 'blur(8px)' }}
                />
              </div>
              {/* Base */}
              <div
                className="absolute left-1/2 -translate-x-1/2"
                style={{ bottom: '-12px', width: '60px', height: '12px', background: 'linear-gradient(to bottom, #6d28d9, #4a0e8e)', borderRadius: '0 0 30px 30px' }}
              />
            </div>
          </button>
          <p className="text-sm text-purple-300/70 text-center">
            {revealing ? 'The crystal ball is focusing...' : 'Tap the crystal ball to reveal your fortune...'}
          </p>
        </div>
      ) : (
        <div key={fadeKey} className="fortune-card p-6 animate-scale-in">
          <div className="flex items-start gap-3">
            <span className="text-3xl flex-shrink-0">🔮</span>
            <div>
              <p className="text-xs uppercase tracking-widest text-purple-300/50 mb-2">The stars say...</p>
              <p className="text-base leading-relaxed text-purple-50">{fortune}</p>
            </div>
          </div>
        </div>
      )}

      {revealed && (
        <button onClick={reveal} className="btn-cosmic px-5 py-2.5 flex items-center gap-2 text-sm w-full justify-center">
          <RotateCw size={16} /> Reveal Another Fortune
        </button>
      )}
    </div>
  );
}
