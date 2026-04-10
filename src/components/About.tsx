"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import {
  HiCode,
  HiLightningBolt,
  HiGlobe,
  HiChip,
  HiAcademicCap,
  HiLocationMarker,
} from "react-icons/hi";

const highlights = [
  {
    icon: HiCode,
    title: "SaaS Architecture",
    description:
      "Building scalable SaaS products with multi-tenant architecture, microservices design, and robust API layers.",
  },
  {
    icon: HiLightningBolt,
    title: "Performance Obsessed",
    description:
      "Optimizing MySQL queries, Redis caching strategies, and front-end load times for lightning-fast user experiences.",
  },
  {
    icon: HiGlobe,
    title: "Full-Stack Mastery",
    description:
      "End-to-end development — from pixel-perfect Vue.js/React UIs to bulletproof Laravel backends with REST & GraphQL APIs.",
  },
  {
    icon: HiChip,
    title: "AI-Augmented Workflow",
    description:
      "Leveraging GitHub Copilot, Cursor AI, and Claude to accelerate delivery, improve code quality, and automate tasks.",
  },
];

export default function About({ alternate }: { alternate?: boolean }) {
  return (
    <SectionWrapper id="about" alternate={alternate}>
      <SectionHeading
        title="About Me"
        subtitle="Senior Software Developer crafting scalable SaaS products for 7+ years"
      />

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
        {/* Left — Bio card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-4 sm:space-y-6"
        >
          {/* Profile card */}
          <div className="glass rounded-2xl p-6 sm:p-8 text-center">
            {/* Initials avatar */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 sm:mb-5">
              <span className="text-2xl sm:text-3xl font-bold text-white">AK</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold">Anivesh Kumar Yadav</h3>
            <p className="text-primary text-sm font-medium mt-1">
              Senior Software Developer
            </p>
            <div className="flex items-center justify-center gap-2 text-muted text-xs sm:text-sm mt-2">
              <HiLocationMarker className="w-4 h-4" />
              Gurugram, India
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: "7+", label: "Years Experience" },
              { value: "15+", label: "Projects Delivered" },
              { value: "4", label: "Companies" },
              { value: "5+", label: "SaaS Products" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -3 }}
                className="glass rounded-xl p-3 sm:p-4 text-center"
              >
                <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs text-muted mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Education */}
          <div className="glass rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <HiAcademicCap className="w-5 h-5 text-primary" />
              <span className="font-semibold text-sm">Education</span>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium">B.Tech (CS/IT)</p>
                <p className="text-xs text-muted">
                  Dr. A.P.J. Abdul Kalam Technical University, 2022
                </p>
              </div>
              <div>
                <p className="text-sm font-medium">Diploma in CSE</p>
                <p className="text-xs text-muted">
                  Govt. Polytechnic, Rampur, 2018
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right — description + highlight cards */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3 space-y-4 sm:space-y-6"
        >
          <div className="glass rounded-2xl p-6 sm:p-8">
            <p className="text-muted leading-relaxed text-base sm:text-lg mb-4">
              Results-driven Senior Software Developer with{" "}
              <span className="text-foreground font-medium">7+ years</span> of experience
              architecting and delivering high-performance, scalable web applications and
              RESTful/GraphQL APIs.
            </p>
            <p className="text-muted leading-relaxed text-base sm:text-lg mb-4">
              Deep expertise in{" "}
              <span className="text-primary font-medium">Laravel, PHP, Vue.js, and React.js</span>{" "}
              within SaaS and microservices environments. Proven track record leading cross-functional
              teams, driving agile delivery, and optimizing database performance on MySQL, MongoDB,
              and Redis.
            </p>
            <p className="text-muted leading-relaxed text-base sm:text-lg">
              Proficient in Docker, AWS, OAuth2, JWT, and CI/CD workflows. Adept at leveraging
              AI-assisted development tools to accelerate delivery and code quality.
            </p>
          </div>

          {/* Highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass rounded-2xl p-4 sm:p-5 group hover:bg-primary/5 transition-colors cursor-default"
              >
                <div className="p-2.5 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors w-fit mb-3">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                <p className="text-muted text-xs leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
