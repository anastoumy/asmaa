"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const HeroScene = dynamic(() => import("@/components/HeroScene"), { ssr: false });

function Waveform() {
  const heights = [30, 55, 75, 55, 90, 60, 45, 80, 50, 70, 40, 85, 55, 30, 65];
  return (
    <div className="flex items-end gap-0.5 h-10" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className="wave-bar block rounded-full"
          style={{
            width: 3,
            height: `${h}%`,
            background: "var(--accent)",
            animationDelay: `${i * 0.08}s`,
            opacity: 0.7,
          }}
        />
      ))}
    </div>
  );
}

function StatChip({ value, label }: { value: string; label: string }) {
  return (
    <div
      className="flex flex-col items-center px-5 py-3 rounded-xl border"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <span className="font-display text-2xl font-bold" style={{ color: "var(--accent)" }}>
        {value}
      </span>
      <span className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
        {label}
      </span>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <HeroScene />
        </div>
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 70% 50%, transparent 0%, var(--bg) 70%)",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full py-20">
          <div className="max-w-xl">
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex items-center gap-3 mb-6"
            >
              <Waveform />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: "var(--accent)" }}>
                Sound Engineer & Digital Artist
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            >
              Asmaa<br />
              <span className="gradient-text">Al-Rawashdeh</span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-base sm:text-lg leading-relaxed mb-8 max-w-md"
              style={{ color: "var(--muted)" }}
            >
              I craft cinematic soundscapes and immersive audio-visual experiences — blending sound,
              emotion, and technology to tell stories that go beyond words.
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm tracking-wide transition-all duration-200 hover:scale-105 hover:brightness-110"
                style={{ background: "var(--accent)", color: "#000" }}
              >
                View My Work
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm tracking-wide border transition-all duration-200 hover:scale-105"
                style={{ borderColor: "var(--border)", color: "var(--text)", background: "var(--surface)" }}
              >
                Get In Touch
              </Link>
            </motion.div>

            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-4 mt-12"
            >
              <StatChip value="4+" label="Projects" />
              <StatChip value="100%" label="Pro Tools" />
              <StatChip value="5.1" label="Surround Mix" />
              <StatChip value="Jordan" label="Amman" />
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest uppercase" style={{ color: "var(--muted)" }}>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-10"
            style={{ background: "linear-gradient(to bottom, var(--accent), transparent)" }}
          />
        </motion.div>
      </section>

      {/* FEATURED WORK PREVIEW */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--accent)" }}>
              Selected Projects
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">Featured Work</h2>
          </div>
          <Link href="/work" className="text-sm font-medium" style={{ color: "var(--accent)" }}>
            See All Projects →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: "Between the Noise & Reality",
              role: "Podcast · Producer & Sound Engineer",
              img: "/assets/podcast-between-noise.jpg",
              tags: ["Pro Tools", "Sound Design", "Podcast"],
              delay: 0,
            },
            {
              title: "Hikaye Podcast — A Warrior's Story",
              role: "Podcast · Concept Creator & Sound Designer",
              img: "/assets/hikaye-warrior.jpg",
              tags: ["Cinematic SFX", "ADR", "Mix"],
              delay: 0.15,
            },
          ].map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: project.delay }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border cursor-pointer"
              style={{ borderColor: "var(--border)", background: "var(--surface)" }}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(5,5,10,0.9) 0%, transparent 60%)" }}
                />
              </div>
              <div className="p-6">
                <p className="text-xs mb-1" style={{ color: "var(--muted)" }}>{project.role}</p>
                <h3 className="font-display text-lg font-semibold mb-3">{project.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full border"
                      style={{ borderColor: "var(--border)", color: "var(--accent)", background: "var(--accent-dim)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SKILLS STRIP */}
      <section className="py-16 border-y" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3"
            style={{ color: "var(--muted)" }}
          >
            {[
              "Pro Tools", "Adobe Audition", "Cinematic Sound Design", "5.1 Surround Mix",
              "Podcast Production", "Foley & SFX", "ADR", "Digital Painting", "Film Identity",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full border text-xs font-medium tracking-wide"
                style={{ borderColor: "var(--border)", background: "var(--surface-2)", color: "var(--muted)" }}
              >
                {skill}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl p-12 border"
          style={{ borderColor: "var(--border)", background: "var(--surface)" }}
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none" style={{ background: "var(--accent)" }} />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "var(--gold)" }} />
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 relative z-10">
            Let&apos;s Create Something <span className="gradient-text">Extraordinary</span>
          </h2>
          <p className="text-base mb-8 max-w-md mx-auto relative z-10" style={{ color: "var(--muted)" }}>
            Available for freelance sound design, podcast production, and audio post-production projects.
          </p>
          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm tracking-wide transition-all duration-200 hover:scale-105"
            style={{ background: "var(--accent)", color: "#000" }}
          >
            Start a Project
          </Link>
        </motion.div>
      </section>
    </>
  );
}
