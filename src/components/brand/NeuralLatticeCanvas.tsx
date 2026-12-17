import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface NodePoint {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  accent: boolean;
}

/**
 * Lightweight 2D generative neural-lattice & mathematical trajectory field.
 * Replaces personal photography with an editorial, monochromatic computing visual.
 */
export function NeuralLatticeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: -9999, y: -9999, active: false };
    const nodes: NodePoint[] = [];

    const initNodes = () => {
      nodes.length = 0;
      const count = width < 640 ? 22 : 38;
      for (let i = 0; i < count; i++) {
        // Golden-angle / phyllotaxis-inspired deterministic distribution with slight offset
        const t = (i + 0.5) / count;
        const angle = i * 2.39996323;
        const radiusFactor = Math.sqrt(t) * 0.44;
        const cx = width * 0.52 + Math.cos(angle) * width * radiusFactor;
        const cy = height * 0.5 + Math.sin(angle) * height * radiusFactor;
        nodes.push({
          x: cx,
          y: cy,
          baseX: cx,
          baseY: cy,
          vx: Math.cos(i * 1.7) * 0.18,
          vy: Math.sin(i * 1.3) * 0.18,
          radius: i % 5 === 0 ? 2.6 : 1.5,
          accent: i % 4 === 0,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    resize();
    window.addEventListener('resize', resize);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    let tick = 0;

    const render = () => {
      tick += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural coordinate rings
      const cx = width * 0.52;
      const cy = height * 0.5;
      const maxR = Math.min(width, height) * 0.42;

      ctx.strokeStyle = 'rgba(41, 41, 41, 0.55)';
      ctx.lineWidth = 1;
      for (const ratio of [0.38, 0.68, 0.96]) {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * ratio, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Mathematical Lissajous harmonic curve
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(178, 174, 216, 0.14)';
      ctx.lineWidth = 1;
      const steps = 140;
      for (let s = 0; s <= steps; s++) {
        const theta = (s / steps) * Math.PI * 2;
        const lx = cx + Math.sin(theta * 2 + tick * 0.6) * maxR * 0.72;
        const ly = cy + Math.sin(theta * 3 - tick * 0.4) * maxR * 0.58;
        if (s === 0) ctx.moveTo(lx, ly);
        else ctx.lineTo(lx, ly);
      }
      ctx.stroke();

      // Update & draw nodes
      if (!prefersReducedMotion) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const driftX = Math.sin(tick * 1.4 + i) * 7;
          const driftY = Math.cos(tick * 1.1 + i * 0.7) * 7;
          let targetX = n.baseX + driftX;
          let targetY = n.baseY + driftY;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 130 && dist > 1) {
              const force = ((130 - dist) / 130) * 14;
              targetX -= (dx / dist) * force;
              targetY -= (dy / dist) * force;
            }
          }

          n.x += (targetX - n.x) * 0.08;
          n.y += (targetY - n.y) * 0.08;
        }
      }

      // Draw edges between nearby nodes
      const maxEdgeDist = width < 640 ? 95 : 120;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxEdgeDist) {
            const alpha = (1 - dist / maxEdgeDist) * 0.28;
            ctx.strokeStyle =
              a.accent || b.accent
                ? `rgba(178, 174, 216, ${alpha})`
                : `rgba(228, 228, 231, ${alpha * 0.65})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw vertices
      for (const n of nodes) {
        ctx.fillStyle = n.accent ? 'rgba(178, 174, 216, 0.85)' : 'rgba(245, 245, 245, 0.55)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative h-full w-full select-none overflow-hidden rounded-sm border border-hairline bg-obsidian/70">
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-label="Interactive generative neural lattice visualization"
      />
    </div>
  );
}
