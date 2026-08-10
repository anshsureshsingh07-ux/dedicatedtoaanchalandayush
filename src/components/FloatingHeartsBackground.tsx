import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  rotation: number;
  rotSpeed: number;
  char: string;
  color: string;
  scale: number;
  maxLife?: number;
  life?: number;
}

export const FloatingHeartsBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const colors = ['#f472b6', '#f43f5e', '#fb7185', '#c084fc', '#e879f9', '#fbcfe8', '#fce7f3'];
    const heartChars = ['💗', '💖', '✨', '🌸', '💕', '⭐'];

    // Generate initial floating particles
    const particles: Particle[] = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 14 + 10,
      speedY: Math.random() * 0.6 + 0.2,
      speedX: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.4 + 0.15,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      char: heartChars[Math.floor(Math.random() * heartChars.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      scale: 1,
    }));

    const clickParticles: Particle[] = [];

    const spawnClickBurst = (e: MouseEvent | TouchEvent) => {
      let clientX = 0;
      let clientY = 0;

      if ('touches' in e) {
        if (e.touches.length === 0) return;
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      // Avoid spawning on buttons if they trigger default action, or spawn soft heart burst anyway
      const burstCount = 8;
      for (let i = 0; i < burstCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        clickParticles.push({
          x: clientX,
          y: clientY,
          size: Math.random() * 16 + 12,
          speedX: Math.cos(angle) * speed,
          speedY: Math.sin(angle) * speed - 1.5,
          opacity: 1,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.1,
          char: heartChars[Math.floor(Math.random() * heartChars.length)],
          color: colors[Math.floor(Math.random() * colors.length)],
          scale: 1,
          life: 0,
          maxLife: Math.random() * 40 + 30,
        });
      }
    };

    window.addEventListener('click', spawnClickBurst);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw ambient background particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speedY;
        p.x += Math.sin(p.y * 0.01) * p.speedX;
        p.rotation += p.rotSpeed;

        if (p.y < -30) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.font = `${p.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.char, 0, 0);
        ctx.restore();
      }

      // Draw click burst particles
      for (let i = clickParticles.length - 1; i >= 0; i--) {
        const cp = clickParticles[i];
        if (!cp.life) cp.life = 0;
        cp.life++;
        cp.x += cp.speedX;
        cp.y += cp.speedY;
        cp.speedY += 0.08; // gravity drop
        cp.rotation += cp.rotSpeed;
        cp.opacity = 1 - cp.life / (cp.maxLife || 50);

        ctx.save();
        ctx.translate(cp.x, cp.y);
        ctx.rotate(cp.rotation);
        ctx.globalAlpha = Math.max(0, cp.opacity);
        ctx.font = `${cp.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cp.char, 0, 0);
        ctx.restore();

        if (cp.life >= (cp.maxLife || 50)) {
          clickParticles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('click', spawnClickBurst);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 opacity-70"
      aria-hidden="true"
    />
  );
};
