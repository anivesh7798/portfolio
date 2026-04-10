"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MouseEvent } from "react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/portfolio";
import { HiExternalLink } from "react-icons/hi";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [6, -6]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-6, 6]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouse = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      className="glass rounded-2xl overflow-hidden group cursor-default"
    >
      <div
        className={`flex flex-col ${
          isEven ? "md:flex-row" : "md:flex-row-reverse"
        }`}
      >
        {/* Colored accent side */}
        <div
          className="md:w-2/5 h-40 sm:h-48 md:h-auto relative overflow-hidden flex items-center justify-center min-h-[160px]"
          style={{
            background: `linear-gradient(135deg, ${project.color}20, ${project.color}05)`,
          }}
        >
          {/* Large number */}
          <span
            className="text-[6rem] sm:text-[8rem] font-black leading-none opacity-[0.07] select-none"
            style={{ color: project.color }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          {/* Floating accent bar */}
          <div
            className="absolute top-0 left-0 w-full h-1 md:w-1 md:h-full"
            style={{
              background: `linear-gradient(${
                isEven ? "to right" : "to right"
              }, ${project.color}, transparent)`,
            }}
          />
        </div>

        {/* Content */}
        <div className="md:w-3/5 p-5 sm:p-6 md:p-8 flex flex-col justify-between">
          <div>
            <p
              className="text-[10px] sm:text-xs font-semibold tracking-wider uppercase mb-1.5 sm:mb-2"
              style={{ color: project.color }}
            >
              {project.subtitle}
            </p>
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-muted text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-primary/10 text-primary font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-primary transition-colors"
              >
                Visit Site
                <HiExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects({ alternate }: { alternate?: boolean }) {
  return (
    <SectionWrapper id="projects" alternate={alternate}>
      <SectionHeading
        title="Key Projects"
        subtitle="Real-world SaaS products and applications I've built and contributed to"
      />

      <div className="space-y-5 sm:space-y-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}
