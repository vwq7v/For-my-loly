import { useState } from 'react';
import { motion } from 'framer-motion';
import { STORYBOOK_CONFIG } from '../../config/storybook';
import { FourPointStar, PicklesAndFalafelIllustration } from '../BookIllustrations';

interface ChapterOneStartProps {
  onPlayChime: (kind: 'card' | 'heart') => void;
  onRevealNote: (message: string) => void;
}

export function ChapterOneStart({ onPlayChime, onRevealNote }: ChapterOneStartProps) {
  const [bubbleTapped, setBubbleTapped] = useState(false);

  const handleBubbleClick = () => {
    setBubbleTapped(true);
    onPlayChime('heart');
    onRevealNote(STORYBOOK_CONFIG.chapterOne.bubbleEasterEgg);
  };

  return (
    <div className="book-surface rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 relative">
      {/* Subtle book spine crease on desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 book-spine-desktop z-10"
      />

      {/* Left page: title + cute speech bubble illustration */}
      <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-[var(--color-page-tint)]/75">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--color-ink-muted)]">
            {STORYBOOK_CONFIG.chapters[0].kicker}
          </p>
          <h2 className="font-serif text-[clamp(2.1rem,5vw,3rem)] font-semibold text-[var(--color-ink-primary)] mt-2 leading-tight text-balance">
            {STORYBOOK_CONFIG.chapters[0].title}
          </h2>
        </div>

        <div className="my-8 lg:my-6 flex flex-col items-center">
          {/* Interactive animated speech bubble */}
          <button
            type="button"
            onClick={handleBubbleClick}
            aria-label="Tap the story reply speech bubble"
            className="relative max-w-xs w-full cursor-pointer rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-plum)]"
          >
            <motion.div
              whileHover={{ scale: 1.03, rotate: -0.6 }}
              whileTap={{ scale: 0.97 }}
              animate={bubbleTapped ? { y: [0, -6, 0] } : { y: [0, -4, 0] }}
              transition={
                bubbleTapped
                  ? { duration: 0.45 }
                  : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="relative w-full rounded-[24px] bg-white px-6 py-5 text-center border border-[rgba(121,78,176,0.2)] shadow-[0_14px_32px_-16px_rgba(121,78,176,0.35)]"
            >
              <FourPointStar
                size={14}
                color="#D9A85B"
                className="absolute -top-2 -right-1.5"
              />
              <span className="font-serif italic text-xl sm:text-2xl font-medium text-[var(--color-accent-plum-deep)] leading-snug block">
                “{STORYBOOK_CONFIG.chapterOne.speechBubble}”
              </span>
              {/* Speech bubble tail */}
              <span
                aria-hidden="true"
                className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rotate-45 bg-white border-r border-b border-[rgba(121,78,176,0.2)]"
              />
            </motion.div>
          </button>

          <PicklesAndFalafelIllustration className="w-56 h-auto mt-5" />
          <p className="text-xs text-[var(--color-ink-muted)] mt-1">
            Tap the reply above for a tiny note
          </p>
        </div>
      </div>

      {/* Right page: story text */}
      <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5 border-t lg:border-t-0 border-[rgba(121,78,176,0.1)]">
        <div className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-[var(--color-ink-primary)] max-w-prose">
          {STORYBOOK_CONFIG.chapterOne.openingParagraphs.map((para, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 * idx }}
            >
              {para}
            </motion.p>
          ))}
        </div>

        <div className="py-2 flex items-center gap-3 text-[var(--color-accent-lilac)]" aria-hidden="true">
          <span className="h-px flex-1 bg-[rgba(121,78,176,0.16)]" />
          <FourPointStar size={12} color="currentColor" />
          <span className="h-px flex-1 bg-[rgba(121,78,176,0.16)]" />
        </div>

        <div className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-[var(--color-ink-primary)] max-w-prose">
          {STORYBOOK_CONFIG.chapterOne.closingParagraphs.map((para, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 + 0.1 * idx }}
              className={idx === 1 ? 'font-serif italic text-xl sm:text-[22px] text-[var(--color-accent-plum-deep)] leading-snug pt-1' : ''}
            >
              {para}
            </motion.p>
          ))}
        </div>
      </div>
    </div>
  );
}
