import { Sparkles } from 'lucide-react';
import { getDailyVibe } from '@/data/dailyVibes';

export function DailyVibe() {
  const vibe = getDailyVibe();

  return (
    <div className="glass p-5 sm:p-6 flex items-center gap-4">
      <div className="flex-shrink-0">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ background: 'radial-gradient(circle at 35% 35%, rgba(168,85,247,0.3), rgba(236,72,153,0.2))' }}
        >
          <Sparkles className="text-purple-300" size={24} />
        </div>
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-widest text-purple-300/50 mb-1">Daily Vibe</p>
        <p className="text-sm sm:text-base text-purple-100 leading-relaxed">{vibe}</p>
      </div>
    </div>
  );
}
