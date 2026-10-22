import { useMemo, useState } from 'react';
import { Sparkles, Heart, RotateCw, Star } from 'lucide-react';
import { quotes, type Quote } from '@/data/quotes';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { pickRandom } from '@/utils/random';

const SURPRISES = [
  "Surprise! You are made of stardust. Literally. ✨",
  "Fun fact: It takes light 8 minutes to reach Earth from the Sun. You're always seeing the past! 🌅",
  "Surprise! A day on Venus is longer than a year on Venus. Mind = blown. 🪐",
  "Surprise! Space is completely silent—no air means no sound. Shhh... 🤫",
  "Surprise! There are more stars in the universe than grains of sand on Earth. 🏖️",
  "Fun fact: Your body has enough carbon to make 9,000 pencil leads. You're basically a supply depot! ✏️",
  "Surprise! Neutron stars are so dense that a teaspoon would weigh a billion tons. ⚖️",
];

interface StarPosition {
  top: string;
  left: string;
  delay: string;
}

export function MyUniverse() {
  const [currentQuote, setCurrentQuote] = useState<Quote>(() => pickRandom(quotes));
  const [fadeKey, setFadeKey] = useState(0);
  const [surprise, setSurprise] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const favorites = useLocalStorage<Quote[]>('myverse:favorites', []);
  const [favoritesList, setFavorites] = favorites;

  // Stable star positions
  const starPositions = useMemo<StarPosition[]>(
    () =>
      Array.from({ length: 9 }, () => ({
        top: `${15 + Math.random() * 65}%`,
        left: `${8 + Math.random() * 84}%`,
        delay: `${Math.random() * 2}s`,
      })),
    []
  );

  const isFavorite = favoritesList.some(
    (f) => f.text === currentQuote.text && f.author === currentQuote.author
  );

  const newQuote = () => {
    let next = pickRandom(quotes);
    while (next.text === currentQuote.text) next = pickRandom(quotes);
    setCurrentQuote(next);
    setSurprise(null);
    setFadeKey((k) => k + 1);
  };

  const clickStar = () => {
    // 30% chance of a surprise
    if (Math.random() < 0.3) {
      setSurprise(pickRandom(SURPRISES));
      setBurstKey((k) => k + 1);
    } else {
      newQuote();
    }
  };

  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites(favoritesList.filter(
        (f) => !(f.text === currentQuote.text && f.author === currentQuote.author)
      ));
    } else {
      setFavorites([...favoritesList, currentQuote]);
    }
  };

  return (
    <div className="space-y-5">
      {/* Interactive star map */}
      <div className="relative h-36 rounded-2xl overflow-hidden bg-midnight-900/60 border border-white/5 flex items-center justify-center">
        <p className="absolute top-3 left-3 text-xs text-purple-300/50 uppercase tracking-widest z-10">
          Click a star
        </p>
        {/* Background mini stars */}
        {[...Array(12)].map((_, i) => (
          <div
            key={`bg-${i}`}
            className="absolute rounded-full bg-white/30 animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: '1px',
              height: '1px',
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
        {/* Clickable stars */}
        {starPositions.map((pos, i) => (
          <button
            key={i}
            onClick={clickStar}
            className="absolute animate-twinkle hover:scale-150 transition-transform z-10"
            style={{
              top: pos.top,
              left: pos.left,
              animationDelay: pos.delay,
            }}
            aria-label={`Star ${i + 1}`}
          >
            <Star
              size={18}
              className="text-yellow-200"
              fill="currentColor"
              style={{ filter: 'drop-shadow(0 0 6px rgba(251,191,36,0.7))' }}
            />
          </button>
        ))}
        {/* Star burst effect */}
        {surprise && (
          <div
            key={burstKey}
            className="star-burst"
            style={{
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <Sparkles size={32} className="text-yellow-300" />
          </div>
        )}
      </div>

      {/* Surprise message */}
      {surprise && (
        <div key={burstKey} className="quote-card p-4 animate-scale-in border-yellow-400/20" style={{ borderColor: 'rgba(251,191,36,0.2)' }}>
          <div className="flex gap-3 items-start">
            <span className="text-2xl flex-shrink-0">✨</span>
            <p className="text-sm text-yellow-100 leading-relaxed">{surprise}</p>
          </div>
        </div>
      )}

      {/* Current quote */}
      <div key={fadeKey} className="quote-card p-5 animate-fade-in">
        <blockquote className="text-lg leading-relaxed text-purple-100">
          &ldquo;{currentQuote.text}&rdquo;
        </blockquote>
        <p className="mt-3 text-sm text-purple-300/70 text-right">&mdash; {currentQuote.author}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button onClick={newQuote} className="btn-cosmic px-5 py-2.5 flex items-center gap-2 text-sm flex-1 justify-center">
          <RotateCw size={16} /> New Quote
        </button>
        <button
          onClick={toggleFavorite}
          className={`px-5 py-2.5 flex items-center gap-2 text-sm rounded-full border transition-all ${
            isFavorite
              ? 'bg-pink-500/20 border-pink-400/40 text-pink-300'
              : 'bg-white/5 border-white/10 text-purple-200 hover:bg-white/10'
          }`}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
          {isFavorite ? 'Saved' : 'Save'}
        </button>
      </div>

      {/* Favorites count */}
      {favoritesList.length > 0 && (
        <p className="text-center text-xs text-purple-300/50">
          {favoritesList.length} favorite {favoritesList.length === 1 ? 'quote' : 'quotes'} saved
        </p>
      )}
    </div>
  );
}
