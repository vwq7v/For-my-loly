import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { STORYBOOK_CONFIG } from '../../config/storybook';
import { FourPointStar } from '../BookIllustrations';

interface ChapterThreeLittleThingsProps {
  onPlayChime: (kind: 'card' | 'unlock') => void;
}

export function ChapterThreeLittleThings({ onPlayChime }: ChapterThreeLittleThingsProps) {
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const cards = STORYBOOK_CONFIG.chapterThree.cards;
  const allOpened = openedIds.length === cards.length;

  const toggleCard = (id: string) => {
    setOpenedIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        return prev.filter((item) => item !== id);
      }
      const next = [...prev, id];
      if (next.length === cards.length) {
        onPlayChime('unlock');
      } else {
        onPlayChime('card');
      }
      return next;
    });
  };

  return (
    <div className="book-surface rounded-[28px] p-6 sm:p-10 lg:p-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--color-ink-muted)]">
            {STORYBOOK_CONFIG.chapters[2].kicker}
          </p>
          <h2 className="font-serif text-[clamp(2.1rem,5vw,3rem)] font-semibold text-[var(--color-ink-primary)] mt-2 leading-tight">
            {STORYBOOK_CONFIG.chapters[2].title}
          </h2>
          <p className="text-[15px] sm:text-base text-[var(--color-ink-secondary)] mt-2">
            {STORYBOOK_CONFIG.chapterThree.intro}
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm text-[var(--color-ink-secondary)] shrink-0">
          <span className="tabular-nums font-medium" data-testid="little-things-count">
            {openedIds.length} of {cards.length} opened
          </span>
          {openedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setOpenedIds([])}
              className="min-h-[40px] px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent-plum)] hover:bg-[var(--color-lavender-mist)] transition-colors cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Fold all</span>
            </button>
          )}
        </div>
      </div>

      {/* Tactile memory cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {cards.map((card, idx) => {
          const isOpen = openedIds.includes(card.id);
          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => toggleCard(card.id)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileTap={{ scale: 0.98 }}
              aria-expanded={isOpen}
              aria-label={isOpen ? `Little thing ${card.number}: ${card.message}` : `Open little thing card ${card.number}`}
              className={`relative min-h-[176px] w-full rounded-2xl p-6 text-left flex flex-col justify-between transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-plum)] ${
                isOpen
                  ? 'bg-white border border-[rgba(121,78,176,0.28)] shadow-[0_14px_30px_-18px_rgba(121,78,176,0.4)]'
                  : 'bg-[var(--color-lavender-mist)]/75 border border-[rgba(121,78,176,0.14)] hover:bg-[var(--color-lavender-mist)]'
              } ${idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-serif text-lg text-[var(--color-accent-plum)] tabular-nums">
                  {card.number}
                </span>
                {isOpen ? (
                  <Heart size={16} className="text-[var(--color-accent-rose)]" fill="currentColor" />
                ) : (
                  <FourPointStar size={14} color="rgba(121,78,176,0.5)" />
                )}
              </div>

              {isOpen ? (
                <motion.p
                  key="revealed"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="font-serif text-xl sm:text-[22px] text-[var(--color-ink-primary)] leading-snug my-3"
                >
                  “{card.message}”
                </motion.p>
              ) : (
                <div className="my-3">
                  <p className="font-serif italic text-xl text-[var(--color-ink-secondary)]">
                    A little memory waiting...
                  </p>
                  <p className="text-xs font-medium text-[var(--color-accent-plum)] mt-2">
                    {card.prompt}
                  </p>
                </div>
              )}

              <div className="h-px w-full bg-[rgba(121,78,176,0.1)]" aria-hidden="true" />
            </motion.button>
          );
        })}

        {/* Quiet completion note filling the 6th grid slot gracefully on desktop */}
        <div
          className={`rounded-2xl p-6 flex flex-col justify-center items-center text-center border border-dashed border-[rgba(121,78,176,0.24)] min-h-[140px] ${
            allOpened ? 'bg-[var(--color-lavender-canvas)]' : 'bg-transparent'
          }`}
        >
          <FourPointStar
            size={20}
            color={allOpened ? '#C69648' : 'rgba(121,78,176,0.35)'}
            className={allOpened ? 'mb-2 animate-twinkle' : 'mb-2'}
          />
          <p className="font-serif italic text-lg text-[var(--color-ink-secondary)]">
            {allOpened
              ? 'Every little thing here adds up to a very bright year.'
              : `${cards.length - openedIds.length} more little ${
                  cards.length - openedIds.length === 1 ? 'note' : 'notes'
                } to uncover.`}
          </p>
        </div>
      </div>
    </div>
  );
}
