import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, Heart, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { STORYBOOK_CONFIG } from '../config/storybook';

interface StorybookNavProps {
  currentChapter: number;
  totalChapters: number;
  tocOpen: boolean;
  soundEnabled: boolean;
  onToggleToc: () => void;
  onCloseToc: () => void;
  onSelectChapter: (index: number) => void;
  onBackToCover: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleSound: () => void;
  onTriggerSurprise: () => void;
}

export function StorybookHeader({
  currentChapter,
  tocOpen,
  soundEnabled,
  onToggleToc,
  onCloseToc,
  onSelectChapter,
  onBackToCover,
  onToggleSound,
  onTriggerSurprise,
}: StorybookNavProps) {
  const chapter = STORYBOOK_CONFIG.chapters[currentChapter];

  return (
    <>
      {/* Clean 1-row, 3-zone header (56px height) */}
      <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between gap-4 bg-[var(--color-lavender-canvas)]/82 backdrop-blur-md border-b border-[rgba(121,78,176,0.12)]">
        {/* Zone 1: Single-line wordmark */}
        <button
          type="button"
          onClick={onBackToCover}
          className="font-serif text-xl font-semibold tracking-[0.1em] text-[var(--color-ink-primary)] whitespace-nowrap shrink-0 hover:text-[var(--color-accent-plum)] transition-colors cursor-pointer min-h-[44px] flex items-center"
        >
          {STORYBOOK_CONFIG.title}
        </button>

        {/* Zone 2: Chapter indicator */}
        <nav
          aria-label="Current chapter"
          className="hidden lg:flex items-center gap-5 text-sm text-[var(--color-ink-secondary)] overflow-hidden"
        >
          {STORYBOOK_CONFIG.chapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(ch.id)}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                ch.id === currentChapter
                  ? 'border-[var(--color-accent-plum)] text-[var(--color-ink-primary)] font-medium'
                  : 'border-transparent hover:text-[var(--color-accent-plum)]'
              }`}
            >
              {ch.shortTitle}
            </button>
          ))}
        </nav>

        <span className="lg:hidden text-xs font-medium text-[var(--color-ink-secondary)] truncate">
          {chapter.kicker}
        </span>

        {/* Zone 3: Minimal functional actions */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onTriggerSurprise}
            aria-label="Tap heart charm for a secret note"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[var(--color-accent-rose)] hover:bg-white/60 transition-colors cursor-pointer"
          >
            <Heart size={17} fill="currentColor" fillOpacity={0.75} />
          </button>
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute gentle chimes' : 'Enable gentle chimes'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[var(--color-ink-secondary)] hover:bg-white/60 transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>
          <button
            type="button"
            onClick={onToggleToc}
            aria-label="Open chapter index"
            aria-expanded={tocOpen}
            className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[var(--color-ink-primary)] hover:bg-white/60 transition-colors cursor-pointer"
          >
            <Menu size={19} />
          </button>
        </div>
      </header>

      {/* Mobile / accessible table of contents drawer */}
      <AnimatePresence>
        {tocOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseToc}
              className="fixed inset-0 z-40 bg-[#231936]/35 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Storybook chapters"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-0 inset-x-0 z-50 rounded-t-[28px] bg-[#FFFDFF] border-t border-[rgba(121,78,176,0.16)] shadow-2xl px-5 pt-3 pb-6"
            >
              <div className="w-10 h-1 bg-[rgba(121,78,176,0.2)] rounded-full mx-auto mb-3" />
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink-primary)]">
                  Chapters
                </h2>
                <button
                  type="button"
                  onClick={onCloseToc}
                  aria-label="Close chapters menu"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[var(--color-ink-secondary)] hover:bg-[var(--color-lavender-mist)] cursor-pointer"
                >
                  <X size={19} />
                </button>
              </div>
              <div className="divide-y divide-[rgba(121,78,176,0.1)] max-h-[60dvh] overflow-y-auto">
                <button
                  type="button"
                  onClick={() => {
                    onBackToCover();
                    onCloseToc();
                  }}
                  className="w-full min-h-[48px] flex items-center gap-3 text-left py-2.5 text-sm text-[var(--color-ink-secondary)] hover:text-[var(--color-accent-plum)] cursor-pointer"
                >
                  <BookOpen size={16} />
                  <span>Opening Cover</span>
                </button>
                {STORYBOOK_CONFIG.chapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      onSelectChapter(ch.id);
                      onCloseToc();
                    }}
                    className={`w-full min-h-[50px] flex items-center justify-between text-left py-2.5 transition-colors cursor-pointer ${
                      ch.id === currentChapter
                        ? 'text-[var(--color-accent-plum-deep)] font-semibold'
                        : 'text-[var(--color-ink-primary)] hover:text-[var(--color-accent-plum)]'
                    }`}
                  >
                    <span>
                      <span className="text-xs text-[var(--color-ink-muted)] mr-3 tabular-nums">
                        0{ch.id + 1}
                      </span>
                      <span className="text-base">{ch.title}</span>
                    </span>
                    {ch.id === currentChapter && (
                      <span className="text-xs font-medium text-[var(--color-accent-plum)]">
                        Reading
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export function StorybookFooter({
  currentChapter,
  totalChapters,
  onPrev,
  onNext,
  onSelectChapter,
}: Pick<
  StorybookNavProps,
  'currentChapter' | 'totalChapters' | 'onPrev' | 'onNext' | 'onSelectChapter'
>) {
  const isFirst = currentChapter === 0;
  const isLast = currentChapter === totalChapters - 1;

  return (
    <footer className="fixed bottom-0 inset-x-0 z-30 h-14 pb-safe bg-[var(--color-lavender-canvas)]/88 backdrop-blur-md border-t border-[rgba(121,78,176,0.12)]">
      <div className="max-w-5xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onPrev}
          className="min-h-[44px] px-3 sm:px-4 rounded-full inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)] hover:bg-white/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          aria-label={isFirst ? 'Back to cover' : 'Previous chapter'}
        >
          <ChevronLeft size={18} />
          <span>{isFirst ? 'Cover' : 'Previous'}</span>
        </button>

        {/* Chapter page indicator dots */}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Chapter pages">
          {Array.from({ length: totalChapters }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === currentChapter}
              aria-label={`Go to chapter ${idx + 1}: ${STORYBOOK_CONFIG.chapters[idx].title}`}
              onClick={() => onSelectChapter(idx)}
              className={`min-h-[36px] min-w-[20px] flex items-center justify-center cursor-pointer`}
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  idx === currentChapter
                    ? 'w-5 h-2 bg-[var(--color-accent-plum)]'
                    : 'w-2 h-2 bg-[rgba(121,78,176,0.26)] hover:bg-[rgba(121,78,176,0.5)]'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          className={`min-h-[44px] px-3 sm:px-4 rounded-full inline-flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
            isLast
              ? 'text-[var(--color-ink-muted)]/50 cursor-default'
              : 'text-[var(--color-accent-plum-deep)] hover:bg-white/70 cursor-pointer'
          }`}
          aria-label="Next chapter"
        >
          <span>{isLast ? 'Fin' : 'Next'}</span>
          {!isLast && <ChevronRight size={18} />}
        </button>
      </div>
    </footer>
  );
}
