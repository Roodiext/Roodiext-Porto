"use client"

import type React from "react"

import { motion } from "framer-motion"

interface SectionTransitionProps {
  children: React.ReactNode
  className?: string
}

export default function SectionTransition({ children, className = "" }: SectionTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`relative ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />
      {children}
    </motion.div>
  )
}
