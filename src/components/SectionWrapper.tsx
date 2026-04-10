"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  id: string;
  children: ReactNode;
  className?: string;
  alternate?: boolean;
}

export default function SectionWrapper({
  id,
  children,
  className = "",
  alternate = false,
}: Props) {
  return (
    <div className={alternate ? "section-alt" : ""}>
      <motion.section
        id={id}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full ${className}`}
      >
        {children}
      </motion.section>
    </div>
  );
}
