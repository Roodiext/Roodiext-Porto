"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <footer ref={ref} className="py-16 px-6 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: "100%" } : {}}
          transition={{ duration: 1.5 }}
          className="h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-12"
        />

        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-primary mb-4">ROODIEXT</h3>
            <p className="text-card-foreground leading-relaxed">
              Crafting digital experiences with cinematic precision and modern elegance. Where code meets creativity.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h4 className="text-lg font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-card-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">Web Development</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Mobile Apps</li>
              <li className="hover:text-primary transition-colors cursor-pointer">UI/UX Design</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Consulting</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h4 className="text-lg font-semibold text-foreground mb-4">Connect</h4>
            <div className="space-y-4">
              <motion.a
                href="#"
                whileHover={{ x: 5, color: "oklch(0.647 0.118 85.87)" }}
                className="block text-card-foreground hover:text-primary transition-all"
              >
                LinkedIn →
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ x: 5, color: "oklch(0.647 0.118 85.87)" }}
                className="block text-card-foreground hover:text-primary transition-all"
              >
                GitHub →
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ x: 5, color: "oklch(0.647 0.118 85.87)" }}
                className="block text-card-foreground hover:text-primary transition-all"
              >
                Twitter →
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center pt-8 border-t border-border"
        >
          <p className="text-muted-foreground">
            © 2024 Roodiext. All rights reserved. Built with precision and passion.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
