"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

const experiences = [
  {
    year: "2024",
    title: "Chief Technology Officer",
    company: "Innovation Labs",
    description:
      "Leading digital transformation initiatives and building next-generation platforms that redefine industry standards.",
    side: "left",
  },
  {
    year: "2023",
    title: "Senior Full-Stack Developer",
    company: "Tech Dynamics",
    description: "Architected scalable solutions serving millions of users while mentoring development teams.",
    side: "right",
  },
  {
    year: "2022",
    title: "Lead Developer",
    company: "Digital Ventures",
    description:
      "Spearheaded the development of cutting-edge web applications with focus on performance and user experience.",
    side: "left",
  },
  {
    year: "2021",
    title: "Full-Stack Developer",
    company: "StartupCo",
    description:
      "Built foundational systems and established development practices that scaled the company from startup to enterprise.",
    side: "right",
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <section ref={ref} className="py-32 px-6 bg-card relative overflow-hidden">
      <motion.div
        style={{ y, opacity }}
        className="absolute top-0 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]), opacity }}
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 80, scale: 0.9 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-24"
        >
          <motion.h2 className="text-6xl md:text-7xl font-bold text-foreground mb-6 tracking-tight overflow-hidden">
            {"EXPERIENCE".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 50, rotateX: -90 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -90 }}
                transition={{
                  duration: 0.8,
                  delay: 0.3 + i * 0.05,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </motion.h2>

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={isInView ? { width: "300px", opacity: 1 } : { width: 0, opacity: 0 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8"
          />

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="text-xl text-muted-foreground font-light tracking-wide"
          >
            Journey of innovation and leadership
          </motion.p>
        </motion.div>

        <div className="relative">
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={isInView ? { height: "100%", opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: 2.5, delay: 0.5, ease: "easeInOut" }}
            className="absolute left-1/2 transform -translate-x-1/2 w-[2px] bg-gradient-to-b from-primary via-primary/80 to-primary/20"
          />

          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={isInView ? { height: "100%", opacity: 0.6 } : { height: 0, opacity: 0 }}
            transition={{ duration: 2.5, delay: 0.7, ease: "easeInOut" }}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-primary blur-sm"
          />

          <div className="space-y-20">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: exp.side === "left" ? -100 : 100,
                  rotateY: exp.side === "left" ? -15 : 15,
                  scale: 0.8,
                }}
                animate={
                  isInView
                    ? {
                        opacity: 1,
                        x: 0,
                        rotateY: 0,
                        scale: 1,
                      }
                    : {
                        opacity: 0,
                        x: exp.side === "left" ? -100 : 100,
                        rotateY: exp.side === "left" ? -15 : 15,
                        scale: 0.8,
                      }
                }
                transition={{
                  duration: 1.2,
                  delay: 1.2 + index * 0.3,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className={`relative flex items-center ${exp.side === "left" ? "justify-start" : "justify-end"}`}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                  transition={{ duration: 0.8, delay: 1.5 + index * 0.3 }}
                  className="absolute left-1/2 transform -translate-x-1/2 z-10"
                >
                  <div className="relative">
                    <div className="w-6 h-6 bg-gradient-to-br from-primary to-primary/80 rounded-full border-4 border-background shadow-lg" />
                    <div className="absolute inset-0 w-6 h-6 bg-primary rounded-full animate-ping opacity-30" />
                    <div className="absolute inset-2 w-2 h-2 bg-white rounded-full" />
                  </div>
                </motion.div>

                <div className={`w-5/12 ${exp.side === "left" ? "pr-12" : "pl-12"}`}>
                  <motion.div
                    whileHover={{
                      scale: 1.05,
                      y: -10,
                      rotateY: exp.side === "left" ? 5 : -5,
                      transition: { duration: 0.3 },
                    }}
                    className="bg-background p-8 rounded-2xl border border-border hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                      <motion.div
                        className="text-primary font-bold text-2xl mb-3 group-hover:scale-110 transition-transform duration-300"
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : { scale: 0 }}
                        transition={{ duration: 0.6, delay: 1.8 + index * 0.3 }}
                      >
                        {exp.year}
                      </motion.div>

                      <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {exp.title}
                      </h3>

                      <div className="text-primary/80 font-semibold mb-4 text-lg">{exp.company}</div>

                      <p className="text-card-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
                        {exp.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
