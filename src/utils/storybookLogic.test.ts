import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateElapsedTime,
  clampChapterIndex,
  computeExcerptProgress,
  computeFadeVolume,
  formatSecondsMMSS,
  getNextSurprise,
  isCollectionComplete,
  normalizeExcerptBounds,
  shouldStopExcerpt,
} from './storybookLogic';

test('calculateElapsedTime counts elapsed days, hours, minutes, and seconds from Dec 20, 2025', () => {
  const startIso = '2025-12-20T00:00:00';
  const startMs = new Date(startIso).getTime();
  const sampleMs = startMs + (363 * 86400 + 16 * 3600 + 39 * 60 + 29) * 1000;

  const result = calculateElapsedTime(startIso, sampleMs);
  assert.equal(result.days, 363);
  assert.equal(result.hours, 16);
  assert.equal(result.minutes, 39);
  assert.equal(result.seconds, 29);
  assert.equal(result.formattedHours, '16');
  assert.equal(result.formattedMinutes, '39');
  assert.equal(result.formattedSeconds, '29');
});

test('calculateElapsedTime continues past 365 days and clamps before start date', () => {
  const startIso = '2025-12-20T00:00:00';
  const startMs = new Date(startIso).getTime();
  const afterYear = calculateElapsedTime(startIso, startMs + 370 * 86400 * 1000);
  assert.equal(afterYear.days, 370);

  const beforeStart = calculateElapsedTime(startIso, startMs - 5000);
  assert.equal(beforeStart.totalSeconds, 0);
  assert.equal(beforeStart.days, 0);
});

test('formatSecondsMMSS formats timestamps with leading zeroes', () => {
  assert.equal(formatSecondsMMSS(0), '00:00');
  assert.equal(formatSecondsMMSS(21), '00:21');
  assert.equal(formatSecondsMMSS(49.9), '00:49');
  assert.equal(formatSecondsMMSS(70), '01:10');
});

test('normalizeExcerptBounds and computeExcerptProgress stay relative to excerpt only', () => {
  const bounds = normalizeExcerptBounds(21, 70);
  assert.equal(bounds.duration, 49);

  const startProg = computeExcerptProgress(21, 21, 70);
  assert.equal(startProg.elapsed, 0);
  assert.equal(startProg.ratio, 0);

  const midProg = computeExcerptProgress(45.5, 21, 70);
  assert.equal(midProg.elapsed, 24.5);
  assert.equal(midProg.ratio, 0.5);

  const beforeProg = computeExcerptProgress(5, 21, 70);
  assert.equal(beforeProg.elapsed, 0);
  assert.equal(beforeProg.ratio, 0);

  const afterProg = computeExcerptProgress(99, 21, 70);
  assert.equal(afterProg.elapsed, 49);
  assert.equal(afterProg.ratio, 1);

  const shortMedia = normalizeExcerptBounds(21, 70, 50);
  assert.equal(shortMedia.safeEnd, 50);
  assert.equal(shortMedia.duration, 29);
});

test('computeFadeVolume applies smooth fade-in and fade-out inside excerpt boundaries', () => {
  assert.equal(computeFadeVolume(21, 21, 70, 2, 2, 0.8), 0);
  assert.equal(computeFadeVolume(40, 21, 70, 2, 2, 0.8), 0.8);
  assert.equal(computeFadeVolume(70, 21, 70, 2, 2, 0.8), 0);

  const fadingIn = computeFadeVolume(22, 21, 70, 2, 2, 0.8);
  assert.ok(fadingIn > 0 && fadingIn < 0.8);

  const fadingOut = computeFadeVolume(69, 21, 70, 2, 2, 0.8);
  assert.ok(fadingOut > 0 && fadingOut < 0.8);
});

test('shouldStopExcerpt triggers right at end boundary', () => {
  assert.equal(shouldStopExcerpt(69.5, 70), false);
  assert.equal(shouldStopExcerpt(69.98, 70), true);
  assert.equal(shouldStopExcerpt(70.2, 70), true);
});

test('clampChapterIndex, isCollectionComplete, and getNextSurprise work cleanly', () => {
  assert.equal(clampChapterIndex(-2, 7), 0);
  assert.equal(clampChapterIndex(3, 7), 3);
  assert.equal(clampChapterIndex(99, 7), 6);

  assert.equal(isCollectionComplete(['a', 'b'], ['a', 'b', 'c']), false);
  assert.equal(isCollectionComplete(['c', 'a', 'b', 'b'], ['a', 'b', 'c']), true);

  const first = getNextSurprise(0, ['one', 'two']);
  assert.equal(first.message, 'one');
  assert.equal(first.nextCount, 1);
  const third = getNextSurprise(2, ['one', 'two']);
  assert.equal(third.message, 'one');
});
