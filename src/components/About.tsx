import { motion } from "framer-motion";
import { about } from "../lib/config";

const ease = [0.16, 1, 0.3, 1] as const;

export default function About() {
  return (
    <section id="about" className="relative px-5 py-28 sm:px-8 sm:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.6fr_1fr]">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease }}
          className="font-display text-5xl font-bold sm:text-6xl"
        >
          {about.greeting}
        </motion.h2>

        <div className="space-y-6">
          {about.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease, delay: i * 0.1 }}
              className="text-pretty text-xl leading-relaxed text-paper/90 sm:text-2xl"
            >
              {p}
            </motion.p>
          ))}

          <motion.a
            href="#contact"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="group mt-4 inline-flex items-center gap-2 font-display text-base text-accent"
          >
            <span className="border-b border-accent/40 pb-1 transition-colors group-hover:border-accent">
              Get in touch
            </span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
