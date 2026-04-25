"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { fadeUp, stagger } from "@/lib/motion"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const HERO_REVIEWS = [
  "Incredible experience at Smile Dental...",
  "The physiotherapists here are top-notch...",
  "Beautiful views and very clean rooms...",
]

export function Hero() {
  const [reviewIndex, setReviewIndex] = React.useState(0)
  const [displayText, setDisplayText] = React.useState("")
  const [isTyping, setIsTyping] = React.useState(true)
  const [showCheck, setShowCheck] = React.useState(false)

  const { scrollYProgress } = useScroll()
  const scaleProgress = useTransform(scrollYProgress, [0, 0.2], [1, 0.95])
  const opacityProgress = useTransform(scrollYProgress, [0, 0.2], [1, 0])

  // Typewriter effect
  React.useEffect(() => {
    let timeout: NodeJS.Timeout
    const currentReview = HERO_REVIEWS[reviewIndex]

    if (isTyping) {
      if (displayText.length < currentReview.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentReview.slice(0, displayText.length + 1))
        }, 45)
      } else {
        setIsTyping(false)
        setShowCheck(true)
        timeout = setTimeout(() => {
          setShowCheck(false)
          timeout = setTimeout(() => {
            setDisplayText("")
            setIsTyping(true)
            setReviewIndex((prev) => (prev + 1) % HERO_REVIEWS.length)
          }, 1000)
        }, 3000)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayText, isTyping, reviewIndex])

  return (
    <section className="relative min-height-[100vh] flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden noise-overlay">
      {/* Floating Orbs */}
      <motion.div
        animate={{ 
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary/15 blur-[80px] pointer-events-none"
      />
      <motion.div
        animate={{ 
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-5%] right-[-5%] w-[400px] h-[400px] rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none"
      />
      <motion.div
        animate={{ 
          x: [30, 0, 30],
          y: [30, 0, 30],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[10%] left-[50%] translate-x-[-50%] w-[300px] h-[300px] rounded-full bg-purple-500/08 blur-[80px] pointer-events-none"
      />

      {/* Content */}
      <motion.div 
        className="container max-w-4xl mx-auto px-6 text-center relative z-10"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-8">
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-eyebrow">✦ Trusted by 1,200+ businesses</span>
        </motion.div>

        <motion.h1 variants={fadeUp} className="text-[clamp(52px,6vw,88px)] leading-[0.95] font-black tracking-[-0.05em] mb-8 text-gradient">
          Your reviews,<br />
          replied to.<br />
          Automatically.
        </motion.h1>

        <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Stop ignoring your customers. ReplyIQ monitors Google, Yelp, and
          Tripadvisor — and publishes AI replies in your brand voice.
          Hands-free.
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
          <Link href="/login?signup=true">
            <Button size="lg" className="h-[52px] px-8 rounded-full bg-gradient-to-r from-primary to-indigo-600 hover:scale-[1.02] active:scale-[0.98] transition-transform text-white font-bold group shimmer">
              Start for free
              <motion.span 
                animate={{ x: [0, 5, 0] }} 
                transition={{ duration: 1.5, repeat: Infinity }}
                className="ml-2"
              >
                →
              </motion.span>
            </Button>
          </Link>
          <Link href="#demo">
            <Button variant="link" className="text-[#94A3B8] hover:text-white transition-colors group relative">
              See it in action
              <div className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all group-hover:w-full" />
            </Button>
          </Link>
        </motion.div>

        <motion.div variants={fadeUp} className="text-[13px] text-[#475569] flex items-center justify-center gap-2">
          <span>No credit card</span>
          <span className="opacity-40">·</span>
          <span>14-day trial</span>
          <span className="opacity-40">·</span>
          <span>Cancel anytime</span>
        </motion.div>
      </motion.div>

      {/* Beam Line */}
      <div className="w-full max-w-4xl mt-16 px-6 relative">
        <svg width="100%" height="1" viewBox="0 0 800 1" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0.5H800" stroke="url(#paint0_linear)" strokeOpacity="0.5" />
          <defs>
            <linearGradient id="paint0_linear" x1="0" y1="0.5" x2="800" y2="0.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7C3AED" stopOpacity="0" />
              <stop offset="0.5" stopColor="#7C3AED" />
              <stop offset="1" stopColor="#7C3AED" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 w-40 h-px bg-gradient-to-r from-transparent via-[#7C3AED] to-transparent z-20"
        />
      </div>

      {/* Product Visual */}
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        style={{ scale: scaleProgress, opacity: opacityProgress }}
        className="mt-20 w-full max-w-[680px] px-4"
      >
        <div className="rounded-xl border border-white/10 bg-[#0F0F1A] overflow-hidden shadow-2xl relative">
          <div className="h-8 bg-white/5 border-b border-white/5 flex items-center px-4 gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          </div>
          
          <div className="p-6">
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className={cn("p-4 rounded-lg border border-white/5 bg-white/[0.02]", i > 1 && "opacity-40 blur-[1px]")}>
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        {i === 1 ? "JS" : i === 2 ? "AP" : "MR"}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">{i === 1 ? "John Smith" : i === 2 ? "Alice Parker" : "Mark Ross"}</div>
                        <div className="flex gap-0.5 mt-0.5">
                          {[1, 2, 3, 4, 5].map(star => (
                            <svg key={star} className="w-3 h-3 text-yellow-500 fill-current" viewBox="0 0 20 20">
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-[10px] text-muted-foreground">3 days ago</div>
                  </div>
                  
                  <p className="text-sm text-[#94A3B8] mb-4">
                    {i === 1 ? "Incredible experience at Smile Dental. The staff was incredibly professional and the treatment was painless. Highly recommend!" : "Default review text..."}
                  </p>

                  {i === 1 && (
                    <div className="pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-4 h-4 text-primary">✨</span>
                        <span className="text-[11px] font-bold text-primary uppercase tracking-widest">AI Reply Draft</span>
                      </div>
                      <div className="min-h-[40px] text-sm text-white bg-white/5 p-3 rounded border border-primary/20 relative group">
                        {displayText}
                        {isTyping && <span className="inline-block w-1.5 h-4 bg-primary ml-1 animate-pulse" />}
                        <AnimatePresence>
                          {showCheck && (
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0, opacity: 0 }}
                              className="absolute right-3 top-3 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                            >
                              <Check className="text-white" size={14} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                      <div className="flex justify-end mt-3">
                        <Button size="sm" className="bg-primary text-white text-xs h-8 px-4 rounded">Publish</Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0F0F1A] to-transparent pointer-events-none" />
        </div>
      </motion.div>
    </section>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-[60] origin-left"
      style={{ scaleX }}
    />
  )
}
