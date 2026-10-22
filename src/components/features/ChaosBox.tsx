import { useRef, useState } from 'react';
import { Shuffle, HelpCircle, Gamepad2, RefreshCw } from 'lucide-react';
import { challenges, sillyQuestions, miniGames } from '@/data/chaos';
import { pickRandom } from '@/utils/random';

type Tab = 'challenge' | 'question' | 'game';

export function ChaosBox() {
  const [tab, setTab] = useState<Tab>('challenge');
  const [content, setContent] = useState<string>('');
  const [emoji, setEmoji] = useState<string>('🎲');
  const [fadeKey, setFadeKey] = useState(0);
  const [gameResult, setGameResult] = useState<string>('');
  const lastChallenge = useRef<string>('');
  const lastQuestion = useRef<string>('');

  const roll = () => {
    if (tab === 'challenge') {
      let c = pickRandom(challenges);
      while (c.text === lastChallenge.current) c = pickRandom(challenges);
      lastChallenge.current = c.text;
      setContent(c.text);
      setEmoji(c.emoji);
    } else if (tab === 'question') {
      let q = pickRandom(sillyQuestions);
      while (q === lastQuestion.current) q = pickRandom(sillyQuestions);
      lastQuestion.current = q;
      setContent(q);
      setEmoji('🤔');
    }
    setGameResult('');
    setFadeKey((k) => k + 1);
  };

  const playGame = (gameIndex: number) => {
    const game = miniGames[gameIndex];
    setEmoji(game.emoji);
    setFadeKey((k) => k + 1);

    if (game.name === 'Cosmic Coin Flip') {
      const result = Math.random() > 0.5 ? 'Heads 🪙' : 'Tails 🪙';
      setGameResult(result);
      setContent('');
    } else if (game.name === 'Lucky Star Picker') {
      const stars = ['⭐', '🌟', '✨', '💫', '🌠'];
      const picked = pickRandom(stars);
      const lucky = Math.random() > 0.5;
      setGameResult(lucky ? `${picked} Lucky star! The universe favors you today!` : `${picked} Not today... but the stars say try again!`);
      setContent('');
    } else if (game.name === 'Galaxy Rock Paper Scissors') {
      const choices = ['Rock', 'Paper', 'Scissors'];
      const player = pickRandom(choices);
      const universe = pickRandom(choices);
      const emojis: Record<string, string> = { Rock: '✊', Paper: '✋', Scissors: '✌️' };
      let outcome: string;
      if (player === universe) {
        outcome = "It's a cosmic tie!";
      } else if (
        (player === 'Rock' && universe === 'Scissors') ||
        (player === 'Paper' && universe === 'Rock') ||
        (player === 'Scissors' && universe === 'Paper')
      ) {
        outcome = 'You win! The universe is impressed!';
      } else {
        outcome = 'The universe wins this round!';
      }
      setGameResult(`You: ${emojis[player]} ${player}  vs  Universe: ${emojis[universe]} ${universe}\n${outcome}`);
      setContent('');
    }
  };

  return (
    <div className="space-y-5">
      {/* Tabs */}
      <div className="flex gap-1 sm:gap-2 p-1 bg-white/5 rounded-full" role="tablist">
        {([
          { id: 'challenge' as Tab, label: 'Challenges', icon: Shuffle },
          { id: 'question' as Tab, label: 'Questions', icon: HelpCircle },
          { id: 'game' as Tab, label: 'Mini Games', icon: Gamepad2 },
        ]).map((t) => (
          <button
            key={t.id}
            onClick={() => { setTab(t.id); setContent(''); setGameResult(''); }}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-1 sm:px-2 rounded-full text-xs font-medium transition-all ${
              tab === t.id
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'text-purple-200/60 hover:text-purple-200'
            }`}
            role="tab"
            aria-selected={tab === t.id}
          >
            <t.icon size={14} />
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {tab !== 'game' && (
        <>
          {content ? (
            <div key={fadeKey} className="quote-card p-5 animate-fade-in min-h-[100px] flex items-center">
              <div className="flex gap-3 items-start">
                <span className="text-3xl flex-shrink-0">{emoji}</span>
                <p className="text-base leading-relaxed text-purple-100">{content}</p>
              </div>
            </div>
          ) : (
            <div className="quote-card p-5 text-center min-h-[100px] flex items-center justify-center">
              <p className="text-sm text-purple-300/40">
                {tab === 'challenge' ? 'Hit the button for a cosmic challenge!' : 'Get a silly question from the universe!'}
              </p>
            </div>
          )}
          <button onClick={roll} className="btn-cosmic px-5 py-2.5 flex items-center gap-2 text-sm w-full justify-center">
            <RefreshCw size={16} /> {tab === 'challenge' ? 'Give Me a Challenge!' : 'Ask the Universe'}
          </button>
        </>
      )}

      {tab === 'game' && (
        <div className="space-y-3">
          {miniGames.map((game, i) => (
            <button
              key={game.name}
              onClick={() => playGame(i)}
              className="quote-card p-4 w-full text-left hover:bg-white/10 transition-all flex items-center gap-3 group"
            >
              <span className="text-2xl group-hover:scale-125 transition-transform">{game.emoji}</span>
              <div>
                <p className="text-sm font-semibold text-purple-100">{game.name}</p>
                <p className="text-xs text-purple-300/60">{game.description}</p>
              </div>
            </button>
          ))}
          {gameResult && (
            <div key={fadeKey} className="quote-card p-5 animate-scale-in">
              <p className="text-base text-purple-100 whitespace-pre-line text-center">{gameResult}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
