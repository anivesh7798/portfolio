"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "@/data/portfolio";

export default function Skills({ alternate }: { alternate?: boolean }) {
  return (
    <SectionWrapper id="skills" alternate={alternate}>
      <SectionHeading
        title="Skills & Technologies"
        subtitle="The tools and technologies I use to architect and deliver scalable solutions"
      />

      <div className="space-y-8 sm:space-y-10">
        {skillCategories.map((cat, catIndex) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
          >
            {/* Category label */}
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <span className="text-xs sm:text-sm font-semibold text-primary tracking-wider uppercase">
                {cat.title}
              </span>
              <div className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent" />
            </div>

            {/* Skills grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-3">
              {cat.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: catIndex * 0.1 + i * 0.04 }}
                  whileHover={{ y: -6, scale: 1.08 }}
                  className="glass rounded-xl p-3 sm:p-4 flex flex-col items-center gap-2 sm:gap-2.5 cursor-default group relative overflow-hidden"
                >
                  {/* Glow effect on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at center, ${skill.color}12, transparent 70%)`,
                    }}
                  />
                  <div className="relative z-10">
                    <skill.icon
                      className="w-6 h-6 sm:w-7 sm:h-7 transition-all duration-300 group-hover:scale-110"
                      style={{ color: skill.color }}
                    />
                  </div>
                  <span className="relative z-10 text-[10px] sm:text-xs font-medium text-center leading-tight">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
