import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Brain,
  Dices,
  WandSparkles,
  Palette,
  ArrowDown,
  type LucideIcon,
} from 'lucide-react';
import { StarField } from '@/components/StarField';
import { FloatingPlanets } from '@/components/FloatingPlanets';
import { AstronautCat } from '@/components/AstronautCat';
import { Modal } from '@/components/Modal';
import { DailyVibe } from '@/components/DailyVibe';
import { FavoriteQuotes } from '@/components/FavoriteQuotes';
import { MyUniverse } from '@/components/features/MyUniverse';
import { MoodDecoder } from '@/components/features/MoodDecoder';
import { ChaosBox } from '@/components/features/ChaosBox';
import { FortuneTeller } from '@/components/features/FortuneTeller';
import { Customize } from '@/components/features/Customize';
import { themes, type GalaxyTheme } from '@/data/themes';
import { type Quote } from '@/data/quotes';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface FeatureCard {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  accent: string;
}

const features: FeatureCard[] = [
  {
    id: 'universe',
    title: 'My Universe',
    description: 'Click stars to reveal inspiring quotes and cosmic surprises',
    icon: Sparkles,
    color: '#a855f7',
    accent: '#a855f7',
  },
  {
    id: 'mood',
    title: 'Mood Decoder',
    description: 'Pick your mood and get a supportive message from the stars',
    icon: Brain,
    color: '#ec4899',
    accent: '#ec4899',
  },
  {
    id: 'chaos',
    title: 'Chaos Box',
    description: 'Random challenges, silly questions, and mini-games',
    icon: Dices,
    color: '#f472b6',
    accent: '#f472b6',
  },
  {
    id: 'fortune',
    title: 'Fortune Teller',
    description: 'Tap the crystal ball for a playful cosmic fortune',
    icon: WandSparkles,
    color: '#a78bfa',
    accent: '#a78bfa',
  },
  {
    id: 'customize',
    title: 'Customize',
    description: 'Switch galaxy color themes and make this universe yours',
    icon: Palette,
    color: '#c4a0ff',
    accent: '#c4a0ff',
  },
];

const EASTER_EGG_MESSAGES = [
  "Psst... you found a secret! The universe winks back. 🌌",
  "You're really determined, aren't you? Here's a cosmic high-five! ✋✨",
  "Okay okay, you've unlocked the secret of the universe: you're awesome. That's it. That's the secret. 🌟",
  "Five clicks! The astronaut cat purrs in approval. The galaxy is yours. 🐱🚀",
];

