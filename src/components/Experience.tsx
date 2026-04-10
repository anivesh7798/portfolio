"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { experiences } from "@/data/portfolio";
import { HiCheckCircle, HiLocationMarker } from "react-icons/hi";

export default function Experience({ alternate }: { alternate?: boolean }) {
  return (
    <SectionWrapper id="experience" alternate={alternate}>
      <SectionHeading
        title="Professional Experience"
        subtitle="7+ years of building scalable web applications across 4 companies"
      />

      <div className="relative">
        {/* Timeline line — visible on md+ */}
        <div className="hidden md:block absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary/20" />

        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="hidden md:flex absolute left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 mt-8 items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>

              {/* Card */}
              <div className="md:ml-20 glass rounded-2xl p-5 sm:p-6 md:p-8 hover:bg-primary/5 transition-colors group">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold group-hover:text-primary transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                      <span className="text-primary/80 text-sm font-semibold">
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted">
                        <HiLocationMarker className="w-3 h-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] sm:text-xs font-mono px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full glass text-accent whitespace-nowrap w-fit">
                    {exp.period}
                  </span>
                </div>

                {/* Description */}
                <p className="text-muted text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                  {exp.description}
                </p>

                {/* Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                  {exp.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-2 text-xs sm:text-sm text-muted"
                    >
                      <HiCheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline end cap */}
        <div className="hidden md:block absolute left-8 -translate-x-1/2 bottom-0 w-3 h-3 rounded-full bg-gradient-to-r from-primary to-accent" />
      </div>
    </SectionWrapper>
  );
}
