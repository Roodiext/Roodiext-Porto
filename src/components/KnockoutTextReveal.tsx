"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export default function KnockoutTextReveal() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Transform values for the animation
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.5, 1, 2, 3])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [1, 1, 0.3, 0])
  const textFill = useTransform(
    scrollYProgress,
    [0, 0.5, 0.8, 1],
    ["transparent", "transparent", "rgba(255, 255, 255, 0.8)", "rgba(255, 255, 255, 1)"],
  )

  return (
    <section ref={containerRef} className="relative h-[300vh] overflow-hidden">
      {/* Background Image */}
      <motion.div className="fixed inset-0 z-0" style={{ opacity: backgroundOpacity }}>
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(/images/hero-bg.png)",
          }}
        />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      {/* Knockout Text */}
      <div className="sticky top-0 h-screen flex items-center justify-center z-10">
        <motion.div
          style={{
            scale,
            opacity,
          }}
          className="relative"
        >
          {/* Main knockout text */}
          <motion.h1
            className="text-[20vw] font-black leading-none tracking-tighter select-none"
            style={{
              color: textFill,
              WebkitTextStroke: "2px rgba(255, 255, 255, 0.3)",
              textShadow: "0 0 50px rgba(255, 255, 255, 0.1)",
              backgroundImage: "url(/images/hero-bg.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              backgroundAttachment: "fixed",
            }}
          >
            ROODIEXT
          </motion.h1>

          {/* Overlay for knockout effect */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(45deg, transparent 40%, rgba(0,0,0,0.1) 50%, transparent 60%)",
              mixBlendMode: "overlay",
            }}
          />
        </motion.div>
      </div>

      {/* Transition overlay */}
      <motion.div
        className="fixed inset-0 bg-gradient-to-b from-transparent via-black/50 to-black z-5"
        style={{
          opacity: useTransform(scrollYProgress, [0.6, 1], [0, 1]),
        }}
      />
    </section>
  )
}
