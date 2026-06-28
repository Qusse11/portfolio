import { useEffect, useRef, useState } from "react";
import { motion, animate } from "framer-motion";
import { site } from "../lib/config";

type Props = { onComplete: () => void };

const ACCENT = "#d6ff3f";

type Star = {
  x: number;
  y: number;
  r: number;
  base: number; // base opacity
  amp: number; // twinkle amplitude
  speed: number; // twinkle speed
  phase: number;
  vx: number;
  vy: number;
  accent: boolean;
};

type Shooting = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
};

function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: Star[] = [];
    let shooting: Shooting[] = [];

    const buildStars = () => {
      const count = Math.round(
        Math.min(250, Math.max(150, (width * height) / 9000))
      );
      stars = Array.from({ length: count }, () => {
        const accent = Math.random() < 0.06;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.4 + 0.3,
          base: Math.random() * 0.5 + 0.25,
          amp: Math.random() * 0.4 + 0.1,
          speed: Math.random() * 2 + 0.6,
          phase: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 0.06,
          vy: (Math.random() - 0.5) * 0.06,
          accent,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    resize();
    window.addEventListener("resize", resize);

    const spawnShooting = () => {
      const fromLeft = Math.random() < 0.5;
      const startX = fromLeft ? -50 : width + 50;
      const startY = Math.random() * height * 0.5;
      const dir = fromLeft ? 1 : -1;
      const speed = Math.random() * 6 + 7;
      shooting.push({
        x: startX,
        y: startY,
        vx: dir * speed,
        vy: speed * 0.45,
        len: Math.random() * 80 + 120,
        life: 0,
        maxLife: 90,
      });
    };

    let raf = 0;
    let t = 0;
    const render = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      // stars
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        const tw = s.base + Math.sin(t * s.speed + s.phase) * s.amp;
        const opacity = Math.max(0, Math.min(1, tw));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        if (s.accent) {
          ctx.fillStyle = `rgba(214, 255, 63, ${opacity})`;
          ctx.shadowColor = ACCENT;
          ctx.shadowBlur = 6;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // occasionally spawn a shooting star
      if (Math.random() < 0.012 && shooting.length < 2) spawnShooting();

      // shooting stars
      shooting = shooting.filter((sh) => sh.life < sh.maxLife);
      for (const sh of shooting) {
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life += 1;
        const fade =
          sh.life < 15
            ? sh.life / 15
            : Math.max(0, 1 - (sh.life - 15) / (sh.maxLife - 15));
        const tailX = sh.x - (sh.vx / Math.hypot(sh.vx, sh.vy)) * sh.len;
        const tailY = sh.y - (sh.vy / Math.hypot(sh.vx, sh.vy)) * sh.len;
        const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255,255,255,${0.9 * fade})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

const STATUSES = [
  "Initializing…",
  "Loading experience…",
  "Calibrating stars…",
  "Almost there…",
];

export default function Intro({ onComplete }: Props) {
  const [count, setCount] = useState(0);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced.current) {
      setCount(100);
      const id = window.setTimeout(onComplete, 300);
      return () => window.clearTimeout(id);
    }

    const controls = animate(0, 100, {
      duration: 5.3,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        window.setTimeout(onComplete, 700);
      },
    });
    return () => controls.stop();
  }, [onComplete]);

  const status =
    STATUSES[Math.min(STATUSES.length - 1, Math.floor((count / 100) * STATUSES.length))];

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      {!reduced.current && <Starfield />}

      {/* subtle accent glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40vh] w-[40vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6 text-accent"
        >
          ✦
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.6, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl font-bold tracking-tight sm:text-7xl"
        >
          {site.name.toUpperCase()}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="mt-3 font-display text-xs uppercase tracking-[0.4em] text-paper-dim sm:text-sm"
        >
          {site.fullName}
        </motion.p>
      </div>

      {/* bottom: progress + counter + status */}
      <div className="absolute inset-x-0 bottom-10 z-10 mx-auto w-full max-w-md px-6">
        <div className="mb-3 flex items-end justify-between font-display text-sm text-paper-dim">
          <span>{status}</span>
          <span className="tabular-nums text-paper">
            {String(count).padStart(3, "0")}%
          </span>
        </div>
        <div className="h-px w-full overflow-hidden bg-white/10">
          <motion.div
            className="h-full bg-accent"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
