import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Heart, Volume2, VolumeX } from 'lucide-react';
import { STORYBOOK_CONFIG } from '../config/storybook';
import { calculateElapsedTime } from '../utils/storybookLogic';
import { FourPointStar, StorybookCrest } from './BookIllustrations';

interface OpeningCoverProps {
  onOpenStory: () => void;
  onTriggerSurprise: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function OpeningCover({
  onOpenStory,
  onTriggerSurprise,
  soundEnabled,
  onToggleSound,
}: OpeningCoverProps) {
  const [elapsed, setElapsed] = useState(() =>
    calculateElapsedTime(STORYBOOK_CONFIG.dates.startIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsed(calculateElapsedTime(STORYBOOK_CONFIG.dates.startIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: elapsed.days.toLocaleString() },
    { label: 'Hours', value: elapsed.formattedHours },
    { label: 'Minutes', value: elapsed.formattedMinutes },
    { label: 'Seconds', value: elapsed.formattedSeconds },
  ];

  return (
    <section
      aria-label="Storybook cover"
      className="relative z-10 min-h-dvh flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-10"
    >
      {/* Subtle sound toggle tucked cleanly in corner */}
      <div className="fixed top-4 right-4 z-30">
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute gentle chimes' : 'Enable gentle chimes'}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full book-surface text-[var(--color-accent-plum)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="book-surface relative w-full max-w-2xl rounded-[32px] px-6 py-10 sm:px-12 sm:py-14 text-center overflow-hidden"
      >
        {/* Subtle inner gilt-lavender frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[24px] border border-[rgba(121,78,176,0.14)]"
        />

        {/* Delicate corner stars */}
        <FourPointStar
          size={14}
          color="rgba(198,150,72,0.55)"
          className="absolute top-6 left-6 animate-twinkle"
        />
        <FourPointStar
          size={12}
          color="rgba(169,134,214,0.6)"
          className="absolute bottom-6 right-6 animate-twinkle"
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* Interactive heart charm Easter egg */}
          <button
            type="button"
            onClick={onTriggerSurprise}
            aria-label="Tap decorative heart for a secret message"
            className="mb-3 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[var(--color-accent-rose)] hover:scale-110 active:scale-95 transition-transform cursor-pointer"
          >
            <Heart size={24} fill="currentColor" fillOpacity={0.85} className="animate-float-slow" />
          </button>

          <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-ink-muted)] mb-2">
            For {STORYBOOK_CONFIG.recipientName}
          </p>

          <h1 className="font-serif title-glow text-[clamp(3.2rem,10vw,5.4rem)] font-semibold tracking-[0.14em] text-[var(--color-ink-primary)] leading-none">
            {STORYBOOK_CONFIG.title}
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-[var(--color-accent-plum-deep)] mt-3 leading-snug">
            {STORYBOOK_CONFIG.subtitle}
          </p>

          <StorybookCrest className="w-44 h-12 my-4" />

          {/* Clean unboxed date typography */}
          <p className="text-sm sm:text-base font-medium text-[var(--color-ink-secondary)] flex items-center justify-center gap-2.5 flex-wrap">
            <span>{STORYBOOK_CONFIG.dates.startDisplay}</span>
            <span aria-hidden="true" className="text-[var(--color-accent-lilac)]">
              →
            </span>
            <span>{STORYBOOK_CONFIG.dates.anniversaryDisplay}</span>
          </p>

          {/* Live elapsed-time counter */}
          <div className="mt-8 w-full max-w-lg">
            <p className="text-xs text-[var(--color-ink-muted)] mb-3">
              Time since we first met
            </p>
            <div
              data-testid="elapsed-counter"
              className="grid grid-cols-4 gap-2 sm:gap-3"
              aria-label={`Elapsed time: ${elapsed.days} days, ${elapsed.hours} hours, ${elapsed.minutes} minutes, ${elapsed.seconds} seconds`}
            >
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-2xl bg-[var(--color-lavender-canvas)]/85 border border-[rgba(121,78,176,0.12)] py-3.5 px-1 sm:px-3"
                >
                  <div className="font-serif tabular-nums text-2xl sm:text-4xl font-semibold text-[var(--color-ink-primary)] leading-none">
                    {unit.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-[var(--color-ink-muted)] mt-1.5">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Primary glowing CTA */}
          <button
            type="button"
            onClick={onOpenStory}
            className="mt-9 min-h-[52px] px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2.5 text-sm sm:text-base font-medium text-white cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-plum)] focus-visible:ring-offset-2 whitespace-nowrap"
            style={{
              background: 'linear-gradient(135deg, #8B5EC4 0%, #6D42A6 100%)',
              boxShadow:
                '0 14px 30px -10px rgba(109, 66, 166, 0.55), 0 0 24px rgba(169, 134, 214, 0.35)',
            }}
          >
            <BookOpen size={18} />
            <span>{STORYBOOK_CONFIG.openingButtonLabel}</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
