import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "../lib/config";
import Marquee from "./Marquee";

const ease = [0.16, 1, 0.3, 1] as const;

function Word({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const title = site.role.split(" ");

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-5 pb-10 pt-32 sm:px-8"
    >
      {/* glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />

      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-7xl">
        <h1 className="mt-[12vh] font-display text-[16vw] font-bold leading-[0.85] tracking-tight sm:text-[14vw] lg:text-[12vw]">
          <span className="block">
            {title.map((w, i) => (
              <span key={i} className="mr-[0.2em]">
                <Word delay={0.4 + i * 0.12}>{w}</Word>
              </span>
            ))}
          </span>
          <span className="mt-4 flex items-end gap-4 text-2xl font-medium tracking-normal text-paper-dim sm:text-3xl lg:text-4xl">
            <Word delay={0.4 + title.length * 0.12}>{site.subtitle}</Word>
          </span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 1, ease }}
        className="mx-auto flex w-full max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
      >
        <p className="max-w-md text-balance text-base leading-relaxed text-paper-dim">
          Based in Sweden, I build websites and explore the edges of tech, video
          games, and 3D animation — turning ideas into things people love to use.
        </p>
      </motion.div>

      <div className="mt-12 border-y border-white/10 py-4 font-display text-2xl text-paper-dim sm:text-3xl">
        <Marquee
          items={[
            "FAMILY",
            "AMBITION",
            "CREATIVE",
            "RESILIENT",
            "ADAPTABLE",
          ]}
        />
      </div>
    </section>
  );
}
