import Marquee from "./Marquee";
import { site } from "../lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="py-10 font-display text-6xl font-bold text-paper/90 sm:text-8xl">
        <Marquee
          items={[
            "LET'S BUILD SOMETHING",
            "EVERY DAY IS FILLED WITH OPPORTUNITIES",
            "AVAILABLE 2026",
          ]}
          duration={30}
        />
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pb-10 pt-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-2 font-display text-lg font-bold">
          {site.name}
          <span className="text-accent">✦</span>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper-dim">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-paper"
            >
              {s.label}
            </a>
          ))}
        </div>
        <p className="text-sm text-paper-dim">
          © {new Date().getFullYear()} {site.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
