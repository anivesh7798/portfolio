"use client";

import { navLinks } from "@/data/portfolio";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { HiArrowUp } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="border-t border-border-color">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo + tagline */}
          <div className="text-center md:text-left">
            <a href="#" className="text-xl font-bold">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Anivesh
              </span>
              <span className="text-muted">.</span>
            </a>
            <p className="text-xs text-muted mt-2">
              Senior Software Developer | Full-Stack Engineer
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social + back to top */}
          <div className="flex items-center gap-3">
            {[
              { icon: FaGithub, href: "https://github.com", label: "GitHub" },
              { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: FaTwitter, href: "https://x.com", label: "X" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg glass hover:bg-primary/10 transition-colors group"
                aria-label={s.label}
              >
                <s.icon className="w-4 h-4 text-muted group-hover:text-primary transition-colors" />
              </a>
            ))}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="p-2 rounded-lg glass hover:bg-primary/10 transition-colors group ml-2"
              aria-label="Back to top"
            >
              <HiArrowUp className="w-4 h-4 text-muted group-hover:text-primary transition-colors" />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-border-color text-center">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Anivesh Kumar Yadav. Built with
            Next.js, Tailwind CSS & Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}
