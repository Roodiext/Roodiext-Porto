"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Button } from "../ui/button"
import { useScrollDirection } from "../../hooks/useScrollDirection"

export default function Contact() {
  const ref = useRef(null)
  const { scrollDirection, scrollY } = useScrollDirection()
  const isInView = useInView(ref, { once: false, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const shouldAnimate = isInView || (scrollDirection === "up" && scrollY > 0)
  const reverseAnimation = scrollDirection === "up" && !isInView

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section ref={ref} className="py-32 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={shouldAnimate && !reverseAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, letterSpacing: "0.5em", scale: 0.8 }}
            animate={
              shouldAnimate && !reverseAnimation
                ? { opacity: 1, letterSpacing: "0.1em", scale: 1 }
                : { opacity: 0, letterSpacing: "0.5em", scale: 0.8 }
            }
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold text-foreground mb-4"
          >
            Let's Connect
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={shouldAnimate && !reverseAnimation ? { width: "200px" } : { width: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px bg-primary mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={shouldAnimate && !reverseAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-xl text-card-foreground"
          >
            Ready to build something extraordinary together?
          </motion.p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 50, rotateX: -10 }}
          animate={
            shouldAnimate && !reverseAnimation ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 50, rotateX: -10 }
          }
          transition={{ duration: 0.8, delay: 0.9 }}
          className="space-y-8"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.1 }}
            >
              <label htmlFor="name" className="block text-foreground font-semibold mb-3">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-4 bg-input border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground placeholder-muted-foreground"
                placeholder="Your name"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <label htmlFor="email" className="block text-foreground font-semibold mb-3">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-4 bg-input border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground placeholder-muted-foreground"
                placeholder="your.email@example.com"
                required
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 1.3 }}
          >
            <label htmlFor="message" className="block text-foreground font-semibold mb-3">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className="w-full px-4 py-4 bg-input border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground placeholder-muted-foreground resize-none"
              placeholder="Tell me about your project..."
              required
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="text-center"
          >
            <Button
              type="submit"
              size="lg"
              className="px-12 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
            >
              Send Message
            </Button>
          </motion.div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={shouldAnimate && !reverseAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mt-16 text-center"
        >
          <div className="flex justify-center space-x-8">
            <motion.a
              href="#"
              whileHover={{ scale: 1.1, color: "oklch(0.647 0.118 85.87)", rotateY: 10 }}
              className="text-card-foreground hover:text-primary transition-colors text-lg font-semibold"
            >
              LinkedIn
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.1, color: "oklch(0.647 0.118 85.87)", rotateY: 10 }}
              className="text-card-foreground hover:text-primary transition-colors text-lg font-semibold"
            >
              GitHub
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.1, color: "oklch(0.647 0.118 85.87)", rotateY: 10 }}
              className="text-card-foreground hover:text-primary transition-colors text-lg font-semibold"
            >
              Twitter
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
