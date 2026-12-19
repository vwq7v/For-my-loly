import { memo } from 'react';

const PARTICLES = [
  { top: '8%', left: '10%', size: 12, delay: '0s', duration: '8s', kind: 'star' },
  { top: '14%', left: '84%', size: 10, delay: '1.2s', duration: '9.5s', kind: 'star' },
  { top: '26%', left: '22%', size: 9, delay: '2.1s', duration: '10s', kind: 'heart' },
  { top: '34%', left: '91%', size: 11, delay: '0.8s', duration: '11s', kind: 'dot' },
  { top: '48%', left: '6%', size: 10, delay: '3s', duration: '9s', kind: 'star' },
  { top: '58%', left: '87%', size: 10, delay: '1.7s', duration: '10.5s', kind: 'heart' },
  { top: '72%', left: '14%', size: 8, delay: '2.4s', duration: '8.5s', kind: 'dot' },
  { top: '82%', left: '78%', size: 12, delay: '0.4s', duration: '9.2s', kind: 'star' },
  { top: '90%', left: '34%', size: 9, delay: '1.9s', duration: '11.5s', kind: 'heart' },
  { top: '20%', left: '54%', size: 8, delay: '2.8s', duration: '9.8s', kind: 'dot' },
  { top: '65%', left: '46%', size: 10, delay: '0.5s', duration: '10.2s', kind: 'star' },
  { top: '42%', left: '72%', size: 7, delay: '3.2s', duration: '8.8s', kind: 'dot' },
] as const;

export const AmbientBackdrop = memo(function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Soft pastel atmospheric orbs */}
      <div
        className="absolute -top-24 -left-24 h-80 w-80 rounded-full blur-3xl opacity-55"
        style={{ background: 'radial-gradient(circle, #D8C2F8 0%, transparent 72%)' }}
      />
      <div
        className="absolute top-16 -right-24 h-96 w-96 rounded-full blur-3xl opacity-45"
        style={{ background: 'radial-gradient(circle, #F5CFE4 0%, transparent 72%)' }}
      />
      <div
        className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full blur-3xl opacity-45"
        style={{ background: 'radial-gradient(circle, #D6C4F7 0%, transparent 72%)' }}
      />

      {/* Lightweight compositor-only floating sparkles and tiny hearts */}
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="absolute animate-float-drift"
          style={{
            top: p.top,
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          {p.kind === 'star' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L14.2 9.2L21.5 11.5L14.2 13.8L12 21L9.8 13.8L2.5 11.5L9.8 9.2L12 2Z"
                fill="rgba(149, 112, 204, 0.45)"
              />
            </svg>
          )}
          {p.kind === 'heart' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
              <path
                d="M12 20.5C12 20.5 4 15 4 8.9C4 6.1 6.2 4 8.8 4C10.4 4 11.6 4.8 12 5.9C12.4 4.8 13.6 4 15.2 4C17.8 4 20 6.1 20 8.9C20 15 12 20.5 12 20.5Z"
                fill="rgba(216, 128, 169, 0.42)"
              />
            </svg>
          )}
          {p.kind === 'dot' && (
            <span
              className="block rounded-full"
              style={{
                width: p.size * 0.65,
                height: p.size * 0.65,
                backgroundColor: 'rgba(174, 140, 224, 0.42)',
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
});
