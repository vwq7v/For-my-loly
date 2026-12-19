import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import { STORYBOOK_CONFIG } from '../../config/storybook';
import { FourPointStar } from '../BookIllustrations';

interface ChapterTwoTimelineProps {
  onPlayChime: (kind: 'card' | 'heart') => void;
}

export function ChapterTwoTimeline({ onPlayChime }: ChapterTwoTimelineProps) {
  const [expandedId, setExpandedId] = useState<string | null>(STORYBOOK_CONFIG.chapterTwo.entries[0].id);

  const handleToggle = (id: string) => {
    onPlayChime('card');
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="book-surface rounded-[28px] p-6 sm:p-10 lg:p-12">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-medium tracking-[0.18em] text-[var(--color-ink-muted)]">
          {STORYBOOK_CONFIG.chapters[1].kicker}
        </p>
        <h2 className="font-serif text-[clamp(2.1rem,5vw,3rem)] font-semibold text-[var(--color-ink-primary)] mt-2 leading-tight">
          {STORYBOOK_CONFIG.chapters[1].title}
        </h2>
        <p className="text-[15px] sm:text-base text-[var(--color-ink-secondary)] mt-3 leading-relaxed">
          {STORYBOOK_CONFIG.chapterTwo.intro}
        </p>
      </div>

      {/* Vertical interactive timeline */}
      <div className="relative pl-9 sm:pl-12 max-w-3xl">
        {/* Glowing vertical line */}
        <div
          aria-hidden="true"
          className="absolute left-[13px] sm:left-[15px] top-3 bottom-3 w-[2px] rounded-full"
          style={{
            background:
              'linear-gradient(180deg, rgba(169,134,214,0.35) 0%, rgba(121,78,176,0.75) 50%, rgba(209,108,152,0.55) 100%)',
          }}
        />

        <div className="space-y-8">
          {STORYBOOK_CONFIG.chapterTwo.entries.map((entry, idx) => {
            const isExpanded = expandedId === entry.id;
            return (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Glowing date marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-9 sm:-left-12 top-5 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isExpanded ? 'scale-110' : 'scale-100'
                  }`}
                  style={{
                    background:
                      idx === 0
                        ? 'linear-gradient(135deg, #A986D6, #794EB0)'
                        : 'linear-gradient(135deg, #E395BA, #B667AE)',
                    boxShadow: isExpanded
                      ? '0 0 0 6px rgba(169,134,214,0.22), 0 0 18px rgba(121,78,176,0.45)'
                      : '0 0 0 4px rgba(169,134,214,0.14)',
                  }}
                >
                  {idx === 0 ? (
                    <FourPointStar size={12} color="#FFFFFF" />
                  ) : (
                    <Heart size={12} color="#FFFFFF" fill="#FFFFFF" />
                  )}
                </span>

                <button
                  type="button"
                  onClick={() => handleToggle(entry.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left rounded-2xl bg-[var(--color-page-tint)] border border-[rgba(121,78,176,0.14)] p-5 sm:p-6 hover:border-[rgba(121,78,176,0.3)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-plum)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs sm:text-sm font-medium text-[var(--color-accent-plum)] tabular-nums">
                        {entry.date}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[var(--color-ink-primary)] mt-1 leading-snug">
                        {entry.title}
                      </h3>
                    </div>
                    <span
                      className={`mt-1 min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full text-[var(--color-ink-muted)] transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[var(--color-accent-plum)]' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown size={19} />
                    </span>
                  </div>

                  <p className="text-[15px] sm:text-base text-[var(--color-ink-primary)] leading-[1.7] mt-3">
                    “{entry.summary}”
                  </p>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 mt-4 border-t border-[rgba(121,78,176,0.12)] font-serif italic text-lg text-[var(--color-ink-secondary)] leading-relaxed">
                          {entry.detailNote}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
