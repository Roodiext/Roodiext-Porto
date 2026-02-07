"use client"

import type React from "react"
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface AchievementCardProps {
  image: string
  caption: string
  isCenter?: boolean
  delay?: number
  index: number // Made index required
  layoutId?: string
  onClick?: () => void
}

const AchievementCard: React.FC<AchievementCardProps> = ({
  image,
  caption,
  isCenter = false,
  delay = 0,
  index,
  layoutId,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { margin: "-80px" })
  const { scrollY } = useScroll()

  // Parallax effect - side cards move more, center card stays stable
  const parallaxY = useTransform(
    scrollY,
    [0, 1000],
    isCenter ? [0, 30] : [0, isCenter ? 20 : 50]
  )

  return (
    <motion.div
      ref={cardRef}
      layoutId={layoutId} // Add shared layout ID
      onClick={onClick}
      style={window.innerWidth >= 768 ? { y: parallaxY } : undefined}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        layout: {
          duration: 0, // Instant layout transition for closing/resize
          ease: "linear",
          delay: 0,
        },
        opacity: {
          duration: 0.8,
          delay: delay,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
        y: {
          duration: 0.8,
          delay: delay,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
        scale: { duration: 0.3 }, // hover scale
      }}
      whileHover={
        isCenter
          ? { scale: 1.02, y: -5 }
          : { y: -5, transition: { duration: 0.3 } }
      }
      className={`group relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer ${isCenter ? "md:scale-105" : ""
        }`}
    >
      {/* Card Container */}
      <div
        className={`relative bg-background border border-primary/20 overflow-hidden shadow-lg ${isCenter ? "aspect-[3/4] md:shadow-2xl" : "aspect-video sm:aspect-[2/3]"
          } ${isCenter ? "md:ring-1 md:ring-primary/30" : ""}`}
      >
        {/* Image */}
        <img
          src={image}
          alt={caption}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" // Smoother scale
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-300" />

        {/* Vignette Effect */}
        <div className="absolute inset-0 rounded-xl shadow-inner pointer-events-none opacity-20" />

        {/* Accent Glow for Center Card */}
        {isCenter && (
          <motion.div
            className="absolute inset-0 rounded-xl bg-primary/10 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 0.1 } : { opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}

        {/* Caption */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{
            duration: 0.6,
            delay: delay + 0.25,
            ease: "easeOut",
          }}
          className="absolute inset-0 flex items-end justify-center p-4 sm:p-6 md:p-8"
        >
          <p className="text-xs sm:text-sm md:text-base text-center text-card-foreground font-light tracking-wide leading-relaxed">
            {caption}
          </p>
        </motion.div>

        {/* Gold Accent Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{
            duration: 0.9,
            delay: delay + 0.35,
            ease: "easeOut",
          }}
          className="absolute bottom-20 sm:bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 w-8 sm:w-10 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent"
        />
      </div>
    </motion.div>
  )
}

export default function Achievement() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { margin: "-150px" })
  const [isMobile, setIsMobile] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    if (!gridRef.current || isMobile) return

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll("[data-card]")
      if (!cards || cards.length === 0) return

      gsap.fromTo(
        cards,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: {
            amount: 0.4,
            from: "edges",
          },
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 70%",
            end: "top 20%",
            scrub: 0,
            markers: false,
          },
          ease: "power3.out",
        }
      )
    }, gridRef)

    return () => ctx.revert()
  }, [isMobile])

  const achievements = [
    {
      id: "ach-1",
      image: "/img/Certificate/Bytesfest.jpg",
      caption: "Juara 1 Web Design Competition Bytesfest Nasional 2025 by Universitas Sebelas Maret",
      isCenter: false,
      delay: 0.15,
    },
    {
      id: "ach-2",
      image: "/img/Certificate/Invention.jpg",
      caption: "Juara 3 dan Juara Favorit Web Design Invention Nasional 2025 by Universitas Udayana",
      isCenter: true,
      delay: 0.3,
    },
    {
      id: "ach-3",
      image: "/img/Certificate/STP.jpg",
      caption: "Juara Favorit UI/UX Solo Techno Digital Day 2025 by Solo Techno Park",
      isCenter: false,
      delay: 0.15,
    },
  ]

  const selectedAchievement = achievements.find((a) => a.id === selectedId)

  return (
    <section
      ref={containerRef}
      className="relative py-16 sm:py-24 md:py-40 px-4 sm:px-6 bg-background overflow-hidden"
    >
      {/* Background Parallax Element */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 0.08, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute -top-40 -right-40 w-96 h-96 bg-primary rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="text-center mb-12 sm:mb-20 md:mb-28"
        >
          <motion.h2
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-[0.08em] mb-4 sm:mb-6 md:mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: "easeOut",
            }}
          >
            Diakui Melalui Prestasi Nyata
          </motion.h2>
          <motion.p
            className="text-xs sm:text-base md:text-lg text-muted-foreground font-light tracking-wide max-w-3xl mx-auto leading-relaxed px-0"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: "easeOut",
            }}
          >
            Pencapaian yang mencerminkan kualitas, konsistensi, dan komitmen dalam dunia digital
          </motion.p>
        </motion.div>

        {/* Achievement Cards Grid */}
        <motion.div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 items-center md:items-stretch"
        >
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              data-card
              className={`${index === 1
                ? "col-span-2 md:col-span-1 order-first md:order-none md:scale-105 md:origin-center"
                : "col-span-1"
                }`}
            >
              <AchievementCard
                image={achievement.image}
                caption={achievement.caption}
                isCenter={achievement.isCenter}
                delay={achievement.delay}
                index={index}
                layoutId={achievement.id}
                onClick={() => setSelectedId(achievement.id)}
              />
            </div>
          ))}
        </motion.div>

        {/* Decorative Bottom Line */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={isInView ? { width: "100%", opacity: 1 } : { width: 0, opacity: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-16 sm:mt-24 md:mt-32"
        />
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedId && selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              layoutId={selectedId}
              transition={{
                layout: {
                  duration: 0.5,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: 0
                }
              }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-background rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedAchievement.image}
                alt={selectedAchievement.caption}
                className="w-full h-full object-contain max-h-[80vh] bg-black"
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="p-4 sm:p-6 bg-background/95 backdrop-blur absolute bottom-0 inset-x-0 border-t border-primary/10"
              >
                <p className="text-sm sm:text-lg text-center font-medium text-foreground">
                  {selectedAchievement.caption}
                </p>
              </motion.div>

              <button
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                onClick={() => setSelectedId(null)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
