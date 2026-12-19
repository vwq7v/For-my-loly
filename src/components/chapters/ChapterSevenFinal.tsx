import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Heart } from 'lucide-react';
import { STORYBOOK_CONFIG } from '../../config/storybook';
import { FireworksCanvas } from '../FireworksCanvas';
import { FourPointStar } from '../BookIllustrations';

interface ChapterSevenFinalProps {
  onPlayChime: (kind: 'celebrate' | 'heart') => void;
  onReplayStory: () => void;
}

export function ChapterSevenFinal({ onPlayChime, onReplayStory }: ChapterSevenFinalProps) {
  const [celebrating, setCelebrating] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [chosenAnswer, setChosenAnswer] = useState<string | null>(null);

  const handleCelebrate = (choice: string) => {
    setChosenAnswer(choice);
    setCelebrating(true);
    setBurstTrigger((n) => n + 1);
    onPlayChime('celebrate');
  };

  return (
    <>
      <FireworksCanvas active={celebrating} burstTrigger={burstTrigger} />

      <div className="book-surface relative rounded-[28px] p-6 sm:p-10 lg:p-14 text-center overflow-hidden">
        <FourPointStar
          size={16}
          color="rgba(198,150,72,0.5)"
          className="absolute top-6 left-6 animate-twinkle"
        />
        <FourPointStar
          size={14}
          color="rgba(169,134,214,0.55)"
          className="absolute top-8 right-8 animate-twinkle"
        />

        <p className="text-xs font-medium tracking-[0.18em] text-[var(--color-ink-muted)]">
          {STORYBOOK_CONFIG.chapters[6].kicker}
        </p>
        <h2 className="font-serif text-[clamp(2.2rem,5.2vw,3.2rem)] font-semibold text-[var(--color-ink-primary)] mt-2 leading-tight">
          {STORYBOOK_CONFIG.chapters[6].title}
        </h2>

        {/* Large gentle animated heart */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto my-6 w-16 h-16 rounded-full flex items-center justify-center"
          style={{
            background: 'radial-gradient(circle, rgba(235,163,198,0.45) 0%, rgba(235,163,198,0) 72%)',
          }}
        >
          <Heart
            size={42}
            className="text-[var(--color-accent-rose)]"
            fill="currentColor"
            fillOpacity={0.92}
          />
        </motion.div>

        {/* Full personal letter to Loly */}
        <div className="max-w-xl mx-auto text-left sm:text-center space-y-4 text-[15px] sm:text-base leading-[1.78] text-[var(--color-ink-primary)] rounded-[24px] bg-[var(--color-page-tint)]/90 border border-[rgba(121,78,176,0.12)] px-6 py-8 sm:px-9 sm:py-10">
          {STORYBOOK_CONFIG.chapterSeven.letterParagraphs.map((line, idx, all) => {
            const isClosing = idx === all.length - 1;
            const isSignOff = idx >= all.length - 3 && idx < all.length - 1;
            return (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'font-serif text-2xl font-semibold text-[var(--color-accent-plum-deep)]'
                    : isClosing
                    ? 'font-serif italic text-[28px] sm:text-[32px] font-semibold text-[var(--color-accent-plum-deep)] pt-3 leading-snug'
                    : isSignOff
                    ? 'font-serif italic text-xl sm:text-[22px] text-[var(--color-accent-plum-deep)] font-medium leading-snug'
                    : ''
                }
              >
                {line}
              </p>
            );
          })}
        </div>

        {/* Question & interactive celebration buttons */}
        <div className="mt-10">
          <p className="font-serif text-2xl sm:text-[28px] font-semibold text-[var(--color-ink-primary)]">
            {STORYBOOK_CONFIG.chapterSeven.question}
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleCelebrate(STORYBOOK_CONFIG.chapterSeven.buttonPrimary)}
              className="w-full sm:w-auto min-h-[52px] px-8 rounded-full text-sm sm:text-base font-medium text-white cursor-pointer transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-plum)] focus-visible:ring-offset-2 whitespace-nowrap"
              style={{
                background: 'linear-gradient(135deg, #8B5EC4 0%, #6D42A6 100%)',
                boxShadow: '0 14px 28px -10px rgba(109, 66, 166, 0.5)',
              }}
            >
              {STORYBOOK_CONFIG.chapterSeven.buttonPrimary}
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleCelebrate(STORYBOOK_CONFIG.chapterSeven.buttonSecondary)}
              className="w-full sm:w-auto min-h-[52px] px-8 rounded-full text-sm sm:text-base font-medium text-[var(--color-accent-plum-deep)] bg-white border border-[rgba(121,78,176,0.28)] hover:bg-[var(--color-lavender-mist)]/60 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-plum)] focus-visible:ring-offset-2 whitespace-nowrap"
            >
              {STORYBOOK_CONFIG.chapterSeven.buttonSecondary}
            </motion.button>
          </div>

          <AnimatePresence>
            {celebrating && (
              <motion.div
                key={`reveal-${chosenAnswer}`}
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8"
              >
                <p
                  data-testid="celebration-reveal"
                  className="font-serif italic text-2xl sm:text-[30px] text-[var(--color-accent-plum-deep)] leading-snug"
                >
                  “{STORYBOOK_CONFIG.chapterSeven.celebrationReveal}”
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Replay button */}
          <div className="mt-9 pt-6 border-t border-[rgba(121,78,176,0.12)]">
            <button
              type="button"
              onClick={() => {
                setCelebrating(false);
                onReplayStory();
              }}
              className="min-h-[46px] px-6 rounded-full inline-flex items-center justify-center gap-2 text-sm font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-accent-plum-deep)] hover:bg-[var(--color-lavender-mist)] transition-colors cursor-pointer"
            >
              <BookOpen size={16} />
              <span>{STORYBOOK_CONFIG.chapterSeven.replayButton}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
