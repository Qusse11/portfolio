import { motion } from "framer-motion";
import { services } from "../lib/config";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Services() {
  return (
    <section id="services" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-end justify-between">
          <h2 className="font-display text-sm uppercase tracking-[0.3em] text-paper-dim">
            / What I'm Into
          </h2>
          <span className="font-display text-sm text-paper-dim">
            ({String(services.length).padStart(2, "0")})
          </span>
        </div>

        <div className="border-t border-white/10">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease, delay: i * 0.06 }}
              className="group relative grid grid-cols-1 gap-4 border-b border-white/10 py-8 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-8"
            >
              <span className="font-display text-sm text-paper-dim">
                0{i + 1}
              </span>
              <h3 className="font-display text-3xl font-semibold transition-transform duration-500 group-hover:translate-x-3 sm:text-5xl">
                {s.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-paper-dim transition-colors group-hover:border-accent/50 group-hover:text-paper"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-0 -z-10 origin-bottom scale-y-0 bg-white/[0.02] transition-transform duration-500 group-hover:scale-y-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
