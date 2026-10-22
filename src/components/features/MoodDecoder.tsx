import { useState, useRef } from 'react';
import { moods } from '@/data/moods';

export function MoodDecoder() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [message, setMessage] = useState<string>('');
  const [fadeKey, setFadeKey] = useState(0);
  const shownIndices = useRef<Record<string, number[]>>({});

  const handleMoodSelect = (moodId: string, messages: string[]) => {
    setSelectedMood(moodId);
    // Pick a message that hasn't been shown recently
    const shown = shownIndices.current[moodId] ?? [];
    let idx = Math.floor(Math.random() * messages.length);
    if (shown.length < messages.length) {
      while (shown.includes(idx)) {
        idx = Math.floor(Math.random() * messages.length);
      }
    }
    // Keep last 3 shown to avoid repeats
    const updated = [...shown, idx].slice(-3);
    shownIndices.current[moodId] = updated;
    setMessage(messages[idx]);
    setFadeKey((k) => k + 1);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-purple-300/70 text-center">
        How are you feeling right now, stardust?
      </p>

      {/* Mood buttons */}
      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {moods.map((mood) => (
          <button
            key={mood.id}
            onClick={() => handleMoodSelect(mood.id, mood.messages)}
            className={`mood-emoji flex flex-col items-center gap-1.5 p-2.5 sm:p-3 rounded-xl border transition-all ${
              selectedMood === mood.id
                ? 'border-white/30 bg-white/10'
                : 'border-white/5 bg-white/5'
            }`}
            style={selectedMood === mood.id ? { boxShadow: `0 0 20px ${mood.color}40` } : {}}
            aria-label={`Select mood: ${mood.label}`}
            aria-pressed={selectedMood === mood.id}
          >
            <span className="text-2xl sm:text-3xl">{mood.emoji}</span>
            <span className="text-[10px] sm:text-xs text-purple-200/80 font-medium">{mood.label}</span>
          </button>
        ))}
      </div>

      {/* Message */}
      {message && (
        <div key={fadeKey} className="quote-card p-5 animate-fade-in">
          <p className="text-base leading-relaxed text-purple-100">{message}</p>
        </div>
      )}

      {!message && (
        <div className="quote-card p-5 text-center">
          <p className="text-sm text-purple-300/40">
            Pick a mood above and the universe will whisper something just for you...
          </p>
        </div>
      )}
    </div>
  );
}
