import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { STORYBOOK_CONFIG } from '../../config/storybook';
import { isCollectionComplete } from '../../utils/storybookLogic';
import { FourPointStar } from '../BookIllustrations';

interface ChapterFourConstellationProps {
  onPlayChime: (kind: 'star' | 'unlock') => void;
}

const HEART_PATH_ORDER = ['star-1', 'star-3', 'star-2', 'star-5', 'star-6', 'star-4', 'star-1'];

const TINY_BACKGROUND_STARS = [
  { x: 9, y: 14, r: 1.5, d: '0s' },
  { x: 28, y: 11, r: 1.2, d: '1.1s' },
  { x: 60, y: 12, r: 1.6, d: '0.5s' },
  { x: 89, y: 26, r: 1.3, d: '1.8s' },
  { x: 14, y: 44, r: 1.1, d: '2.2s' },
  { x: 40, y: 22, r: 1.0, d: '0.9s' },
  { x: 64, y: 58, r: 1.2, d: '1.5s' },
  { x: 91, y: 74, r: 1.5, d: '0.3s' },
  { x: 34, y: 84, r: 1.3, d: '2.4s' },
  { x: 72, y: 86, r: 1.1, d: '1.2s' },
  { x: 10, y: 82, r: 1.2, d: '0.7s' },
  { x: 52, y: 8, r: 1.1, d: '1.9s' },
];

export function ChapterFourConstellation({ onPlayChime }: ChapterFourConstellationProps) {
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const stars = STORYBOOK_CONFIG.chapterFour.stars;
  const allComplete = isCollectionComplete(
    openedIds,
    stars.map((s) => s.id)
  );
  const activeStar = stars.find((s) => s.id === activeId) || null;

  const handleStarClick = (id: string) => {
    setActiveId(id);
    if (!openedIds.includes(id)) {
      const next = [...openedIds, id];
      setOpenedIds(next);
      if (next.length === stars.length) {
        onPlayChime('unlock');
      } else {
        onPlayChime('star');
      }
    } else {
      onPlayChime('star');
    }
  };

  const handleReset = () => {
    setOpenedIds([]);
    setActiveId(null);
  };

  const starById = Object.fromEntries(stars.map((s) => [s.id, s]));

  return (
    <div
      className="rounded-[28px] overflow-hidden border border-[rgba(195,165,240,0.22)] shadow-[0_26px_64px_-24px_rgba(34,20,62,0.55)] text-[#F7F1FF]"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% 15%, #4A337A 0%, #2B1D4B 52%, #1C1331 100%)',
      }}
    >
      <div className="p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#CDB7F0]">
              {STORYBOOK_CONFIG.chapters[3].kicker}
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,5vw,3rem)] font-semibold text-white mt-2 leading-tight">
              {STORYBOOK_CONFIG.chapters[3].title}
            </h2>
            <p className="text-[15px] sm:text-base text-[#DCD0F2] mt-2 max-w-xl">
              {STORYBOOK_CONFIG.chapterFour.intro}
            </p>
          </div>

          <div className="flex items-center gap-4 text-sm text-[#DCD0F2] shrink-0">
            <span className="tabular-nums font-medium" data-testid="constellation-count">
              {openedIds.length} of {stars.length} stars
            </span>
            {openedIds.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[40px] px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-medium text-[#EFE6FF] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>Replay sky</span>
              </button>
            )}
          </div>
        </div>

        {/* Interactive Night-Sky Canvas */}
        <div
          className="relative w-full h-[360px] sm:h-[400px] rounded-[24px] overflow-hidden border border-white/10"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(164,126,228,0.2) 0%, rgba(22,15,40,0.45) 75%)',
          }}
          data-testid="constellation-sky"
          data-complete={allComplete ? 'true' : 'false'}
        >
          {/* Ambient background twinkle field */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            {TINY_BACKGROUND_STARS.map((st, idx) => (
              <circle
                key={idx}
                cx={st.x}
                cy={st.y}
                r={st.r * 0.35}
                fill="#FFFFFF"
                opacity="0.55"
                className="animate-twinkle"
                style={{ animationDelay: st.d }}
              />
            ))}

            {/* Glowing heart-constellation connecting lines when all 6 stars are opened */}
            {allComplete && (
              <motion.polyline
                points={HEART_PATH_ORDER.map((id) => {
                  const s = starById[id];
                  return `${s.heart.x},${s.heart.y}`;
                }).join(' ')}
                fill="rgba(218, 160, 224, 0.12)"
                stroke="rgba(255, 232, 185, 0.8)"
                strokeWidth="0.55"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.45, ease: 'easeInOut' }}
              />
            )}
          </svg>

          {/* Six tappable glowing stars */}
          {stars.map((star) => {
            const isOpened = openedIds.includes(star.id);
            const isActive = activeId === star.id;
            const target = allComplete ? star.heart : star.scatter;

            return (
              <motion.button
                key={star.id}
                type="button"
                onClick={() => handleStarClick(star.id)}
                initial={false}
                animate={{
                  left: `${target.x}%`,
                  top: `${target.y}%`,
                  scale: isActive ? 1.2 : allComplete ? 1.08 : 1,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 68,
                  damping: 14,
                  mass: 0.9,
                }}
                whileHover={{ scale: 1.18 }}
                whileTap={{ scale: 0.94 }}
                aria-label={`${star.label}: ${star.title}${isOpened ? ' (opened)' : ''}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 min-h-[52px] min-w-[52px] flex flex-col items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D992]"
              >
                <span
                  className={`flex items-center justify-center rounded-full transition-all duration-300 ${
                    isOpened ? 'star-glow' : ''
                  }`}
                >
                  <FourPointStar
                    size={isOpened ? 30 : 26}
                    color={isOpened ? '#FFE9AE' : '#E7DAFA'}
                  />
                </span>
                <span
                  className={`absolute whitespace-nowrap text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#22173C]/85 backdrop-blur-xs pointer-events-none ${
                    allComplete && (star.id === 'star-1' || star.id === 'star-2')
                      ? 'bottom-full mb-0.5'
                      : 'top-full mt-0.5'
                  } ${isOpened ? 'text-[#FFF4CF]' : 'text-[#DCD0F2]'}`}
                >
                  {isOpened ? star.title : star.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Message panel below sky so text never overlaps stars on small screens */}
        <div className="mt-6 min-h-[92px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {allComplete ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45 }}
                className="text-center max-w-xl"
              >
                <p className="font-serif italic text-2xl sm:text-[28px] text-[#FFEAB6] leading-snug">
                  “{STORYBOOK_CONFIG.chapterFour.revealCaption}”
                </p>
                {activeStar && (
                  <p className="text-sm text-[#E4D7F8] mt-3">
                    <span className="font-semibold text-white">{activeStar.title}:</span>{' '}
                    {activeStar.message}
                  </p>
                )}
              </motion.div>
            ) : activeStar ? (
              <motion.div
                key={activeStar.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="text-center max-w-xl rounded-2xl bg-white/8 border border-white/15 px-6 py-4 w-full"
              >
                <p className="text-xs font-medium tracking-[0.14em] text-[#FFE6A6]">
                  {activeStar.label} — {activeStar.title}
                </p>
                <p className="font-serif text-xl sm:text-2xl text-white mt-1.5 leading-snug">
                  “{activeStar.message}”
                </p>
              </motion.div>
            ) : (
              <motion.p
                key="prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-serif italic text-lg text-[#D1C1EA] text-center"
              >
                Tap any star in the lavender sky to reveal a reason.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
