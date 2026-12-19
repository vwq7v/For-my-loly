import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { STORYBOOK_CONFIG } from './config/storybook';
import { playSoftChime } from './utils/chimes';
import { clampChapterIndex, getNextSurprise } from './utils/storybookLogic';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { HiddenSurpriseToast } from './components/HiddenSurpriseToast';
import { OpeningCover } from './components/OpeningCover';
import { StorybookFooter, StorybookHeader } from './components/StorybookNav';
import { ChapterOneStart } from './components/chapters/ChapterOneStart';
import { ChapterTwoTimeline } from './components/chapters/ChapterTwoTimeline';
import { ChapterThreeLittleThings } from './components/chapters/ChapterThreeLittleThings';
import { ChapterFourConstellation } from './components/chapters/ChapterFourConstellation';
import { ChapterFiveSoundtrack } from './components/chapters/ChapterFiveSoundtrack';
import { ChapterSixSecret } from './components/chapters/ChapterSixSecret';
import { ChapterSevenFinal } from './components/chapters/ChapterSevenFinal';

function getInitialOpenState(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const totalChapters = STORYBOOK_CONFIG.chapters.length;
  const [isBookOpen, setIsBookOpen] = useState<boolean>(getInitialOpenState);
  const [currentChapter, setCurrentChapter] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [tocOpen, setTocOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [surpriseCount, setSurpriseCount] = useState<number>(0);
  const [surpriseToast, setSurpriseToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setSurpriseToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setSurpriseToast(null);
    }, 4200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const triggerChime = useCallback(
    (kind: 'page' | 'star' | 'heart' | 'unlock' | 'celebrate' | 'card') => {
      playSoftChime(soundEnabled, kind);
    },
    [soundEnabled]
  );

  const handleTriggerSurprise = useCallback(() => {
    const { message, nextCount } = getNextSurprise(
      surpriseCount,
      STORYBOOK_CONFIG.hiddenSurprises
    );
    setSurpriseCount(nextCount);
    playSoftChime(soundEnabled, 'heart');
    showToast(message);
  }, [surpriseCount, soundEnabled, showToast]);

  const handleSelectChapter = useCallback(
    (index: number) => {
      const next = clampChapterIndex(index, totalChapters);
      if (next === currentChapter && isBookOpen) return;
      setDirection(next >= currentChapter ? 1 : -1);
      setCurrentChapter(next);
      setIsBookOpen(true);
      playSoftChime(soundEnabled, 'page');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentChapter, isBookOpen, totalChapters, soundEnabled]
  );

  const handleOpenStory = useCallback(() => {
    setDirection(1);
    setCurrentChapter(0);
    setIsBookOpen(true);
    playSoftChime(soundEnabled, 'page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [soundEnabled]);

  const handleBackToCover = useCallback(() => {
    setTocOpen(false);
    setIsBookOpen(false);
    setCurrentChapter(0);
    playSoftChime(soundEnabled, 'page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [soundEnabled]);

  const handlePrev = useCallback(() => {
    if (currentChapter === 0) {
      handleBackToCover();
    } else {
      handleSelectChapter(currentChapter - 1);
    }
  }, [currentChapter, handleBackToCover, handleSelectChapter]);

  const handleNext = useCallback(() => {
    if (currentChapter < totalChapters - 1) {
      handleSelectChapter(currentChapter + 1);
    }
  }, [currentChapter, totalChapters, handleSelectChapter]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playSoftChime(true, 'star');
      }
      return next;
    });
  }, []);

  // Keyboard arrow navigation when book is open
  useEffect(() => {
    if (!isBookOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape' && tocOpen) setTocOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBookOpen, tocOpen, handleNext, handlePrev]);

  const renderChapter = () => {
    switch (currentChapter) {
      case 0:
        return (
          <ChapterOneStart
            onPlayChime={triggerChime}
            onRevealNote={showToast}
          />
        );
      case 1:
        return <ChapterTwoTimeline onPlayChime={triggerChime} />;
      case 2:
        return <ChapterThreeLittleThings onPlayChime={triggerChime} />;
      case 3:
        return <ChapterFourConstellation onPlayChime={triggerChime} />;
      case 4:
        return <ChapterFiveSoundtrack />;
      case 5:
        return <ChapterSixSecret onPlayChime={triggerChime} />;
      case 6:
        return (
          <ChapterSevenFinal
            onPlayChime={triggerChime}
            onReplayStory={handleBackToCover}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-dvh">
      <AmbientBackdrop />
      <HiddenSurpriseToast
        message={surpriseToast}
        onDismiss={() => setSurpriseToast(null)}
      />

      <AnimatePresence mode="wait">
        {!isBookOpen ? (
          <motion.div
            key="cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97, y: -12 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          >
            <OpeningCover
              onOpenStory={handleOpenStory}
              onTriggerSurprise={handleTriggerSurprise}
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
            />
          </motion.div>
        ) : (
          <motion.div
            key="storybook"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 min-h-dvh flex flex-col"
          >
            <StorybookHeader
              currentChapter={currentChapter}
              totalChapters={totalChapters}
              tocOpen={tocOpen}
              soundEnabled={soundEnabled}
              onToggleToc={() => setTocOpen((v) => !v)}
              onCloseToc={() => setTocOpen(false)}
              onSelectChapter={handleSelectChapter}
              onBackToCover={handleBackToCover}
              onPrev={handlePrev}
              onNext={handleNext}
              onToggleSound={handleToggleSound}
              onTriggerSurprise={handleTriggerSurprise}
            />

            {/* Main storybook page stage */}
            <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentChapter}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 28, scale: 0.988 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -28, scale: 0.988 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                >
                  {renderChapter()}
                </motion.div>
              </AnimatePresence>
            </main>

            <StorybookFooter
              currentChapter={currentChapter}
              totalChapters={totalChapters}
              onPrev={handlePrev}
              onNext={handleNext}
              onSelectChapter={handleSelectChapter}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
