"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { fadeUp, stagger } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { 
  Link, 
  Bell, 
  Sparkles, 
  Send, 
  CheckCircle2, 
  BarChart2,
  Stethoscope, 
  Activity, 
  Bed, 
  Utensils, 
  Scissors, 
  Wrench, 
  Scale, 
  Dumbbell,
  Home as HomeIcon,
  Cpu,
  ShoppingBag
} from "lucide-react"

export function LogoMarquee() {
  const logos = ["Google", "Yelp", "Tripadvisor", "Facebook", "Trustpilot"]

  return (
    <section className="border-y border-white/10 bg-[#080810] py-6">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-4 text-center text-sm text-slate-400">
          Connect reviews from the platforms your customers already use
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {logos.map((logo) => (
            <div
              key={logo}
              className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm font-semibold text-slate-300"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function IndustrySolutions() {
  const industries = [
    { 
      name: "Medical & Dental", 
      icon: Stethoscope, 
      desc: "HIPAA-aligned drafting that maintains professional patient-provider boundaries while enhancing trust.",
      metric: "98% accuracy" 
    },
    { 
      name: "Hospitality & Hotels", 
      icon: Bed, 
      desc: "Multilingual support to engage international travelers and manage multi-platform OTA reviews instantly.",
      metric: "4.8 avg rating" 
    },
    { 
      name: "Restaurants & Bars", 
      icon: Utensils, 
      desc: "Quickly acknowledge foodie feedback and local regulars to build a community of repeat customers.",
      metric: "+24% loyalty" 
    },
    { 
      name: "Beauty & Wellness", 
      icon: Scissors, 
      desc: "Warm, personalized engagement that reflects the high level of care you provide in every appointment.",
      metric: "Fastest growth" 
    },
    { 
      name: "Professional Services", 
      icon: Scale, 
      desc: "Formal, authoritative replies for law firms and consultancies that project confidence and expertise.",
      metric: "SOC2 Secure" 
    },
    { 
      name: "Automotive & Retail", 
      icon: Wrench, 
      desc: "Clear, transparent communication for service centers and stores to validate technical service quality.",
      metric: "Max trust" 
    },
    { 
      name: "Real Estate & Property", 
      icon: HomeIcon, 
      desc: "Build buyer trust and showcase property management excellence with automated agent follow-ups and review sync.",
      metric: "Top Rated" 
    },
    { 
      name: "SaaS & Technology", 
      icon: Cpu, 
      desc: "Manage global product feedback and feature requests with intelligent, technical response drafting and bug alerts.",
      metric: "API First" 
    },
    { 
      name: "E-commerce & Brands", 
      icon: ShoppingBag, 
      desc: "Boost conversion rates by actively engaging with product reviews and cross-platform customer satisfaction signals.",
      metric: "+15% Sales" 
    }
  ]

  return (
    <section className="py-32 container mx-auto px-6">
       <div className="text-center mb-20">
         <motion.span 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="text-eyebrow mb-4 block"
         >
           TRUSTED NATIONWIDE
         </motion.span>
         <motion.h2 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           className="text-4xl md:text-5xl font-black text-white tracking-tighter"
         >
           Loved by <span className="text-gradient">Local Businesses</span>
         </motion.h2>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {industries.map((ind, i) => (
           <motion.div 
             key={i}
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
             variants={fadeUp}
             className="p-8 rounded-3xl bg-[#0F0F1A] border border-white/5 hover:border-primary/30 transition-all group relative overflow-hidden"
           >
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] -mr-16 -mt-16 group-hover:bg-primary/10 transition-all" />
             
             <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
               <ind.icon size={24} />
             </div>
             
             <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{ind.name}</h3>
             <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
               {ind.desc}
             </p>
             
             <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{ind.metric}</span>
                <div className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1">
                  <Activity size={14} className="text-primary/40" />
                </div>
             </div>
           </motion.div>
         ))}
       </div>
    </section>
  )
}

// --- PROBLEM SECTION ---
export function Problem() {
  const stats = [
    { value: "67%", label: "reviews go unanswered", sub: "Most businesses miss the mark." },
    { value: "40%", label: "check replies first", sub: "Customers value engagement." },
    { value: "2hrs", label: "spent per week", sub: "Time you could spend elsewhere." }
  ]

  return (
    <section className="py-32 container mx-auto px-6">
      <motion.div 
        className="max-w-3xl mx-auto text-center mb-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={stagger}
      >
        <motion.span variants={fadeUp} className="text-eyebrow mb-4 block">THE PROBLEM</motion.span>
        <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-gradient">
          67% of reviews never get a reply.
        </motion.h2>
        <motion.p variants={fadeUp} className="text-lg text-muted-foreground">
          Every unanswered review is a missed conversion. Customers choose
          businesses that engage. You're losing them silently.
        </motion.p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="p-8 rounded-xl bg-[#0F0F1A] border border-white/5 group hover:border-primary/20 transition-all hover:-translate-y-1"
          >
            <div className="text-5xl font-black text-gradient mb-4">{stat.value}</div>
            <div className="text-lg font-bold text-white mb-2">{stat.label}</div>
            <div className="text-sm text-[#475569]">{stat.sub}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function HowItWorks() {
  const steps = [
    {
      title: "Connect & Monitor",
      icon: <Link className="w-5 h-5" />,
      desc: "Connect your Google, Yelp, and Tripadvisor accounts in one click. ReplyIQ starts scanning for new reviews immediately, 24/7.",
      visual: (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.1),transparent)]" />
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.5, 0.8, 0.5] 
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-48 h-48 border border-primary/20 rounded-full flex items-center justify-center"
          >
            <div className="w-32 h-32 border border-primary/40 rounded-full flex items-center justify-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(124,58,237,0.5)]">
                <Bell className="text-white animate-bounce" size={32} />
              </div>
            </div>
          </motion.div>
          {/* Signal Orbs */}
          {[0, 120, 240].map((deg) => (
            <motion.div
              key={deg}
              animate={{ 
                x: [Math.cos(deg) * 60, Math.cos(deg) * 100],
                y: [Math.sin(deg) * 60, Math.sin(deg) * 100],
                opacity: [1, 0]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute w-2 h-2 bg-primary rounded-full"
            />
          ))}
        </div>
      )
    },
    {
      title: "AI Analysis",
      icon: <BarChart2 className="w-5 h-5" />,
      desc: "Our AI instantly reads the review, identifies the customer's sentiment, and flags critical issues that need your attention.",
      visual: (
        <div className="w-full max-w-[280px] space-y-4">
           <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 relative overflow-hidden">
              <div className="flex justify-between items-center mb-3">
                 <div className="h-2 w-24 bg-white/10 rounded" />
                 <div className="px-2 py-0.5 rounded bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-widest">Positive</div>
              </div>
              <div className="space-y-2">
                 <div className="h-1.5 w-full bg-white/5 rounded" />
                 <div className="h-1.5 w-[90%] bg-white/5 rounded" />
                 <div className="h-1.5 w-[40%] bg-white/5 rounded" />
              </div>
              <motion.div 
                initial={{ x: "-100%" }}
                whileInView={{ x: "100%" }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
              />
           </div>
           <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 opacity-50 blur-[0.5px]">
              <div className="flex justify-between items-center mb-3">
                 <div className="h-2 w-20 bg-white/10 rounded" />
                 <div className="px-2 py-0.5 rounded bg-red-500/10 text-red-500 text-[10px] font-bold uppercase tracking-widest">Critical</div>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded" />
           </div>
        </div>
      )
    },
    {
      title: "Smart Drafting",
      icon: <Sparkles className="w-5 h-5" />,
      desc: "ReplyIQ generates a personalized, professional response in your brand voice. No generic templates, ever.",
      visual: (
        <div className="relative w-full max-w-[300px] p-6 rounded-2xl bg-primary/5 border border-primary/20 overflow-hidden">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={14} className="text-primary" />
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest leading-none">Drafting with Claude 3.5</span>
          </div>
          <div className="space-y-2">
            {[1, 2, 3].map(i => (
              <motion.div 
                key={i}
                initial={{ width: 0 }}
                whileInView={{ width: i === 3 ? "60%" : "100%" }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="h-2 bg-white/10 rounded"
              />
            ))}
          </div>
          <motion.div
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0.8, 1.2, 0.8]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary/20 blur-2xl rounded-full"
          />
        </div>
      )
    },
    {
      title: "Approve & Publish",
      icon: <Send className="w-5 h-5" />,
      desc: "Review the draft in your dashboard and publish with one click. Or, trust the AI to handle 5-star reviews automatically.",
      visual: (
        <div className="flex flex-col items-center gap-6">
           <div className="flex gap-4">
              <Button size="sm" variant="outline" className="h-8 text-[10px] uppercase font-bold border-white/10">Edit</Button>
              <Button size="sm" className="h-8 text-[10px] uppercase font-bold bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/20">
                 Publish Now
              </Button>
           </div>
           <motion.div 
             initial={{ scale: 0 }}
             whileInView={{ scale: 1 }}
             transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.5 }}
             className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500"
           >
              <CheckCircle2 size={32} />
           </motion.div>
        </div>
      )
    }
  ]

  return (
    <section id="how-it-works" className="py-32 bg-[#0A0A16] relative overflow-hidden">
      {/* Decorative Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-32">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-eyebrow mb-4 block"
          >
            THE WORKFLOW
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black tracking-tight text-gradient max-w-3xl mx-auto"
          >
            Zero friction review management
          </motion.h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Central Connecting Beam */}
          <div className="absolute left-[50%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden lg:block" />
          
          <div className="space-y-32 lg:space-y-64">
            {steps.map((step, i) => {
              const isEven = i % 2 === 1
              return (
                <div key={i} className={cn(
                  "flex flex-col lg:flex-row items-center gap-12 lg:gap-32",
                  isEven && "lg:flex-row-reverse"
                )}>
                  {/* Content */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="flex-1 text-center lg:text-left"
                  >
                    <div className={cn(
                      "flex items-center gap-4 mb-6 justify-center lg:justify-start",
                      isEven && "lg:justify-end"
                    )}>
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-[0_0_15px_rgba(124,58,237,0.1)]">
                         {step.icon}
                      </div>
                      <span className="text-primary font-black uppercase tracking-widest text-sm">Step 0{i + 1}</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-lg text-[#94A3B8] leading-relaxed max-w-lg mb-8 mx-auto lg:mx-0">
                      {step.desc}
                    </p>
                  </motion.div>

                  {/* Visual Connector Orb (Mobile only/Central) */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#080810] border-2 border-primary z-10 shadow-[0_0_15px_rgba(124,58,237,0.5)]" />

                  {/* Visual Area */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50, scale: 0.9 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                    className="flex-1 w-full aspect-square lg:aspect-video rounded-3xl bg-[#0F0F1A] border border-white/5 flex items-center justify-center shadow-2xl relative group overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    {step.visual}
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
