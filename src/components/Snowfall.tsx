import { useEffect, useRef, useState } from 'react';
import { useDarkMode } from '../context/DarkModeContext';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  swayAmplitude: number;
  swayFrequency: number;
  swayPhase: number;
  opacity: number;
  isCrystal: boolean;
  rotation: number;
  rotationSpeed: number;
}

function createSnowflake(
  width: number,
  height: number,
  scatterY: boolean
): Snowflake {
  const radius = 1.2 + Math.random() * 2.6;
  const speedY = 20 + radius * 11 + Math.random() * 14;
  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -10 - Math.random() * 20,
    radius,
    speedY,
    driftX: -8 + Math.random() * 18,
    swayAmplitude: 8 + Math.random() * 18,
    swayFrequency: 0.5 + Math.random() * 1.1,
    swayPhase: Math.random() * Math.PI * 2,
    opacity: 0.4 + Math.random() * 0.52,
    isCrystal: radius >= 2.8 && Math.random() < 0.45,
    rotation: Math.random() * Math.PI,
    rotationSpeed: (Math.random() - 0.5) * 0.8,
  };
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const ex = Math.cos(angle) * radius * 1.65;
    const ey = Math.sin(angle) * radius * 1.65;
    ctx.moveTo(0, 0);
    ctx.lineTo(ex, ey);
  }
  ctx.stroke();
  ctx.restore();
}

export default function Snowfall(): JSX.Element | null {
  const isDarkMode = useDarkMode();
  const isDarkModeRef = useRef(isDarkMode);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    isDarkModeRef.current = isDarkMode;
  }, [isDarkMode]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(query.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    query.addEventListener?.('change', onChange);
    return () => query.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let flakes: Snowflake[] = [];

    const getTargetCount = (w: number) =>
      Math.min(90, Math.max(35, Math.round(w / 18)));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = getTargetCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: target }, () =>
          createSnowflake(width, height, true)
        );
      } else if (flakes.length < target) {
        for (let i = flakes.length; i < target; i++) {
          flakes.push(createSnowflake(width, height, true));
        }
      } else if (flakes.length > target) {
        flakes.length = target;
      }
    };

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const dark = isDarkModeRef.current;
      // Use icy blue-white in light mode so flakes are visible on white backgrounds,
      // and soft pure white in dark mode.
      const baseRgb = dark ? '255, 255, 255' : '148, 187, 233';
      const strokeRgb = dark ? '224, 242, 254' : '125, 169, 224';

      ctx.lineCap = 'round';

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];
        flake.y += flake.speedY * dt;
        flake.x += flake.driftX * dt;
        flake.rotation += flake.rotationSpeed * dt;

        const swayX =
          flake.x +
          Math.sin(elapsed * flake.swayFrequency + flake.swayPhase) *
            flake.swayAmplitude;

        if (flake.y > height + 12) {
          flakes[i] = createSnowflake(width, height, false);
          continue;
        }
        if (flake.x < -30) {
          flake.x = width + 20;
        } else if (flake.x > width + 30) {
          flake.x = -20;
        }

        const alpha = dark ? flake.opacity : flake.opacity * 0.85;

        if (flake.isCrystal) {
          ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha})`;
          ctx.lineWidth = 1.05;
          drawCrystal(ctx, swayX, flake.y, flake.radius, flake.rotation);
        } else {
          ctx.beginPath();
          ctx.arc(swayX, flake.y, flake.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${baseRgb}, ${alpha})`;
          ctx.fill();
        }
      }

      animationFrameId = window.requestAnimationFrame(drawFrame);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrameId);
      } else {
        lastTime = performance.now();
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    animationFrameId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
