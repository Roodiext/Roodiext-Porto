"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: "Website Dashboard Monitoring Bisnis UMKM",
    problem: "Sulit memantau penjualan & inventory secara real-time dari berbagai channel",
    solution: "Membangun dashboard interaktif yang menampilkan semua metrik bisnis dalam satu layar",
    impact: "Meningkatkan efisiensi operasional hingga 40% dan pengambilan keputusan lebih cepat",
    image: "/placeholder.svg?height=400&width=500",
    tech: ["Next.js", "TypeScript", "Chart.js", "PostgreSQL"],
    category: "Business Dashboard",
  },
  {
    title: "Website Landing Page Konversi Tinggi untuk Startup SaaS",
    problem: "Startup SaaS memiliki produk bagus tapi kesulitan menarik dan convert user baru",
    solution: "Merancang landing page dengan copywriting persuasif, social proof, dan CTA yang jelas",
    impact: "Conversion rate naik dari 1.2% menjadi 4.8% dalam 2 bulan pertama",
    image: "/placeholder.svg?height=400&width=500",
    tech: ["React", "Tailwind CSS", "SEO Optimization", "Analytics"],
    category: "Landing Page",
  },
  {
    title: "Website Company Profile Premium untuk Agensi Kreatif",
    problem: "Company membutuhkan portfolio website yang mencerminkan kualitas kreatif mereka",
    solution: "Membuat website portfolio dengan animasi menarik, case study, dan client testimonials",
    impact: "Website menjadi sales tool utama, meningkatkan inquiry 60% dalam 3 bulan",
    image: "/placeholder.svg?height=400&width=500",
    tech: ["Next.js", "Framer Motion", "Vercel", "CMS"],
    category: "Company Website",
  },
  {
    title: "Website E-Commerce untuk Brand Fashion dengan Integrasi Payment",
    problem: "Brand fashion ingin terjual online tapi belum ada platform e-commerce yang profesional",
    solution: "Membangun toko online lengkap dengan product management, inventory, dan pembayaran terintegrasi",
    impact: "Omnichannel sales channel baru yang generate 35% revenue tambahan setiap bulannya",
    image: "/placeholder.svg?height=400&width=500",
    tech: ["Vue.js", "Node.js", "Stripe", "PostgreSQL"],
    category: "E-Commerce",
  },
  {
    title: "Website Content Hub untuk Edukasi Online Platform",
    problem: "Platform edukasi membutuhkan sistem untuk host courses, progress tracking, dan community",
    solution: "Mengembangkan learning management system yang user-friendly dengan interactive features",
    impact: "Student engagement meningkat 75%, retention rate naik menjadi 82%",
    image: "/placeholder.svg?height=400&width=500",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    category: "Education Platform",
  },
  {
    title: "Website Booking System untuk Clinic & Spa Management",
    problem: "Clinic kesulitan manage appointment manual, sering overbook, customer experience buruk",
    solution: "Sistem booking online dengan reminder otomatis, payment, dan customer management",
    impact: "Appointment efficiency 90%, customer satisfaction score 4.8/5, revenue naik 45%",
    image: "/placeholder.svg?height=400&width=500",
    tech: ["Next.js", "Prisma", "Stripe", "Twilio"],
    category: "Booking System",
  },
]

