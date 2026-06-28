import { motion } from "framer-motion";

type Props = {
  items: string[];
  reverse?: boolean;
  duration?: number;
  className?: string;
};

export default function Marquee({
  items,
  reverse = false,
  duration = 24,
  className = "",
}: Props) {
  // Repeat the list enough times that one "base" set always overflows the
  // viewport, then render it twice and shift by exactly 50% for a seamless loop.
  const base = Array.from({ length: 4 }, () => items).flat();
  const row = [...base, ...base];
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="flex w-max gap-8 whitespace-nowrap pr-8"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span>{item}</span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
