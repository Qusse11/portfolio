import { useState } from "react";
import { motion } from "framer-motion";
import { site } from "../lib/config";
import MagneticButton from "./MagneticButton";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease }}
          className="font-display text-[18vw] font-bold leading-none tracking-tight sm:text-[12vw]"
        >
          Let's talk.
        </motion.h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-8">
            <p className="max-w-md text-xl text-paper-dim">
              Want to chat, collab on something fun, or just say hi? Drop me a
              message — I'd love to hear from you.
            </p>
            <div className="space-y-4">
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-3 font-display text-2xl"
              >
                <span className="text-accent">✦</span>
                <span className="border-b border-transparent transition-colors group-hover:border-paper">
                  {site.email}
                </span>
              </a>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-paper-dim">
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
            </div>
          </div>

          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-start justify-center gap-3 rounded-3xl border border-accent/30 bg-accent/5 p-10"
            >
              <span className="text-4xl">✦</span>
              <h3 className="font-display text-2xl font-semibold">
                Message sent!
              </h3>
              <p className="text-paper-dim">
                Thanks for reaching out — I'll be in touch soon.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-6">
              <Field label="Name" name="name" placeholder="Jane Doe" />
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="name@company.com"
              />
              <div>
                <label className="mb-2 block text-sm text-paper-dim">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Say something…"
                  className="w-full resize-none border-b border-white/15 bg-transparent pb-3 text-lg outline-none transition-colors placeholder:text-paper-dim/50 focus:border-accent"
                />
              </div>
              <MagneticButton className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-accent px-8 py-4 font-display text-sm font-semibold text-ink">
                <button type="submit" className="flex items-center gap-3">
                  Send message
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </MagneticButton>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-paper-dim">{label}</label>
      <input
        required
        type={type}
        name={name}
        placeholder={placeholder}
        className="w-full border-b border-white/15 bg-transparent pb-3 text-lg outline-none transition-colors placeholder:text-paper-dim/50 focus:border-accent"
      />
    </div>
  );
}