function App() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [themeId, setThemeId] = useLocalStorage<string>('myverse:theme', 'nebula');
  const [favorites, setFavorites] = useLocalStorage<Quote[]>('myverse:favorites', []);
  const [logoClicks, setLogoClicks] = useState(0);
  const [easterEggActive, setEasterEggActive] = useState(false);
  const [easterEggMsg, setEasterEggMsg] = useState('');
  const featuresRef = useRef<HTMLDivElement>(null);

  const currentTheme: GalaxyTheme = themes.find((t) => t.id === themeId) ?? themes[0];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', currentTheme.primary);
    root.style.setProperty('--theme-secondary', currentTheme.secondary);
    root.style.setProperty('--theme-glow-1', currentTheme.glow1);
    root.style.setProperty('--theme-glow-2', currentTheme.glow2);
    root.style.setProperty('--theme-glow-3', currentTheme.glow3);
    root.style.setProperty('--theme-bg', currentTheme.bgGradient);
    document.body.style.background = currentTheme.bgGradient;
  }, [currentTheme]);

  const handleLogoClick = useCallback(() => {
    const next = logoClicks + 1;
    setLogoClicks(next);
    if (next >= 5) {
      setEasterEggActive(true);
      setEasterEggMsg(EASTER_EGG_MESSAGES[Math.min(next - 5, EASTER_EGG_MESSAGES.length - 1)]);
      setLogoClicks(0);
      // Fire confetti
      fireConfetti();
    } else if (next >= 2) {
      setEasterEggMsg(`${5 - next} more click${5 - next === 1 ? '' : 's'} to unlock a secret...`);
      setEasterEggActive(false);
    } else {
      setEasterEggMsg('');
    }
  }, [logoClicks]);

  const fireConfetti = () => {
    const colors = ['#a855f7', '#ec4899', '#60a5fa', '#fbbf24', '#34d399', '#f472b6'];
    for (let i = 0; i < 40; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-particle';
      el.style.left = `${50 + (Math.random() - 0.5) * 30}%`;
      el.style.top = '40%';
      el.style.background = colors[i % colors.length];
      el.style.boxShadow = `0 0 6px ${colors[i % colors.length]}`;
      document.body.appendChild(el);
      const angle = Math.random() * Math.PI * 2;
      const dist = 100 + Math.random() * 250;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      el.animate(
        [
          { transform: 'translate(0,0) scale(1)', opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 },
        ],
        { duration: 800 + Math.random() * 400, easing: 'cubic-bezier(0.2, 0.8, 0.4, 1)' }
      );
      setTimeout(() => el.remove(), 1200);
    }
  };

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleThemeChange = (theme: GalaxyTheme) => {
    setThemeId(theme.id);
  };

  const removeFavorite = (quote: Quote) => {
    setFavorites(favorites.filter(
      (f) => !(f.text === quote.text && f.author === quote.author)
    ));
  };

  return (
    <div className="min-h-screen relative" style={{ background: currentTheme.bgGradient }}>
      {/* Background effects */}
      <StarField count={150} />
      <FloatingPlanets />

      {/* Glow orbs */}
      <div
        className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full animate-pulse-glow pointer-events-none"
        style={{ background: `radial-gradient(circle, rgba(${currentTheme.glow1}, 0.15), transparent)`, filter: 'blur(80px)' }}
      />
      <div
        className="fixed bottom-0 right-0 w-[600px] h-[600px] rounded-full animate-pulse-glow pointer-events-none"
        style={{ background: `radial-gradient(circle, rgba(${currentTheme.glow2}, 0.12), transparent)`, filter: 'blur(100px)', animationDelay: '2s' }}
      />
      <div
        className="fixed top-1/3 right-1/4 w-[300px] h-[300px] rounded-full animate-pulse-glow pointer-events-none"
        style={{ background: `radial-gradient(circle, rgba(${currentTheme.glow3}, 0.08), transparent)`, filter: 'blur(70px)', animationDelay: '4s' }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Logo / Header */}
        <header className="text-center mb-8 sm:mb-12 animate-fade-in">
          {/* Astronaut Cat */}
          <div className="flex justify-center mb-2">
            <AstronautCat />
          </div>

          {/* Logo (clickable for easter egg) */}
          <button
            onClick={handleLogoClick}
            className={`font-handwriting text-6xl sm:text-7xl md:text-8xl font-bold text-gradient leading-none cursor-pointer select-none transition-transform hover:scale-105 ${
              easterEggActive ? 'easter-egg-logo' : 'text-gradient-animated'
            }`}
            aria-label="Myverse logo (click 5 times for a secret)"
          >
            Myverse
          </button>

          {/* Easter egg hint/message */}
          {easterEggMsg && (
            <p className="mt-2 text-sm text-purple-300/70 animate-fade-in min-h-[20px]">
              {easterEggMsg}
            </p>
          )}

          {/* Tagline */}
          <p className="mt-3 text-lg sm:text-xl text-purple-200/80 font-light tracking-wide">
            Same you. Different universe.
          </p>

          {/* Hero heading */}
          <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-bold text-white/90 max-w-2xl mx-auto leading-tight">
            Welcome to your little universe.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-purple-300/60 max-w-md mx-auto">
            Your universe, your rules. Explore five cosmic tools designed to inspire, delight, and spark joy.
          </p>

          {/* Explore button */}
          <button
            onClick={scrollToFeatures}
            className="btn-cosmic mt-6 px-8 py-3 flex items-center gap-2 text-sm mx-auto"
            aria-label="Scroll to explore features"
          >
            Explore Myverse
            <ArrowDown size={18} className="animate-bob" />
          </button>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-400/40" />
            <Sparkles size={16} className="text-purple-300/60" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-400/40" />
          </div>
        </header>

        {/* Daily Vibe */}
        <div className="mb-8 animate-slide-up">
          <DailyVibe />
        </div>

        {/* Feature Cards */}
        <div ref={featuresRef} className="scroll-mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-8">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              const isLast = i === features.length - 1;
              return (
                <button
                  key={feature.id}
                  onClick={() => setActiveModal(feature.id)}
                  className={`glass glass-hover card-accent-glow p-6 text-left group animate-slide-up ${
                    isLast ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                  style={{
                    animationDelay: `${i * 0.1}s`,
                    animationFillMode: 'backwards',
                  }}
                  aria-label={`Open ${feature.title}`}
                >
                  <div
                    className="card-accent-glow::after"
                    style={{ background: `linear-gradient(90deg, ${feature.accent}, transparent)` }}
                  />
                  <div className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3"
                      style={{
                        background: `linear-gradient(135deg, ${feature.accent}33, ${feature.accent}11)`,
                        border: `1px solid ${feature.accent}44`,
                      }}
                    >
                      <Icon size={22} style={{ color: feature.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-white text-lg mb-1">{feature.title}</h3>
                      <p className="text-sm text-purple-200/60 leading-snug">{feature.description}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Favorite Quotes */}
        <div className="mb-8">
          <FavoriteQuotes favorites={favorites} onRemove={removeFavorite} />
        </div>

        {/* Footer */}
        <footer className="text-center py-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles size={14} className="text-purple-300/40" />
            <p className="font-handwriting text-lg text-purple-300/50">
              Made with stardust
            </p>
            <Sparkles size={14} className="text-purple-300/40" />
          </div>
          <p className="text-xs text-purple-400/30">
            Your little corner of the universe
          </p>
        </footer>
      </div>

      {/* Modals */}
      <Modal
        open={activeModal === 'universe'}
        onClose={() => setActiveModal(null)}
        title="My Universe"
        icon={<Sparkles size={22} className="text-purple-300" />}
      >
        <MyUniverse />
      </Modal>

      <Modal
        open={activeModal === 'mood'}
        onClose={() => setActiveModal(null)}
        title="Mood Decoder"
        icon={<Brain size={22} className="text-pink-300" />}
      >
        <MoodDecoder />
      </Modal>

      <Modal
        open={activeModal === 'chaos'}
        onClose={() => setActiveModal(null)}
        title="Chaos Box"
        icon={<Dices size={22} className="text-pink-400" />}
      >
        <ChaosBox />
      </Modal>

      <Modal
        open={activeModal === 'fortune'}
        onClose={() => setActiveModal(null)}
        title="Fortune Teller"
        icon={<WandSparkles size={22} className="text-purple-300" />}
      >
        <FortuneTeller />
      </Modal>

      <Modal
        open={activeModal === 'customize'}
        onClose={() => setActiveModal(null)}
        title="Customize"
        icon={<Palette size={22} className="text-purple-300" />}
      >
        <Customize currentTheme={themeId} onThemeChange={handleThemeChange} />
      </Modal>
    </div>
  );
}

export default App;
