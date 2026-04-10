"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { HiArrowDown, HiDownload } from "react-icons/hi";
import ParticleField from "./ParticleField";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle / gradient background */}
      <ParticleField />

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(167,139,250,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.12),transparent_50%)]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Greeting badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs sm:text-sm text-muted mb-6 sm:mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          7+ Years in Software Development
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight"
        >
          <span className="block sm:inline">Anivesh</span>{" "}
          <span className="block sm:inline">Kumar</span>{" "}
          <span className="block sm:inline bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-[gradient_3s_linear_infinite] bg-clip-text text-transparent">
            Yadav
          </span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-4 sm:mt-6 text-lg sm:text-xl md:text-2xl text-muted font-mono"
        >
          <TypeAnimation
            sequence={[
              "Senior Software Developer",
              2000,
              "Full-Stack Engineer",
              2000,
              "SaaS Specialist",
              2000,
              "Laravel & Vue.js Expert",
              2000,
              "AI-Assisted Development",
              2000,
            ]}
            wrapper="span"
            speed={40}
            repeat={Infinity}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-6 sm:mt-8 text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
        >
          Architecting high-performance, scalable web applications and RESTful/GraphQL APIs.
          Deep expertise in Laravel, PHP, Vue.js & React.js within SaaS and microservices environments.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center items-center"
        >
          <a
            href="#projects"
            className="group relative w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-sm overflow-hidden transition-transform hover:scale-105 active:scale-95 text-center"
          >
            <span className="relative z-10">View My Work</span>
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl glass font-semibold text-sm hover:bg-primary/10 transition-all hover:scale-105 active:scale-95 text-center"
          >
            Get In Touch
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-xl glass font-semibold text-sm hover:bg-accent/10 transition-all hover:scale-105 active:scale-95 text-accent"
          >
            <HiDownload className="w-4 h-4" />
            Resume
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="p-2 rounded-full glass"
        >
          <HiArrowDown className="w-5 h-5 text-muted" />
        </motion.div>
      </motion.a>
    </section>
  );
}
