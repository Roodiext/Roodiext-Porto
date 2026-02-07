"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const hardSkills = [
  { name: "Skill 1", placeholder: true },
  { name: "Skill 2", placeholder: true },
  { name: "Skill 3", placeholder: true },
  { name: "Skill 4", placeholder: true },
  { name: "Skill 5", placeholder: true },
  { name: "Skill 6", placeholder: true },
  { name: "Skill 7", placeholder: true },
  { name: "Skill 8", placeholder: true },
]

const softSkills = [
  "Consistency",
  "Time Management",
  "Public Speaking",
  "Leadership",
  "Problem Solving",
  "Effective Communication",
  "Adaptability",
  "Team Collaboration",
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  return (
    <section ref={ref} className="min-h-screen py-32 px-6 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="inline-block"
          >
            <h2 className="text-7xl md:text-8xl font-bold text-foreground mb-6 tracking-tight relative">
              <span
                className="relative z-10"
                style={{
                  background: `linear-gradient(90deg, var(--foreground) 0%, var(--primary) 50%, var(--foreground) 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "var(--foreground)", // Fallback for browsers that do not support background-clip: text
                }}
              >
                EXPERTISE
              </span>
              {/* Fallback text for accessibility */}
              <span className="absolute inset-0 text-foreground opacity-0 pointer-events-none" aria-hidden="true">
                EXPERTISE
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={isInView ? { width: "300px", opacity: 1 } : { width: 0, opacity: 0 }}
            transition={{ duration: 1.5, delay: 0.6 }}
            className="h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-xl text-muted-foreground font-light tracking-wide"
          >
            Mastery through precision and dedication
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="space-y-8"
          >
            <div className="text-center lg:text-left">
              <h3 className="text-4xl font-bold text-foreground mb-4 tracking-wide">TECHNICAL</h3>
              <div className="w-20 h-[2px] bg-primary mx-auto lg:mx-0" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-6">
              {hardSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.3, rotateY: 180 }}
                  animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : { opacity: 0, scale: 0.3, rotateY: 180 }}
                  transition={{
                    duration: 0.8,
                    delay: 1.3 + index * 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  whileHover={{
                    scale: 1.05,
                    y: -8,
                    rotateY: 5,
                    transition: { duration: 0.3 },
                  }}
                  className="group relative perspective-1000"
                >
                  <div className="aspect-square bg-gradient-to-br from-card to-card/50 border border-border rounded-2xl flex items-center justify-center relative overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-border/10 to-transparent opacity-20" />

                    <div className="relative z-10 text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-lg mb-3 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <div className="w-6 h-6 bg-white/20 rounded" />
                      </div>
                      <span className="text-sm text-card-foreground font-medium group-hover:text-primary transition-colors duration-300">
                        {skill.name}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="space-y-8"
          >
            <div className="text-center lg:text-left">
              <h3 className="text-4xl font-bold text-foreground mb-4 tracking-wide">PERSONAL</h3>
              <div className="w-20 h-[2px] bg-primary mx-auto lg:mx-0" />
            </div>

            <div className="space-y-3">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: 50, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 50, scale: 0.9 }}
                  transition={{
                    duration: 0.7,
                    delay: 1.6 + index * 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  whileHover={{
                    x: 15,
                    scale: 1.02,
                    transition: { duration: 0.3 },
                  }}
                  className="group cursor-pointer"
                >
                  <div className="flex items-center space-x-6 p-6 rounded-2xl bg-gradient-to-r from-card/50 to-transparent border border-border/30 hover:border-primary/30 hover:bg-gradient-to-r hover:from-primary/5 hover:to-transparent transition-all duration-500">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                      transition={{ duration: 0.6, delay: 1.7 + index * 0.1 }}
                      className="relative"
                    >
                      <div className="w-3 h-3 bg-gradient-to-br from-primary to-primary/80 rounded-full group-hover:scale-150 transition-transform duration-300" />
                      <div className="absolute inset-0 w-3 h-3 bg-primary rounded-full animate-ping opacity-20 group-hover:opacity-40" />
                    </motion.div>

                    <span className="text-lg text-card-foreground font-medium group-hover:text-foreground transition-colors duration-300 tracking-wide">
                      {skill}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
