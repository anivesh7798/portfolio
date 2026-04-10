"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import { HiMail, HiLocationMarker, HiPhone } from "react-icons/hi";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function Contact({ alternate }: { alternate?: boolean }) {
  return (
    <SectionWrapper id="contact" alternate={alternate}>
      <SectionHeading
        title="Get In Touch"
        subtitle="Have a project in mind or want to discuss opportunities? Let's connect."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 max-w-5xl mx-auto">
        {/* Left — info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6 sm:space-y-8"
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
              Let&apos;s build something{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                amazing
              </span>{" "}
              together
            </h3>
            <p className="text-muted leading-relaxed text-sm sm:text-base">
              I&apos;m always open to discussing new projects, SaaS product ideas, or
              full-time opportunities. Whether you need a senior developer or a tech lead,
              let&apos;s talk.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <a
              href="mailto:yadavaniveshkumar313@gmail.com"
              className="flex items-center gap-3 sm:gap-4 text-muted hover:text-primary transition-colors group"
            >
              <div className="p-2.5 sm:p-3 rounded-xl glass group-hover:bg-primary/10 transition-colors shrink-0">
                <HiMail className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted">Email</p>
                <span className="text-xs sm:text-sm font-medium text-foreground truncate block">
                  yadavaniveshkumar313@gmail.com
                </span>
              </div>
            </a>
            <a
              href="tel:+919140908151"
              className="flex items-center gap-3 sm:gap-4 text-muted hover:text-primary transition-colors group"
            >
              <div className="p-2.5 sm:p-3 rounded-xl glass group-hover:bg-primary/10 transition-colors shrink-0">
                <HiPhone className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-muted">Phone</p>
                <span className="text-xs sm:text-sm font-medium text-foreground">
                  +91 9140908151
                </span>
              </div>
            </a>
            <div className="flex items-center gap-3 sm:gap-4 text-muted">
              <div className="p-2.5 sm:p-3 rounded-xl glass shrink-0">
                <HiLocationMarker className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-muted">Location</p>
                <span className="text-xs sm:text-sm font-medium text-foreground">
                  Gurugram, India
                </span>
              </div>
            </div>
          </div>

          {/* Socials */}
          <div className="flex gap-2 sm:gap-3">
            {[
              { icon: FaGithub, href: "https://github.com", label: "GitHub" },
              {
                icon: FaLinkedinIn,
                href: "https://linkedin.com",
                label: "LinkedIn",
              },
              { icon: FaTwitter, href: "https://x.com", label: "X" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 rounded-xl glass hover:bg-primary/10 transition-colors group"
                aria-label={s.label}
              >
                <s.icon className="w-4 h-4 sm:w-5 sm:h-5 text-muted group-hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right — form */}
        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-5 sm:p-6 md:p-8 space-y-4 sm:space-y-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label
                htmlFor="name"
                className="text-xs sm:text-sm font-medium text-muted block mb-1.5 sm:mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Your name"
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-surface-alt border border-border-color text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="text-xs sm:text-sm font-medium text-muted block mb-1.5 sm:mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="your@email.com"
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-surface-alt border border-border-color text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="subject"
              className="text-xs sm:text-sm font-medium text-muted block mb-1.5 sm:mb-2"
            >
              Subject
            </label>
            <input
              type="text"
              id="subject"
              placeholder="Project discussion, Opportunity, etc."
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-surface-alt border border-border-color text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="text-xs sm:text-sm font-medium text-muted block mb-1.5 sm:mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Tell me about your project or opportunity..."
              className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-surface-alt border border-border-color text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-sm hover:opacity-90 transition-opacity active:scale-[0.98]"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </SectionWrapper>
  );
}
