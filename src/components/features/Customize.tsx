import { Check } from 'lucide-react';
import { themes, type GalaxyTheme } from '@/data/themes';

interface CustomizeProps {
  currentTheme: string;
  onThemeChange: (theme: GalaxyTheme) => void;
}

export function Customize({ currentTheme, onThemeChange }: CustomizeProps) {
  return (
    <div className="space-y-5">
      <p className="text-sm text-purple-300/70 text-center">
        Choose your galaxy's color theme. Your choice is saved automatically.
      </p>

      <div className="grid grid-cols-3 gap-3">
        {themes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => onThemeChange(theme)}
            className={`theme-swatch relative flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${
              currentTheme === theme.id
                ? 'border-white/40 bg-white/10'
                : 'border-white/5 bg-white/5'
            }`}
          >
            <div
              className="w-12 h-12 rounded-full"
              style={{ background: theme.swatch, boxShadow: `0 0 20px rgba(${theme.primary}, 0.3)` }}
            />
            <span className="text-[10px] text-purple-200/80 font-medium text-center leading-tight">
              {theme.name}
            </span>
            {currentTheme === theme.id && (
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                <Check size={12} className="text-white" />
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Live preview text */}
      <div className="quote-card p-4 text-center">
        <p className="text-sm text-purple-300/50">Preview</p>
        <p className="text-2xl font-handwriting text-gradient mt-1">Myverse</p>
        <p className="text-xs text-purple-300/40 mt-1">Same you. Different universe.</p>
      </div>
    </div>
  );
}
