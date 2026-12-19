import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, RotateCcw, Upload, Volume2, VolumeX } from 'lucide-react';
import { STORYBOOK_CONFIG } from '../../config/storybook';
import {
  computeExcerptProgress,
  computeFadeVolume,
  formatSecondsMMSS,
  normalizeExcerptBounds,
  shouldStopExcerpt,
} from '../../utils/storybookLogic';
import { LavenderVinylIllustration } from '../BookIllustrations';

const VISUALIZER_BARS = [0.55, 0.9, 0.7, 1.0, 0.6, 0.85, 0.45, 0.78, 0.65, 0.92, 0.5, 0.72];

export function ChapterFiveSoundtrack() {
  const tracks = STORYBOOK_CONFIG.soundtrack.tracks;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const track = tracks[selectedIndex];

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const localUrlRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(track.startTime);
  const [mediaDuration, setMediaDuration] = useState<number | undefined>(undefined);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [overrideSrc, setOverrideSrc] = useState<string | null>(null);

  const activeSrc = overrideSrc ?? track.src;
  const { safeStart, safeEnd, duration } = normalizeExcerptBounds(
    track.startTime,
    track.endTime,
    mediaDuration
  );
  const progress = computeExcerptProgress(currentTime, track.startTime, track.endTime, mediaDuration);

  const stopRaf = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  // Stop audio and clean up object URLs on chapter unmount or leaving the music page.
  useEffect(() => {
    return () => {
      stopRaf();
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (localUrlRef.current) {
        URL.revokeObjectURL(localUrlRef.current);
        localUrlRef.current = null;
      }
    };
  }, []);

  // Reset state cleanly when switching tracks
  useEffect(() => {
    stopRaf();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setHasEnded(false);
    setAudioError(false);
    setMediaDuration(undefined);
    setCurrentTime(track.startTime);
  }, [selectedIndex, track.startTime, activeSrc]);

  // Keep audio element volume synced with fade envelope during playback
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMuted) {
      audio.volume = 0;
      return;
    }
    if (!isPlaying) {
      audio.volume = volume;
      return;
    }
    audio.volume = computeFadeVolume(
      audio.currentTime,
      safeStart,
      safeEnd,
      track.fadeInSec,
      track.fadeOutSec,
      volume
    );
  }, [volume, isMuted, isPlaying, safeStart, safeEnd, track.fadeInSec, track.fadeOutSec]);

  // Smooth RAF loop for excerpt boundary enforcement, progress, and musical fade-in/out
  useEffect(() => {
    if (!isPlaying) {
      stopRaf();
      return;
    }

    const tick = () => {
      const audio = audioRef.current;
      if (!audio) return;

      const t = audio.currentTime;
      setCurrentTime(t);

      if (shouldStopExcerpt(t, safeEnd) || audio.ended) {
        audio.pause();
        audio.currentTime = safeStart;
        setCurrentTime(safeStart);
        setIsPlaying(false);
        setHasEnded(true);
        stopRaf();
        return;
      }

      if (!isMuted) {
        audio.volume = computeFadeVolume(
          t,
          safeStart,
          safeEnd,
          track.fadeInSec,
          track.fadeOutSec,
          volume
        );
      } else {
        audio.volume = 0;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return stopRaf;
  }, [isPlaying, safeStart, safeEnd, track.fadeInSec, track.fadeOutSec, volume, isMuted]);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    // Always start from excerpt beginning when beginning or replaying after end
    if (hasEnded || audio.currentTime < safeStart || shouldStopExcerpt(audio.currentTime, safeEnd)) {
      audio.currentTime = safeStart;
      setCurrentTime(safeStart);
      setHasEnded(false);
    }

    audio.volume = isMuted
      ? 0
      : computeFadeVolume(
          audio.currentTime,
          safeStart,
          safeEnd,
          track.fadeInSec,
          track.fadeOutSec,
          volume
        );

    try {
      await audio.play();
      setAudioError(false);
      setIsPlaying(true);
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      if (!isAbort && audio.error) {
        setAudioError(true);
      }
      setIsPlaying(false);
    }
  };

  const handleRestartExcerpt = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = safeStart;
    setCurrentTime(safeStart);
    setHasEnded(false);
    audio.volume = isMuted
      ? 0
      : computeFadeVolume(safeStart, safeStart, safeEnd, track.fadeInSec, track.fadeOutSec, volume);
    if (!isPlaying) {
      try {
        await audio.play();
        setAudioError(false);
        setIsPlaying(true);
      } catch (err) {
        const isAbort = err instanceof DOMException && err.name === 'AbortError';
        if (!isAbort && audio.error) {
          setAudioError(true);
        }
      }
    }
  };

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => {
    const ratio = parseFloat(event.target.value);
    const targetTime = safeStart + ratio * duration;
    setCurrentTime(targetTime);
    setHasEnded(false);
    if (audioRef.current && !audioError) {
      try {
        audioRef.current.currentTime = targetTime;
      } catch {
        // Ignore seek error before metadata loads
      }
    }
  };

  const handleLocalFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (localUrlRef.current) {
      URL.revokeObjectURL(localUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    localUrlRef.current = url;
    setOverrideSrc(url);
    setAudioError(false);
    setHasEnded(false);
    setIsPlaying(false);
  };

  return (
    <div className="book-surface rounded-[28px] p-6 sm:p-10 lg:p-12">
      {/* Single audio instance managed for this chapter only */}
      <audio
        ref={audioRef}
        src={activeSrc}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) {
            setMediaDuration(d);
            setAudioError(false);
            const targetStart = Math.min(Math.max(0, track.startTime), d);
            if (e.currentTarget.currentTime < targetStart) {
              e.currentTarget.currentTime = targetStart;
              setCurrentTime(targetStart);
            }
          }
        }}
        onError={() => {
          setAudioError(true);
          setIsPlaying(false);
        }}
      />

      <div className="max-w-2xl mb-8">
        <p className="text-xs font-medium tracking-[0.18em] text-[var(--color-ink-muted)]">
          {STORYBOOK_CONFIG.chapters[4].kicker}
        </p>
        <h2 className="font-serif text-[clamp(2.1rem,5vw,3rem)] font-semibold text-[var(--color-ink-primary)] mt-2 leading-tight">
          {STORYBOOK_CONFIG.chapters[4].title}
        </h2>
        <p className="text-[15px] sm:text-base text-[var(--color-ink-secondary)] mt-2 leading-relaxed">
          {STORYBOOK_CONFIG.soundtrack.intro}
        </p>
      </div>

      {/* Custom Lavender Music Player */}
      <div className="rounded-[24px] bg-[var(--color-page-tint)] border border-[rgba(121,78,176,0.16)] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 items-center">
        {/* Vinyl disc visual */}
        <div className="flex flex-col items-center">
          <LavenderVinylIllustration isPlaying={isPlaying} className="w-44 sm:w-52 lg:w-56" />
        </div>

        {/* Player controls & info */}
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-accent-plum)] font-medium mb-2">
            <Music size={14} aria-hidden="true" />
            <span>{track.excerptNote}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {formatSecondsMMSS(track.startTime)}–{formatSecondsMMSS(track.endTime)}
            </span>
          </div>

          <h3 className="font-serif text-3xl sm:text-[34px] font-semibold text-[var(--color-ink-primary)] leading-tight">
            {track.title}
          </h3>
          <p className="text-sm sm:text-base text-[var(--color-ink-secondary)] mt-1">
            {track.artist}
          </p>

          {/* Soft animated equalizer visualization */}
          <div
            className="flex items-end gap-1.5 h-8 my-6"
            aria-hidden="true"
            data-testid="music-visualizer"
          >
            {VISUALIZER_BARS.map((peak, idx) => (
              <span
                key={idx}
                className={`w-1.5 rounded-full transition-opacity duration-300 ${
                  isPlaying ? 'animate-eq opacity-90' : 'opacity-35'
                }`}
                style={{
                  height: `${Math.round(peak * 100)}%`,
                  background: 'linear-gradient(180deg, #D16C98 0%, #8657C2 100%)',
                  animationDelay: `${idx * 0.08}s`,
                  animationDuration: `${0.75 + (idx % 4) * 0.14}s`,
                  transform: isPlaying ? undefined : 'scaleY(0.32)',
                }}
              />
            ))}
          </div>

          {/* Excerpt-only progress bar */}
          <div className="space-y-2">
            <label htmlFor="excerpt-progress" className="sr-only">
              Excerpt playback position
            </label>
            <input
              id="excerpt-progress"
              type="range"
              min={0}
              max={1}
              step={0.005}
              value={progress.ratio}
              onChange={handleSeek}
              className="lavender-slider w-full cursor-pointer"
              aria-label="Excerpt playback position"
            />
            <div className="flex items-center justify-between text-xs text-[var(--color-ink-muted)] tabular-nums">
              <span data-testid="excerpt-elapsed">{formatSecondsMMSS(progress.elapsed)}</span>
              <span>{formatSecondsMMSS(progress.duration)}</span>
            </div>
          </div>

          {/* Controls row */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause excerpt' : hasEnded ? 'Replay excerpt' : 'Play excerpt'}
                className="min-h-[50px] px-6 rounded-full inline-flex items-center justify-center gap-2 text-sm font-medium text-white cursor-pointer transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-plum)] focus-visible:ring-offset-2"
                style={{
                  background: 'linear-gradient(135deg, #8B5EC4 0%, #6D42A6 100%)',
                  boxShadow: '0 10px 24px -10px rgba(109, 66, 166, 0.55)',
                }}
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                <span>{isPlaying ? 'Pause' : hasEnded ? 'Replay' : 'Play'}</span>
              </motion.button>

              <button
                type="button"
                onClick={handleRestartExcerpt}
                aria-label="Restart excerpt from beginning"
                className="min-h-[46px] min-w-[46px] rounded-full flex items-center justify-center border border-[rgba(121,78,176,0.2)] text-[var(--color-accent-plum)] hover:bg-[var(--color-lavender-mist)] transition-colors cursor-pointer"
              >
                <RotateCcw size={17} />
              </button>
            </div>

            {/* Volume control */}
            <div className="flex items-center gap-2.5 min-w-[150px]">
              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[var(--color-ink-secondary)] hover:bg-[var(--color-lavender-mist)] transition-colors cursor-pointer"
              >
                {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <label htmlFor="volume-control" className="sr-only">
                Volume
              </label>
              <input
                id="volume-control"
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const nextVol = parseFloat(e.target.value);
                  setVolume(nextVol);
                  if (nextVol > 0 && isMuted) setIsMuted(false);
                }}
                className="lavender-slider w-24 sm:w-28 cursor-pointer"
                aria-label="Volume"
              />
            </div>
          </div>

          {/* Fallback helper shown only if the bundled audio asset fails to load */}
          {audioError && (
            <div className="mt-6 rounded-2xl bg-[var(--color-lavender-mist)]/65 border border-[rgba(121,78,176,0.18)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                Audio file not found yet at{' '}
                <code className="font-mono text-[11px] sm:text-xs text-[var(--color-accent-plum-deep)] break-words sm:whitespace-nowrap">
                  public{track.src}
                </code>
                . Add the MP3 there for deployment, or preview it right now from your device.
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[42px] px-4 rounded-full bg-white border border-[rgba(121,78,176,0.22)] text-xs font-medium text-[var(--color-accent-plum-deep)] inline-flex items-center justify-center gap-1.5 hover:bg-[var(--color-lavender-canvas)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload size={14} />
                <span>Load MP3</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleLocalFileChange}
                className="hidden"
              />
            </div>
          )}

          {/* Future-proof playlist list when additional tracks are configured */}
          {tracks.length > 1 && (
            <div className="mt-6 pt-5 border-t border-[rgba(121,78,176,0.12)] space-y-2">
              <p className="text-xs font-medium text-[var(--color-ink-muted)]">Playlist</p>
              <div className="divide-y divide-[rgba(121,78,176,0.1)]">
                {tracks.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setOverrideSrc(null);
                      setSelectedIndex(idx);
                    }}
                    className={`w-full min-h-[44px] py-2 flex items-center justify-between text-left text-sm cursor-pointer ${
                      idx === selectedIndex
                        ? 'text-[var(--color-accent-plum-deep)] font-semibold'
                        : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink-primary)]'
                    }`}
                  >
                    <span>
                      {item.title} — {item.artist}
                    </span>
                    <span className="text-xs tabular-nums text-[var(--color-ink-muted)]">
                      {formatSecondsMMSS(item.startTime)}–{formatSecondsMMSS(item.endTime)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
