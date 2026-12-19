export interface ElapsedTime {
  totalSeconds: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedHours: string;
  formattedMinutes: string;
  formattedSeconds: string;
}

export function padTwo(value: number): string {
  return Math.max(0, Math.floor(value)).toString().padStart(2, '0');
}

/**
 * Calculates elapsed time from a start timestamp up to now.
 * Clamps to zero if the current clock happens to precede the start date.
 */
export function calculateElapsedTime(startIso: string, nowMs: number = Date.now()): ElapsedTime {
  const startMs = new Date(startIso).getTime();
  if (Number.isNaN(startMs)) {
    return {
      totalSeconds: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      formattedHours: '00',
      formattedMinutes: '00',
      formattedSeconds: '00',
    };
  }

  const diffSec = Math.max(0, Math.floor((nowMs - startMs) / 1000));
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const minutes = Math.floor((diffSec % 3600) / 60);
  const seconds = diffSec % 60;

  return {
    totalSeconds: diffSec,
    days,
    hours,
    minutes,
    seconds,
    formattedHours: padTwo(hours),
    formattedMinutes: padTwo(minutes),
    formattedSeconds: padTwo(seconds),
  };
}

export function formatSecondsMMSS(seconds: number): string {
  const clamped = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${padTwo(mins)}:${padTwo(secs)}`;
}

export interface ExcerptBounds {
  safeStart: number;
  safeEnd: number;
  duration: number;
}

/**
 * Normalizes audio excerpt bounds against optional real media duration.
 */
export function normalizeExcerptBounds(
  startTime: number,
  endTime: number,
  mediaDuration?: number
): ExcerptBounds {
  const safeStart = Math.max(0, Number.isFinite(startTime) ? startTime : 0);
  let safeEnd = Number.isFinite(endTime) ? endTime : safeStart;
  if (typeof mediaDuration === 'number' && Number.isFinite(mediaDuration) && mediaDuration > 0) {
    safeEnd = Math.min(safeEnd, mediaDuration);
  }
  if (safeEnd < safeStart) {
    safeEnd = safeStart;
  }
  return {
    safeStart,
    safeEnd,
    duration: Math.max(0, safeEnd - safeStart),
  };
}

export function computeExcerptProgress(
  currentTime: number,
  startTime: number,
  endTime: number,
  mediaDuration?: number
): {
  elapsed: number;
  duration: number;
  ratio: number;
} {
  const { safeStart, safeEnd, duration } = normalizeExcerptBounds(startTime, endTime, mediaDuration);
  if (duration <= 0) {
    return { elapsed: 0, duration: 0, ratio: 0 };
  }
  const clampedTime = Math.min(Math.max(currentTime, safeStart), safeEnd);
  const elapsed = clampedTime - safeStart;
  const ratio = Math.min(1, Math.max(0, elapsed / duration));
  return { elapsed, duration, ratio };
}

/**
 * Computes smooth volume envelope for fade-in and fade-out inside an excerpt.
 */
export function computeFadeVolume(
  currentTime: number,
  startTime: number,
  endTime: number,
  fadeInSec: number,
  fadeOutSec: number,
  baseVolume: number
): number {
  const safeBase = Math.min(1, Math.max(0, Number.isFinite(baseVolume) ? baseVolume : 1));
  const { safeStart, safeEnd, duration } = normalizeExcerptBounds(startTime, endTime);
  if (duration <= 0) return safeBase;

  const elapsed = currentTime - safeStart;
  const remaining = safeEnd - currentTime;

  if (elapsed <= 0 || remaining <= 0) {
    return 0;
  }

  let gain = 1;
  if (fadeInSec > 0 && elapsed < fadeInSec) {
    gain = Math.min(gain, elapsed / fadeInSec);
  }
  if (fadeOutSec > 0 && remaining < fadeOutSec) {
    gain = Math.min(gain, remaining / fadeOutSec);
  }

  // Smooth cosine easing feels warmer and more musical than linear ramps.
  const clampedGain = Math.min(1, Math.max(0, gain));
  const eased = Math.sin(clampedGain * (Math.PI / 2));
  return Number((eased * safeBase).toFixed(4));
}

export function shouldStopExcerpt(currentTime: number, endTime: number): boolean {
  return currentTime >= Math.max(0, endTime) - 0.04;
}

export function clampChapterIndex(index: number, totalChapters: number): number {
  if (totalChapters <= 0) return 0;
  return Math.min(totalChapters - 1, Math.max(0, Math.floor(index)));
}

export function isCollectionComplete(collectedIds: string[], requiredIds: string[]): boolean {
  if (requiredIds.length === 0) return true;
  const set = new Set(collectedIds);
  return requiredIds.every((id) => set.has(id));
}

export function getNextSurprise(
  currentCount: number,
  messages: string[]
): { message: string; nextCount: number } {
  if (messages.length === 0) {
    return { message: '', nextCount: 0 };
  }
  const index = Math.abs(currentCount) % messages.length;
  return {
    message: messages[index],
    nextCount: currentCount + 1,
  };
}
