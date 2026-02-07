"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"

const TextReveal = ({ children, delay = 0 }: { children: string; delay?: number }) => {
  const words = children.split(" ")

  return (
    <span>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: delay + i * 0.04,
            ease: "easeOut",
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: delay + i * 0.03,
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

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const { scrollY } = useScroll()
  const isInView = useInView(containerRef, { margin: "-20%" })

  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden bg-background">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: isInView ? 1 : 1.1, opacity: isInView ? 0.3 : 0 }}
        transition={{ duration: 2.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute inset-0"
      >
        <img
          src="/placeholder.svg?height=1080&width=1920"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background/90" />
      </motion.div>

      {/* Parallax Text Background */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.8, rotateY: 45 }}
          animate={{
            opacity: isLoaded && isInView ? 0.25 : 0,
            scale: isInView ? 1 : 0.8,
            rotateY: isInView ? 0 : 45,
          }}
          transition={{ duration: 2, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[20vw] font-bold text-primary/30 select-none"
          style={{
            textShadow: "0 0 40px rgba(201, 162, 39, 0.3), 0 0 80px rgba(201, 162, 39, 0.2)",
            WebkitTextStroke: "1px rgba(201, 162, 39, 0.1)",
          }}
        >
          ROODIEXT
        </motion.h1>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-4 sm:px-6">
        <div className="w-full max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 1.5 }}
            className="space-y-0 flex flex-col items-center"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground tracking-[0.12em] overflow-hidden leading-tight lg:whitespace-nowrap"
            >
              <CharacterReveal delay={1.2}>ROODIEXT PRODUCTION</CharacterReveal>
            </motion.h2>

            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{
                width: isInView ? "40%" : 0,
                opacity: isInView ? 1 : 0,
              }}
              transition={{ duration: 1.5, delay: 2.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto relative mt-6 sm:mt-10"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: isInView ? 1 : 0 }}
                transition={{ duration: 0.8, delay: 2.8 }}
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 3 }}
              className="text-xs sm:text-sm md:text-base lg:text-lg text-muted-foreground font-light tracking-[0.08em] mt-5 sm:mt-10 leading-relaxed px-0"
            >
              <TextReveal delay={3.2}>Designing Digital Presence That Builds Trust & Drives Growth</TextReveal>
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}  
              animate={{ opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 3.6 }}
              className="text-xs sm:text-sm md:text-base text-card-foreground max-w-xl sm:max-w-2xl mx-auto leading-relaxed mt-6 sm:mt-10 font-light tracking-wide text-center px-0"
            >
              <TextReveal delay={3.8}>
                Kami membantu UMKM dan brand membangun website profesional yang rapi, modern, dan mudah dipercaya pelanggan. Setiap desain dirancang untuk memperkuat citra bisnis dan mendukung pertumbuhan digital Anda.
              </TextReveal>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
              transition={{ duration: 0.8, delay: 4.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-6 mt-8 sm:mt-14 w-full"
            >
              {/* Primary CTA */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(201, 162, 39, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="px-6 sm:px-10 py-2 sm:py-3 md:py-4 bg-primary text-background font-medium tracking-wide rounded-lg text-xs sm:text-sm md:text-base transition-all duration-300 hover:shadow-xl w-auto"
              >
                Konsultasi Website Gratis
              </motion.button>

              {/* Secondary CTA */}
              <motion.button
                whileHover={{ scale: 1.05, borderColor: "rgb(201, 162, 39)" }}
                whileTap={{ scale: 0.98 }}
                className="px-6 sm:px-10 py-2 sm:py-3 md:py-4 border-2 border-primary/50 text-primary/70 hover:text-primary font-medium tracking-wide rounded-lg text-xs sm:text-sm md:text-base transition-all duration-300 bg-transparent w-auto"
              >
                Lihat Portfolio
              </motion.button>
            </motion.div>

            {/* Microcopy */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.8, delay: 4.5 }}
              className="text-xs md:text-sm text-muted-foreground/70 mt-2.5 sm:mt-4 tracking-wide font-light px-0"
            >
              Konsultasi awal untuk kebutuhan bisnis Anda.
            </motion.p>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{
          opacity: isInView ? 1 : 0,
          y: isInView ? 0 : 50,
        }}
        transition={{ duration: 1.2, delay: 4.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="w-6 h-10 border-2 border-primary rounded-full flex justify-center relative overflow-hidden"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="w-1 h-3 bg-primary rounded-full mt-2"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="absolute inset-0 border border-primary/30 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