export default function Projects() {
  const ref = useRef(null)
  const gridRef = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  // GSAP ScrollTrigger Animation
  useEffect(() => {
    if (!gridRef.current) return

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll("[data-project-card]")
      if (!cards || cards.length === 0) return

      gsap.fromTo(
        cards,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: {
            amount: 0.5,
            from: "bottom",
          },
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 70%",
            end: "top 10%",
            scrub: 0,
            markers: false,
          },
          ease: "power3.out",
        }
      )
    }, gridRef)

    return () => ctx.revert()
  }, [])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])

  return (
    <section ref={ref} className="relative py-20 sm:py-32 px-4 sm:px-6 bg-background overflow-hidden">
      {/* Background Parallax Element */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12 sm:mb-20"
        >
          <motion.h2 
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-foreground mb-3 sm:mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: "easeOut",
            }}
          >
            Selected Works
          </motion.h2>
          <motion.p
            className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: "easeOut",
            }}
          >
            Setiap project adalah solusi nyata untuk mengatasi tantangan bisnis klien. Dari meningkatkan sales hingga efisiensi operasional, berikut adalah hasil karya yang telah membuat perbedaan.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              data-project-card
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              whileHover={{ y: -8 }}
              className="group bg-card/50 backdrop-blur-sm rounded-xl overflow-hidden border border-primary/10 hover:border-primary/30 transition-all duration-500 relative flex flex-col h-full"
            >
              {/* Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none" />

              {/* Content Container */}
              <div className="relative z-10 flex flex-col h-full">
                {/* Image Section with Parallax */}
                <div className="relative overflow-hidden h-40 sm:h-48 bg-muted/50">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                  {/* Category Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08 + 0.6,
                      ease: "easeOut",
                    }}
                    whileHover={{ scale: 1.05 }}
                    className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm text-primary-foreground px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold border border-primary/30"
                  >
                    {project.category}
                  </motion.div>
                </div>

                {/* Text Content */}
                <div className="p-4 sm:p-6 flex flex-col flex-grow">
                  {/* Title - Solution Focused */}
                  <motion.h3
                    className="text-base sm:text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2"
                    whileHover={{ x: 2 }}
                    transition={{ duration: 0.2 }}
                  >
                    {project.title}
                  </motion.h3>

                  {/* Problem - Solution - Impact */}
                  <div className="space-y-2 mb-4 flex-grow text-xs sm:text-sm text-card-foreground/80 leading-relaxed">
                    <div>
                      <p className="text-muted-foreground/70 font-medium mb-1">Masalah:</p>
                      <p className="line-clamp-2">{project.problem}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground/70 font-medium mb-1">Solusi:</p>
                      <p className="line-clamp-2">{project.solution}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground/70 font-medium mb-1">Dampak:</p>
                      <p className="line-clamp-2 text-primary/90 font-medium">{project.impact}</p>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, 3).map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                        transition={{
                          duration: 0.3,
                          delay: techIndex * 0.05 + index * 0.08 + 1,
                          ease: "easeOut",
                        }}
                        whileHover={{ scale: 1.05 }}
                        className="px-2.5 py-1 bg-muted/40 hover:bg-primary/10 text-muted-foreground hover:text-primary text-xs rounded-full border border-border/40 transition-all duration-200"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Micro CTA */}
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08 + 1.2,
                      ease: "easeOut",
                    }}
                    whileHover={{
                      backgroundColor: "rgba(201, 162, 39, 0.1)",
                      borderColor: "rgba(201, 162, 39, 0.4)",
                      scale: 1.02,
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-2 bg-primary/5 hover:bg-primary/10 text-primary/80 hover:text-primary border border-primary/20 hover:border-primary/40 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300"
                  >
                    Lihat Studi Kasus →
                  </motion.button>
                </div>

                {/* Bottom Accent Line on Hover */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={hoveredIndex === index ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="h-0.5 bg-gradient-to-r from-primary/40 via-primary to-primary/40 origin-left"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Section CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
          className="mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-primary/10"
        >
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              Memiliki Kebutuhan Website Serupa?
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10">
              Mari kita diskusikan bagaimana kami bisa membantu bisnis Anda berkembang dengan website yang tepat sasaran.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(201, 162, 39, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="px-6 sm:px-8 py-2.5 sm:py-3 bg-primary text-background font-medium rounded-lg text-sm sm:text-base transition-all duration-300 hover:shadow-xl"
              >
                Konsultasi Website Gratis
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, borderColor: "rgb(201, 162, 39)" }}
                whileTap={{ scale: 0.98 }}
                className="px-6 sm:px-8 py-2.5 sm:py-3 border-2 border-primary/50 text-primary/70 hover:text-primary font-medium rounded-lg text-sm sm:text-base transition-all duration-300 bg-transparent"
              >
                Hubungi via WhatsApp
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
