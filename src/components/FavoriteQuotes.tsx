import { Trash2, Heart } from 'lucide-react';
import type { Quote } from '@/data/quotes';

interface FavoriteQuotesProps {
  favorites: Quote[];
  onRemove: (quote: Quote) => void;
}

export function FavoriteQuotes({ favorites, onRemove }: FavoriteQuotesProps) {
  if (favorites.length === 0) {
    return (
      <div className="glass p-6 text-center">
        <Heart size={24} className="text-purple-300/30 mx-auto mb-2" />
        <p className="text-sm text-purple-300/50">
          No favorites yet! Tap the heart on a quote to save it here.
        </p>
      </div>
    );
  }

  return (
    <div className="glass p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Heart size={18} className="text-pink-400" fill="currentColor" />
        <h3 className="font-handwriting text-xl text-white">Your Favorite Quotes</h3>
      </div>
      <div className="space-y-3 max-h-64 overflow-y-auto no-scrollbar">
        {favorites.map((quote, i) => (
          <div key={i} className="quote-card p-3 flex items-start justify-between gap-2 group">
            <div className="flex-1 min-w-0">
              <p className="text-sm text-purple-100 leading-snug">"{quote.text}"</p>
              <p className="text-xs text-purple-300/50 mt-1">— {quote.author}</p>
            </div>
            <button
              onClick={() => onRemove(quote)}
              className="flex-shrink-0 p-1.5 rounded-full text-purple-300/40 hover:text-pink-400 hover:bg-pink-500/10 transition-all"
              aria-label="Remove favorite"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
