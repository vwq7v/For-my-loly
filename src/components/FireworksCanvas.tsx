import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  kind: 'spark' | 'heart' | 'star';
  gravity: number;
}

const PALETTE = ['#A97BE0', '#E88EB9', '#F4C977', '#C8A7F3', '#F9B8D0', '#FFFFFF'];

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath();
  const topY = y - size * 0.3;
  ctx.moveTo(x, topY + size * 0.85);
  ctx.bezierCurveTo(x - size, topY + size * 0.25, x - size * 0.8, topY - size * 0.55, x, topY - size * 0.05);
  ctx.bezierCurveTo(x + size * 0.8, topY - size * 0.55, x + size, topY + size * 0.25, x, topY + size * 0.85);
  ctx.fill();
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const outerX = x + Math.cos(angle) * size;
    const outerY = y + Math.sin(angle) * size;
    const innerAngle = angle + Math.PI / 4;
    const innerX = x + Math.cos(innerAngle) * (size * 0.32);
    const innerY = y + Math.sin(innerAngle) * (size * 0.32);
    if (i === 0) ctx.moveTo(outerX, outerY);
    else ctx.lineTo(outerX, outerY);
    ctx.lineTo(innerX, innerY);
  }
  ctx.closePath();
  ctx.fill();
}

export function FireworksCanvas({ active, burstTrigger }: { active: boolean; burstTrigger: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnBurst = (cx: number, cy: number, count = 34) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.6 + Math.random() * 4.4;
        const rand = Math.random();
        const kind: Particle['kind'] = rand < 0.28 ? 'heart' : rand < 0.52 ? 'star' : 'spark';
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          life: 0,
          maxLife: 62 + Math.random() * 44,
          size: kind === 'heart' ? 7 + Math.random() * 5 : kind === 'star' ? 6 + Math.random() * 4 : 2.5 + Math.random() * 2.5,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          kind,
          gravity: kind === 'heart' ? 0.025 : 0.055,
        });
      }
    };

    const spawnRisingHeart = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      particlesRef.current.push({
        x: Math.random() * w,
        y: h + 12,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -(1.4 + Math.random() * 1.9),
        life: 0,
        maxLife: 160 + Math.random() * 90,
        size: 8 + Math.random() * 7,
        color: PALETTE[Math.floor(Math.random() * 4)],
        kind: Math.random() < 0.65 ? 'heart' : 'star',
        gravity: -0.004,
      });
    };

    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnBurst(w * 0.25, h * 0.28, 36);
    spawnBurst(w * 0.75, h * 0.24, 36);
    spawnBurst(w * 0.5, h * 0.42, 44);

    let frameCount = 0;
    const loop = () => {
      frameCount++;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (frameCount % 68 === 0 && particlesRef.current.length < 220) {
        spawnBurst(
          window.innerWidth * (0.18 + Math.random() * 0.64),
          window.innerHeight * (0.16 + Math.random() * 0.34),
          28
        );
      }
      if (frameCount % 14 === 0 && particlesRef.current.length < 220) {
        spawnRisingHeart();
      }

      const next: Particle[] = [];
      for (const p of particlesRef.current) {
        p.life++;
        if (p.life >= p.maxLife) continue;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.988;

        const alpha = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha * 1.15));
        ctx.fillStyle = p.color;

        if (p.kind === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size);
        } else if (p.kind === 'star') {
          drawStar(ctx, p.x, p.y, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        next.push(p);
      }

      particlesRef.current = next;
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      particlesRef.current = [];
    };
  }, [active, burstTrigger]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      data-testid="celebration-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
