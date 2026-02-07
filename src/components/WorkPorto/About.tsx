"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const TextReveal = ({ children, delay = 0 }: { children: string; delay?: number }) => {
  const words = children.split(" ")

  return (
    <span>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, rotateX: -45 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.6,
            delay: delay + i * 0.08,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

const CharacterReveal = ({ children, delay = 0 }: { children: string; delay?: number }) => {
  const characters = children.split("")

  return (
    <span>
      {characters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.4,
            delay: delay + i * 0.02,
            ease: "easeOut",
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  )
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  return (
    <section ref={ref} className="py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold text-foreground mb-4 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <CharacterReveal delay={isInView ? 0.4 : 0}>About Me</CharacterReveal>
          </motion.h2>

          <motion.div
            initial={{ width: 0, opacity: 0, scaleX: 0 }}
            animate={isInView ? { width: "200px", opacity: 1, scaleX: 1 } : { width: 0, opacity: 0, scaleX: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="h-px bg-primary mx-auto relative"
          >
            <motion.div
              initial={{ scale: 0, rotate: 0 }}
              animate={isInView ? { scale: 1, rotate: 360 } : { scale: 0, rotate: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full"
            />
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100, rotateY: -15 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : { opacity: 0, x: -100, rotateY: -15 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative group"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={isInView ? { scale: 1 } : { scale: 0.8 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="relative overflow-hidden rounded-lg"
            >
              <img
                src="/placeholder.svg?height=600&width=500"
                alt="Roodiext Portrait"
                className="w-full h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <motion.div
                initial={{ opacity: 0, scale: 1.1 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 border-2 border-primary/50 rounded-lg"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-8"
          >
            <div>
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: isInView ? 1 : 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="text-3xl font-bold text-primary mb-4 overflow-hidden"
              >
                <CharacterReveal delay={isInView ? 0.9 : 0}>Visionary Developer & CEO</CharacterReveal>
              </motion.h3>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: isInView ? 1 : 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="text-lg text-card-foreground leading-relaxed mb-6"
              >
                <TextReveal delay={isInView ? 1.3 : 0}>
                  Combining the precision of modern development with the strategic mindset of executive leadership. I
                  craft digital experiences that don't just function—they inspire and transform.
                </TextReveal>
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: isInView ? 1 : 0 }}
                transition={{ duration: 0.8, delay: 1.5 }}
                className="text-lg text-card-foreground leading-relaxed"
              >
                <TextReveal delay={isInView ? 1.7 : 0}>
                  From the gym to the boardroom, from code to strategy, I bring the same relentless pursuit of
                  excellence that defines the old money aesthetic—timeless, powerful, and undeniably effective.
                </TextReveal>
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: 1.9 }}
              className="grid grid-cols-2 gap-6"
            >
              <motion.a
                href="https://instagram.com/roodiext"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0.8, rotateY: -15 }}
                animate={isInView ? { scale: 1, rotateY: 0 } : { scale: 0.8, rotateY: -15 }}
                transition={{ duration: 0.8, delay: 2.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group cursor-pointer"
              >
                <motion.div
                  className="text-3xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.5, delay: 2.3 }}
                >
                  IG
                </motion.div>
                <div className="text-card-foreground group-hover:text-primary transition-colors duration-300">
                  Instagram
                </div>
              </motion.a>

              <motion.a
                href="https://linkedin.com/in/roodiext"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0.8, rotateY: 15 }}
                animate={isInView ? { scale: 1, rotateY: 0 } : { scale: 0.8, rotateY: 15 }}
                transition={{ duration: 0.8, delay: 2.3 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group cursor-pointer"
              >
                <motion.div
                  className="text-3xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.5, delay: 2.5 }}
                >
                  LI
                </motion.div>
                <div className="text-card-foreground group-hover:text-primary transition-colors duration-300">
                  LinkedIn
                </div>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
