import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { projects } from "../lib/config";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Work() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 28 });
  const sy = useSpring(y, { stiffness: 250, damping: 28 });
  const wrapRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <section id="work" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-end justify-between">
          <h2 className="font-display text-sm uppercase tracking-[0.3em] text-paper-dim">
            / Featured Work
          </h2>
          <a
            href="#contact"
            className="group flex items-center gap-2 font-display text-sm text-paper-dim transition-colors hover:text-paper"
          >
            View all
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        <div
          ref={wrapRef}
          onMouseMove={onMove}
          className="relative border-t border-white/10"
        >
          {/* Floating preview that follows the cursor */}
          <AnimatePresence>
            {active !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.3, ease }}
                style={{
                  x: sx,
                  y: sy,
                  backgroundColor: projects[active].color,
                }}
                className="pointer-events-none absolute left-0 top-0 z-20 hidden h-56 w-80 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl md:flex"
              >
                <span className="font-display text-2xl font-bold text-ink/80">
                  {projects[active].title}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href="#contact"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease, delay: i * 0.05 }}
              className="group relative grid grid-cols-[1fr_auto] items-center gap-4 border-b border-white/10 py-7 sm:py-9"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-display text-sm text-paper-dim">
                  0{i + 1}
                </span>
                <h3 className="font-display text-4xl font-semibold transition-all duration-500 group-hover:translate-x-3 sm:text-6xl">
                  {p.title}
                </h3>
              </div>
              <div className="flex items-center gap-6 text-right">
                <span className="hidden text-sm text-paper-dim sm:block">
                  {p.category}
                </span>
                <span className="font-display text-sm text-paper-dim">
                  {p.year}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
