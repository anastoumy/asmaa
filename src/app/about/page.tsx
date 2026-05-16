"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const skills = [
  { name: "Pro Tools", pct: 100, color: "var(--accent)" },
  { name: "Adobe Audition", pct: 85, color: "var(--accent)" },
  { name: "Cinematic Sound Design", pct: 92, color: "var(--gold)" },
  { name: "5.1 Surround Mixing", pct: 88, color: "var(--gold)" },
  { name: "Digital Painting & Art Direction", pct: 80, color: "var(--accent)" },
  { name: "Podcast Production", pct: 95, color: "var(--accent)" },
];

const timeline = [
  {
    year: "2021–Present",
    title: "Freelance Sound Engineer & Digital Artist",
    desc: "Independent projects across podcasts, documentaries, and film post-production.",
  },
  {
    year: "2020–2021",
    title: "Radio Production & Podcasting",
    desc: "Managed full production cycles from recording to broadcast delivery.",
  },
  {
    year: "2019–2020",
    title: "Audio Post-Production",
    desc: "5.1 surround mixing for short films, noise reduction, dialogue enhancement.",
  },
  {
    year: "Yarmouk University",
    title: "B.A. in Sound Design & Production",
    desc: "Faculty of Fine Arts — specialized in cinematic audio and visual production.",
  },
];

function SkillBar({ name, pct, color, delay }: { name: string; pct: number; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="mb-5"
    >
      <div className="flex justify-between text-sm mb-2">
        <span className="font-medium" style={{ color: "var(--text)" }}>{name}</span>
        <span className="font-semibold" style={{ color }}>{pct}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "var(--surface)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 50% 60% at 20% 60%, var(--accent-dim) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
            style={{ color: "var(--accent)" }}
          >
            About Me
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold"
          >
            Crafting Worlds <br />
            <span className="gradient-text">Through Sound</span>
          </motion.h1>
        </div>
      </section>

      {/* ARTIST STATEMENT */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] max-w-sm mx-auto rounded-2xl overflow-hidden">
              <Image
                src="/assets/podcast-between-noise.jpg"
                alt="Asmaa Al-Rawashdeh — artistic work"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 400px"
              />
              {/* Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,212,180,0.12) 0%, transparent 60%)",
                }}
              />
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -bottom-4 -right-4 glass rounded-2xl px-5 py-3 border"
              style={{ borderColor: "var(--accent)", background: "var(--surface)" }}
            >
              <p className="text-xs" style={{ color: "var(--muted)" }}>Location</p>
              <p className="font-display font-bold text-sm" style={{ color: "var(--text)" }}>
                Amman, Jordan
              </p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-4"
              style={{ color: "var(--gold)" }}
            >
              Artist Statement
            </p>
            <p className="text-base sm:text-lg leading-relaxed mb-6" style={{ color: "var(--text)" }}>
              I am a digital artist and sound engineer driven by a passion for building sonic and
              visual worlds with strong emotional impact. My work blends sound, visuals, and human
              emotion to create immersive experiences that express feelings and details beyond words.
            </p>
            <p className="text-base leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
              I focus on ambience design, layered soundscapes, and cinematic audio effects — giving
              every scene depth, atmosphere, and realism. Sound is my storytelling tool, capable of
              conveying tension, silence, memory, and emotion with powerful subtlety.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: "var(--muted)" }}>
              With expertise in Pro Tools and Adobe Audition, I integrate digital art and visual
              design to produce work that combines technical precision with creative expression.
            </p>

            {/* Mission statement */}
            <div
              className="rounded-2xl p-6 border-l-2"
              style={{
                borderLeftColor: "var(--accent)",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderLeft: "3px solid var(--accent)",
              }}
            >
              <p
                className="text-xs font-semibold tracking-[0.2em] uppercase mb-2"
                style={{ color: "var(--accent)" }}
              >
                Mission Statement
              </p>
              <p className="text-base font-medium" style={{ color: "var(--text)" }}>
                I help filmmakers, podcasters, and creative studios achieve emotionally resonant
                audiovisual work — through my unique blend of cinematic sound design and digital
                artistic vision.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        className="py-20 border-y"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: "var(--accent)" }}>
              Expertise
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">Technical Skills</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
            {skills.map((s, i) => (
              <SkillBar key={s.name} name={s.name} pct={s.pct} color={s.color} delay={i * 0.1} />
            ))}
          </div>

          {/* Additional skills chips */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-3 mt-10"
          >
            {[
              "Foley Artistry",
              "ADR Sessions",
              "Audio Restoration",
              "Noise Reduction",
              "Visual Art Direction",
              "Film Identity Design",
              "EQ7-Band",
              "DeEsser",
              "Comp/Limiter",
            ].map((tag) => (
              <span
                key={tag}
                className="text-xs px-4 py-2 rounded-full border font-medium"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--muted)",
                  background: "var(--surface-2)",
                }}
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: "var(--accent)" }}>
            Journey
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Experience & Education</h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-4 top-0 bottom-0 w-px hidden sm:block"
            style={{ background: "var(--border)" }}
          />

          <div className="flex flex-col gap-8">
            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex gap-6 sm:pl-12 relative"
              >
                {/* Dot */}
                <div
                  className="absolute left-[11px] top-2 w-2.5 h-2.5 rounded-full border-2 hidden sm:block"
                  style={{ borderColor: "var(--accent)", background: "var(--bg)" }}
                />
                <div
                  className="flex-1 p-6 rounded-2xl border"
                  style={{ borderColor: "var(--border)", background: "var(--surface)" }}
                >
                  <span
                    className="text-xs font-semibold tracking-widest uppercase"
                    style={{ color: "var(--accent)" }}
                  >
                    {item.year}
                  </span>
                  <h3 className="font-display font-semibold text-base mt-1 mb-2">{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section
        className="py-16 border-t"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap gap-6 justify-center">
            {[
              { lang: "Arabic", level: "Native", dot: "var(--accent)" },
              { lang: "English", level: "Professional", dot: "var(--gold)" },
              { lang: "Spanish", level: "Academic", dot: "var(--muted)" },
            ].map((l) => (
              <motion.div
                key={l.lang}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 px-6 py-3 rounded-full border"
                style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}
              >
                <div className="w-2 h-2 rounded-full" style={{ background: l.dot }} />
                <span className="font-medium text-sm">{l.lang}</span>
                <span className="text-xs" style={{ color: "var(--muted)" }}>· {l.level}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
