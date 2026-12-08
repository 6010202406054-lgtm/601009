import React, { useEffect, useRef } from 'react';

interface Lantern {
  x: number;
  y: number;
  size: number;
  speedY: number;
  swaySpeed: number;
  swayAmp: number;
  swayOffset: number;
  hue: number; // warm amber 25-45, dusk magenta 320-340
  alpha: number;
  flameFlicker: number;
}

interface Wave {
  yOffset: number;
  length: number;
  amplitude: number;
  speed: number;
}

export const LanternCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 480);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Initial lanterns pool
    const lanterns: Lantern[] = [];
    const count = Math.min(24, Math.floor(width / 35));

    for (let i = 0; i < count; i++) {
      lanterns.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.9,
        size: 10 + Math.random() * 12,
        speedY: 0.15 + Math.random() * 0.35,
        swaySpeed: 0.008 + Math.random() * 0.015,
        swayAmp: 12 + Math.random() * 18,
        swayOffset: Math.random() * Math.PI * 2,
        hue: Math.random() > 0.3 ? 35 + Math.random() * 15 : 15 + Math.random() * 10,
        alpha: 0.35 + Math.random() * 0.45,
        flameFlicker: Math.random() * 10,
      });
    }

    const waves: Wave[] = [
      { yOffset: 0.88, length: 0.008, amplitude: 8, speed: 0.02 },
      { yOffset: 0.92, length: 0.012, amplitude: 6, speed: -0.015 },
      { yOffset: 0.96, length: 0.006, amplitude: 10, speed: 0.01 },
    ];

    let time = 0;

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle twilight horizon glow
      const horizonY = height * 0.82;
      const glowGrad = ctx.createRadialGradient(
        width * 0.5,
        horizonY,
        10,
        width * 0.5,
        horizonY,
        width * 0.6
      );
      glowGrad.addColorStop(0, 'rgba(251, 146, 60, 0.14)');
      glowGrad.addColorStop(0.5, 'rgba(192, 132, 252, 0.08)');
      glowGrad.addColorStop(1, 'rgba(12, 16, 34, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw lantern reflections on water
      for (const l of lanterns) {
        if (l.y > height * 0.5) {
          const reflY = horizonY + (horizonY - l.y) * 0.35 + 20;
          if (reflY < height && reflY > horizonY) {
            ctx.save();
            ctx.globalAlpha = l.alpha * 0.18;
            ctx.fillStyle = `hsl(${l.hue}, 95%, 65%)`;
            ctx.beginPath();
            ctx.ellipse(
              l.x + Math.sin(time * l.swaySpeed + l.swayOffset) * (l.swayAmp * 0.5),
              reflY,
              l.size * 0.8,
              l.size * 2,
              0,
              0,
              Math.PI * 2
            );
            ctx.fill();
            ctx.restore();
          }
        }
      }

      // Draw floating lanterns
      for (const l of lanterns) {
        l.y -= l.speedY;
        // reset if it drifts too high
        if (l.y < -30) {
          l.y = height + 10;
          l.x = Math.random() * width;
        }

        const swayX = l.x + Math.sin(time * l.swaySpeed + l.swayOffset) * l.swayAmp;
        const currentY = l.y;

        ctx.save();
        ctx.globalAlpha = l.alpha;

        // Outer warm glow
        const glowRadius = l.size * 2.8;
        const radGrad = ctx.createRadialGradient(
          swayX,
          currentY,
          l.size * 0.2,
          swayX,
          currentY,
          glowRadius
        );
        radGrad.addColorStop(0, `hsla(${l.hue}, 95%, 70%, 0.85)`);
        radGrad.addColorStop(0.4, `hsla(${l.hue - 5}, 90%, 55%, 0.3)`);
        radGrad.addColorStop(1, `hsla(${l.hue - 15}, 80%, 40%, 0)`);
        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(swayX, currentY, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Lantern Paper Body (gentle rounded rectangle)
        ctx.fillStyle = `hsl(${l.hue}, 90%, 75%)`;
        ctx.beginPath();
        const rx = swayX - l.size * 0.5;
        const ry = currentY - l.size * 0.65;
        const rw = l.size;
        const rh = l.size * 1.3;
        ctx.roundRect(rx, ry, rw, rh, 3);
        ctx.fill();

        // Subtle dark wood frame lines top & bottom
        ctx.strokeStyle = 'rgba(60, 30, 20, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + rw, ry);
        ctx.moveTo(rx, ry + rh);
        ctx.lineTo(rx + rw, ry + rh);
        ctx.stroke();

        // Inner glowing flame
        const flicker = Math.sin(time * 0.15 + l.flameFlicker) * 1.2;
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.arc(swayX, currentY, Math.max(2, l.size * 0.22 + flicker), 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // Draw gentle ocean waves at the bottom
      ctx.save();
      for (let i = 0; i < waves.length; i++) {
        const w = waves[i];
        const baseY = height * w.yOffset;
        ctx.fillStyle =
          i === 0
            ? 'rgba(15, 23, 42, 0.3)'
            : i === 1
            ? 'rgba(12, 19, 39, 0.5)'
            : 'rgba(9, 14, 29, 0.8)';

        ctx.beginPath();
        ctx.moveTo(0, height);
        ctx.lineTo(0, baseY);

        for (let x = 0; x <= width; x += 15) {
          const y =
            baseY +
            Math.sin(x * w.length + time * w.speed) * w.amplitude +
            Math.cos(x * 0.004 + time * 0.01) * 3;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Tap/Click to spawn new floating lantern
    const handleCanvasClick = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const clickX = clientX - rect.left;
      const clickY = clientY - rect.top;

      lanterns.push({
        x: clickX,
        y: clickY,
        size: 14 + Math.random() * 8,
        speedY: 0.45 + Math.random() * 0.3,
        swaySpeed: 0.015,
        swayAmp: 16,
        swayOffset: Math.random() * Math.PI,
        hue: 38,
        alpha: 0.85,
        flameFlicker: Math.random() * 10,
      });

      // Keep max lanterns reasonable
      if (lanterns.length > 40) {
        lanterns.shift();
      }
    };

    canvas.addEventListener('click', handleCanvasClick);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('click', handleCanvasClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto cursor-pointer"
      title="クリック/タップで新しいランタンを海に浮かべられます"
    />
  );
};
