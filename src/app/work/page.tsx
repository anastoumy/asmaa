"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Between the Noise & Reality",
    subtitle: "بين الضجيج والواقع",
    role: "Concept Creator · Producer · Sound Engineer",
    category: "Podcast",
    img: "/assets/podcast-between-noise.jpg",
    tags: ["Pro Tools", "EQ7-Band", "DeEsser", "Sound Design", "Podcast"],
    description:
      "A self-produced podcast project handling the entire production pipeline — from studio setup and recording to audio post-production. Applied professional signal processing (EQ7, DeEsser, Comp/Limiter) to enhance vocal clarity. Layered ambient soundscapes and soundtracks to create an immersive listening experience.",
    year: "2025",
  },
  {
    id: 2,
    title: "Hikaye Podcast — A Warrior's Story",
    subtitle: "قصة محارب",
    role: "Concept Creator · Producer · Sound Designer · Audio Engineer",
    category: "Podcast",
    img: "/assets/hikaye-warrior.jpg",
    tags: ["Cinematic SFX", "Military Sound Design", "ADR", "Pro Tools", "Mix Master"],
    description:
      "Comprehensive podcast production from concept to final master. Crafted an immersive cinematic soundscape to match the intense narrative of a Special Forces guest — layering military SFX, atmospheric background elements, and a synchronized dramatic score to transform a standard interview into an engaging, high-impact auditory experience.",
    year: "2025",
  },
  {
    id: 3,
    title: "A Place Like This",
    subtitle: "Documentary Audio Engineering",
    role: "Audio Engineer · VO Recording",
    category: "Documentary",
    img: "/assets/session-documentary.jpg",
    tags: ["Adobe Audition", "VO Recording", "Foley", "SFX", "Final Mix"],
    description:
      "Enhanced the storytelling of this documentary through professional sound post-production. Recorded the Arabic voiceover in Pro Tools, designed an immersive soundscape with custom-recorded Foley (wind, rustling leaves), and performed the final mix in Adobe Audition — balancing narrative voice, ambience, and music seamlessly.",
    year: "2024",
  },
  {
    id: 4,
    title: "The Loop — Cinematic Sound Redesign",
    subtitle: "Full Audio Reconstruction",
    role: "Sound Designer · Foley Artist · Mix Engineer",
    category: "Film",
    img: "/assets/session-loop.jpg",
    tags: ["Pro Tools", "Foley Artistry", "Music Sync", "Adobe Audition", "5.1 Mix"],
    description:
      "A comprehensive sound reconstruction — replacing the original audio entirely. Recorded and layered organic Foley sounds (stirring, pouring, footsteps) to match visual cues, selected and edited a synchronized soundtrack to match the film's pacing, and balanced all layers in Adobe Audition for professional cinematic quality.",
    year: "2024",
  },
];

const categories = ["All", "Podcast", "Documentary", "Film"];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="relative cursor-pointer"
      style={{ perspective: "1000px" }}
      onClick={() => setFlipped((v) => !v)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
      onKeyDown={(e) => e.key === "Enter" && setFlipped((v) => !v)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ transformStyle: "preserve-3d", position: "relative", minHeight: 420 }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden border"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
            backfaceVisibility: "hidden",
          }}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={project.img}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to top, rgba(5,5,10,0.95) 0%, transparent 55%)",
              }}
            />
            {/* Category badge */}
            <div className="absolute top-4 left-4">
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{ background: "var(--accent)", color: "#000" }}
              >
                {project.category}
              </span>
            </div>
            {/* Year */}
            <div className="absolute top-4 right-4">
              <span className="text-xs font-medium" style={{ color: "var(--muted)" }}>
                {project.year}
              </span>
            </div>
          </div>
          <div className="p-6">
            <p className="text-xs mb-1" style={{ color: "var(--muted)" }}>{project.role}</p>
            <h3 className="font-display font-bold text-lg mb-1">{project.title}</h3>
            <p className="text-sm mb-4" style={{ color: "var(--gold)" }}>{project.subtitle}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full border"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--accent)",
                    background: "var(--accent-dim)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-xs mt-4" style={{ color: "var(--muted)" }}>
              Click to read more →
            </p>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 rounded-2xl border p-6 flex flex-col justify-center"
          style={{
            borderColor: "var(--accent)",
            background: "var(--surface-2)",
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full mb-4 self-start"
            style={{ background: "var(--accent)", color: "#000" }}
          >
            {project.category} · {project.year}
          </span>
          <h3 className="font-display font-bold text-xl mb-1">{project.title}</h3>
          <p className="text-sm mb-4" style={{ color: "var(--gold)" }}>{project.role}</p>
          <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full border"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--accent)",
                  background: "var(--accent-dim)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="text-xs mt-4" style={{ color: "var(--muted)" }}>Click to go back ↩</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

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
              "radial-gradient(ellipse 50% 60% at 80% 40%, var(--gold-dim) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-semibold tracking-[0.2em] uppercase mb-3"
            style={{ color: "var(--accent)" }}
          >
            Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-4"
          >
            My Work &{" "}
            <span className="gradient-text">Projects</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base max-w-xl"
            style={{ color: "var(--muted)" }}
          >
            Click any card to flip it and read the full project description.
          </motion.p>
        </div>
      </section>

      {/* FILTER TABS */}
      <div
        className="sticky top-16 z-30 border-b py-4"
        style={{ borderColor: "var(--border)", background: "rgba(5,5,10,0.9)", backdropFilter: "blur(20px)" }}
      >
        <div className="max-w-6xl mx-auto px-6 flex gap-3 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="text-sm font-medium px-5 py-2 rounded-full border transition-all duration-200 whitespace-nowrap"
              style={{
                borderColor: activeCategory === cat ? "var(--accent)" : "var(--border)",
                color: activeCategory === cat ? "#000" : "var(--muted)",
                background: activeCategory === cat ? "var(--accent)" : "transparent",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* PROJECT GRID */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>
      </section>

      {/* STUDIO GALLERY */}
      <section
        className="py-20 border-t"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: "var(--gold)" }}>
              Behind the Scenes
            </p>
            <h2 className="font-display text-3xl font-bold">Studio Sessions</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { src: "/assets/session-documentary.jpg", alt: "Adobe Audition — Documentary Session" },
              { src: "/assets/session-loop.jpg", alt: "Pro Tools — The Loop Redesign Session" },
            ].map((img, i) => (
              <motion.div
                key={img.alt}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative aspect-video rounded-2xl overflow-hidden border group"
                style={{ borderColor: "var(--border)" }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-4"
                  style={{ background: "linear-gradient(to top, rgba(5,5,10,0.9), transparent)" }}
                >
                  <p className="text-xs font-medium" style={{ color: "var(--muted)" }}>{img.alt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
