"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { aiUseCases } from "@/data/portfolio";
import { HiCode, HiChat, HiEye, HiCog } from "react-icons/hi";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  code: HiCode,
  prompt: HiChat,
  review: HiEye,
  automation: HiCog,
};

const aiTools = [
  { name: "GitHub Copilot", category: "Code Companion" },
  { name: "Cursor AI", category: "AI IDE" },
  { name: "Claude", category: "Reasoning & Code" },
  { name: "ChatGPT", category: "Problem Solving" },
  { name: "Prompt Engineering", category: "Core Skill" },
];

export default function AI({ alternate }: { alternate?: boolean }) {
  return (
    <SectionWrapper id="ai" alternate={alternate}>
      <SectionHeading
        title="AI in My Workflow"
        subtitle="How I leverage AI-assisted development to ship faster and build better"
      />

      {/* Intro banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass rounded-2xl p-6 sm:p-8 md:p-10 mb-8 sm:mb-12 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 sm:gap-8">
          {/* AI Stats */}
          <div className="flex gap-4 sm:gap-6 shrink-0">
            {[
              { value: "3x", label: "Faster Delivery" },
              { value: "40%", label: "Less Bugs" },
              { value: "2x", label: "Code Output" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs text-muted mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <div className="h-px md:h-16 md:w-px w-full bg-border-color" />
          <p className="text-muted leading-relaxed text-sm sm:text-base">
            AI isn&apos;t replacing developers — it&apos;s amplifying us. I use AI tools as
            intelligent coding companions throughout my workflow — from scaffolding features
            and writing complex database queries to debugging production issues and generating
            comprehensive test suites.
          </p>
        </div>
      </motion.div>

      {/* Use case cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {aiUseCases.map((uc, i) => {
          const Icon = iconMap[uc.icon];
          return (
            <motion.div
              key={uc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass rounded-2xl p-5 sm:p-6 group hover:bg-primary/5 transition-all cursor-default relative overflow-hidden"
            >
              {/* Number watermark */}
              <span className="absolute top-3 right-4 text-4xl sm:text-5xl font-black text-primary/[0.04]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                  {Icon && (
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold group-hover:text-primary transition-colors">
                  {uc.title}
                </h3>
              </div>
              <p className="text-muted text-xs sm:text-sm leading-relaxed">
                {uc.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* AI Tools */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-8 sm:mt-12"
      >
        <p className="text-center text-muted text-xs sm:text-sm mb-4 sm:mb-6">
          My AI Toolkit
        </p>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {aiTools.map((tool) => (
            <motion.div
              key={tool.name}
              whileHover={{ y: -3, scale: 1.05 }}
              className="glass rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 cursor-default group hover:bg-primary/5 transition-colors"
            >
              <span className="text-xs sm:text-sm font-semibold group-hover:text-primary transition-colors">
                {tool.name}
              </span>
              <span className="block text-[9px] sm:text-[10px] text-muted mt-0.5">
                {tool.category}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
