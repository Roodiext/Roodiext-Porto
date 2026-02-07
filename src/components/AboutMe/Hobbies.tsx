"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { useScrollDirection } from "../../hooks/useScrollDirection"

const hobbies = [
  {
    title: "Fitness & Gym",
    description: "Maintaining peak physical condition through disciplined training and nutrition.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "💪",
    stats: "6 years experience",
  },
  {
    title: "Luxury Cars",
    description: "Appreciating automotive excellence and the engineering behind luxury vehicles.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "🏎️",
    stats: "15+ test drives",
  },
  {
    title: "Gaming",
    description: "Exploring virtual worlds and staying current with gaming technology trends.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "🎮",
    stats: "10k+ hours",
  },
  {
    title: "Investment",
    description: "Building wealth through strategic investments and market analysis.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "📈",
    stats: "Portfolio growth 25%",
  },
  {
    title: "Fine Dining",
    description: "Experiencing culinary excellence at the world's finest establishments.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "🍷",
    stats: "50+ restaurants",
  },
]

export default function Hobbies() {
  const ref = useRef(null)
  const { scrollDirection, scrollY } = useScrollDirection()
  const isInView = useInView(ref, { once: false, margin: "-100px" })
  const [activeIndex, setActiveIndex] = useState(0)

  const shouldAnimate = isInView || (scrollDirection === "up" && scrollY > 0)
  const reverseAnimation = scrollDirection === "up" && !isInView

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const rotateX = useTransform(scrollYProgress, [0, 1], [5, -5])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3])

  return (
    <section
      ref={ref}
      className="py-32 px-6 bg-gradient-to-br from-card/30 via-background to-card/30 relative overflow-hidden"
    >
      <motion.div style={{ rotateX, opacity }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/3 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-conic from-primary/3 via-transparent to-primary/3 rounded-full blur-3xl animate-spin"
          style={{ animationDuration: "30s" }}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={shouldAnimate && !reverseAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4 overflow-hidden">
            {"Luxury Lifestyle".split(" ").map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-4">
                {word.split("").map((char, charIndex) => (
                  <motion.span
                    key={charIndex}
                    initial={{ y: 100, opacity: 0, rotateX: -90 }}
                    animate={
                      shouldAnimate && !reverseAnimation
                        ? { y: 0, opacity: 1, rotateX: 0 }
                        : { y: 100, opacity: 0, rotateX: -90 }
                    }
                    transition={{
                      duration: 0.6,
                      delay: reverseAnimation
                        ? (2 - wordIndex) * 0.3 + (word.length - charIndex) * 0.05
                        : wordIndex * 0.3 + charIndex * 0.05 + 0.2,
                      ease: "easeOut",
                    }}
                    className="inline-block"
                    style={{ transformOrigin: "center bottom" }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={shouldAnimate && !reverseAnimation ? { width: "300px" } : { width: 0 }}
            transition={{ duration: 1.2, delay: 1 }}
            className="h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto"
          />
        </motion.div>

        <div className="relative perspective-1000">
          <motion.div
            initial={{ rotateY: 5, scale: 0.95 }}
            animate={shouldAnimate && !reverseAnimation ? { rotateY: 0, scale: 1 } : { rotateY: 5, scale: 0.95 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="relative"
          >
            {/* Main featured card */}
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative mx-auto max-w-4xl mb-12"
            >
              <div className="relative bg-gradient-to-br from-card/80 via-card/60 to-card/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-primary/20 shadow-2xl">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={hobbies[activeIndex].image}
                      alt={hobbies[activeIndex].title}
                      className="w-full h-80 md:h-96 object-cover"
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-background/20 to-transparent" />

                    {/* Floating icon dengan animasi yang lebih profesional */}
                    <motion.div
                      animate={{
                        y: [0, -8, 0],
                        rotate: [0, 2, -2, 0],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                      className="absolute top-6 left-6 text-5xl filter drop-shadow-lg"
                    >
                      {hobbies[activeIndex].icon}
                    </motion.div>

                    <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
                  </div>

                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <motion.div
                      initial={{ x: 30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    >
                      <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        {hobbies[activeIndex].title}
                      </h3>
                      <p className="text-lg text-card-foreground leading-relaxed mb-6">
                        {hobbies[activeIndex].description}
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="px-4 py-2 bg-primary/15 backdrop-blur-sm rounded-full border border-primary/25">
                          <span className="text-primary font-semibold">{hobbies[activeIndex].stats}</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Navigation thumbnails */}
            <div className="flex justify-center gap-4 flex-wrap">
              {hobbies.map((hobby, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, scale: 0, y: 30 }}
                  animate={
                    shouldAnimate && !reverseAnimation
                      ? { opacity: 1, scale: 1, y: 0 }
                      : { opacity: 0, scale: 0, y: 30 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: reverseAnimation ? (hobbies.length - index) * 0.1 : index * 0.1 + 1.2,
                    ease: "easeOut",
                  }}
                  whileHover={{
                    scale: 1.05,
                    y: -3,
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveIndex(index)}
                  className={`relative group p-4 rounded-xl border transition-all duration-300 ${
                    activeIndex === index
                      ? "border-primary/50 bg-primary/10 shadow-lg shadow-primary/20"
                      : "border-border/30 bg-card/50 hover:border-primary/30 hover:bg-primary/5"
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <motion.div
                      animate={
                        activeIndex === index
                          ? {
                              scale: [1, 1.1, 1],
                              rotate: [0, 5, -5, 0],
                            }
                          : {}
                      }
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                      className="text-2xl"
                    >
                      {hobby.icon}
                    </motion.div>
                    <span
                      className={`text-sm font-medium transition-colors ${
                        activeIndex === index ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {hobby.title.split(" ")[0]}
                    </span>
                  </div>

                  {/* Active indicator dengan warna konsisten */}
                  {activeIndex === index && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 border-2 border-primary/40 rounded-xl"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
