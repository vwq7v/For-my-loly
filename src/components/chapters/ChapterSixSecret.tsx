import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { STORYBOOK_CONFIG } from '../../config/storybook';
import { isCollectionComplete } from '../../utils/storybookLogic';
import { FourPointStar, LockedHeartIllustration } from '../BookIllustrations';

interface ChapterSixSecretProps {
  onPlayChime: (kind: 'heart' | 'unlock') => void;
}

export function ChapterSixSecret({ onPlayChime }: ChapterSixSecretProps) {
  const hearts = STORYBOOK_CONFIG.chapterSix.hearts;
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const [lastPopNote, setLastPopNote] = useState<string | null>(null);

  const unlocked = isCollectionComplete(
    collectedIds,
    hearts.map((h) => h.id)
  );
  const progressRatio = collectedIds.length / hearts.length;

  const handleCollect = (id: string, note: string) => {
    if (collectedIds.includes(id)) return;
    const next = [...collectedIds, id];
    setCollectedIds(next);
    setLastPopNote(note);
    if (next.length === hearts.length) {
      onPlayChime('unlock');
    } else {
      onPlayChime('heart');
    }
  };

  const handleReset = () => {
    setCollectedIds([]);
    setLastPopNote(null);
  };

  return (
    <div className="book-surface rounded-[28px] p-6 sm:p-10 lg:p-12 text-center">
      <p className="text-xs font-medium tracking-[0.18em] text-[var(--color-ink-muted)]">
        {STORYBOOK_CONFIG.chapters[5].kicker}
      </p>
      <h2 className="font-serif text-[clamp(2.1rem,5vw,3rem)] font-semibold text-[var(--color-ink-primary)] mt-2 leading-tight">
        {STORYBOOK_CONFIG.chapters[5].title}
      </h2>
      <p className="text-[15px] sm:text-base text-[var(--color-ink-secondary)] mt-2 max-w-md mx-auto">
        {unlocked
          ? 'You collected every floating heart.'
          : STORYBOOK_CONFIG.chapterSix.helperHint}
      </p>

      {/* Interactive heart-unlocking stage */}
      <div
        className="relative mx-auto mt-8 w-full max-w-lg h-[330px] sm:h-[360px] rounded-[28px] border border-[rgba(121,78,176,0.14)] overflow-hidden flex items-center justify-center"
        style={{
          background: unlocked
            ? 'radial-gradient(circle at 50% 50%, #FBE6F1 0%, #EFE2FB 58%, #FAF5FF 100%)'
            : 'radial-gradient(circle at 50% 50%, #F1E6FC 0%, #F9F5FE 72%)',
        }}
        data-testid="secret-stage"
        data-unlocked={unlocked ? 'true' : 'false'}
      >
        {/* Ambient unlock sparkle stars */}
        {unlocked && (
          <>
            <FourPointStar size={20} color="#E2B25E" className="absolute top-8 left-12 animate-twinkle" />
            <FourPointStar size={16} color="#C38EE3" className="absolute top-12 right-12 animate-twinkle" />
            <FourPointStar size={18} color="#E187B2" className="absolute bottom-10 left-16 animate-twinkle" />
            <FourPointStar size={15} color="#E2B25E" className="absolute bottom-12 right-16 animate-twinkle" />
          </>
        )}

        {/* Central locked / unlocked heart */}
        <motion.div
          animate={
            unlocked
              ? { scale: [1, 1.12, 1.04] }
              : collectedIds.length > 0
              ? { scale: [1, 1.06, 1] }
              : { y: [0, -6, 0] }
          }
          transition={
            unlocked
              ? { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
              : collectedIds.length > 0
              ? { duration: 0.35 }
              : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative z-10 w-44 sm:w-48"
        >
          <LockedHeartIllustration unlocked={unlocked} progressRatio={progressRatio} />
        </motion.div>

        {/* Six floating collectible hearts */}
        <AnimatePresence>
          {hearts.map((heart) => {
            if (collectedIds.includes(heart.id)) return null;
            return (
              <motion.button
                key={heart.id}
                type="button"
                onClick={() => handleCollect(heart.id, heart.note)}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{
                  left: '50%',
                  top: '50%',
                  scale: 0.15,
                  opacity: 0,
                  transition: { duration: 0.38, ease: [0.4, 0, 0.2, 1] },
                }}
                transition={{ duration: 0.32 }}
                whileHover={{ scale: 1.18 }}
                whileTap={{ scale: 0.85 }}
                aria-label={`Collect ${heart.label}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 min-h-[48px] min-w-[48px] flex items-center justify-center rounded-full text-[var(--color-accent-rose)] hover:text-[#B94D81] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-plum)] z-20"
                style={{
                  left: `${heart.initialPos.x}%`,
                  top: `${heart.initialPos.y}%`,
                  filter: 'drop-shadow(0 6px 14px rgba(209, 108, 152, 0.38))',
                }}
              >
                <span
                  className="animate-float-slow flex items-center justify-center"
                  style={{
                    animationDelay: `${heart.driftDelay}s`,
                    animationDuration: `${3.6 + (heart.driftDelay % 1.2)}s`,
                  }}
                >
                  <Heart size={heart.size * 0.68} fill="currentColor" fillOpacity={0.9} />
                </span>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Status & reveal message */}
      <div className="mt-7 min-h-[96px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {unlocked ? (
            <motion.div
              key="unlocked-msg"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <p className="font-serif text-2xl sm:text-[28px] font-medium text-[var(--color-ink-primary)] leading-snug">
                “{STORYBOOK_CONFIG.chapterSix.unlockedMessage}”
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 min-h-[42px] px-4 rounded-full inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent-plum)] hover:bg-[var(--color-lavender-mist)] transition-colors cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>Lock &amp; replay</span>
              </button>
            </motion.div>
          ) : (
            <motion.div key="locked-msg" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="font-serif italic text-xl sm:text-2xl text-[var(--color-ink-secondary)]">
                “{STORYBOOK_CONFIG.chapterSix.lockedMessage}”
              </p>
              <p
                className="text-xs sm:text-sm text-[var(--color-accent-plum)] mt-2 tabular-nums font-medium"
                data-testid="hearts-collected-count"
              >
                {collectedIds.length} of {hearts.length} hearts collected
                {lastPopNote ? ` · ${lastPopNote}` : ''}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
