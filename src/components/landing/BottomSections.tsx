"use client"

import * as React from "react"
import { motion, AnimatePresence, useScroll, useTransform, Variants } from "framer-motion"
import { fadeUp, stagger } from "@/lib/motion"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Check, Mail, Globe } from "lucide-react"

const TwitterIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
)

const LinkedinIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
)

const GithubIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-4.51-2-7-2" /></svg>
)
import { cn } from "@/lib/utils"

// --- TESTIMONIALS ---

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
  }
}

const gridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 48, scale: 0.97, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
  }
}

const avatarVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1], delay: 0.3 }
  }
}

const starVariants: Variants = {
  hidden: { opacity: 0, scale: 0, rotate: -15 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
      delay: 0.4 + (i * 0.05)
    }
  })
}

const quoteMarkVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: 0.1 }
  }
}

function TestimonialCard({ t, className, style }: { t: any, className?: string, style?: any }) {
  const [isHovered, setIsHovered] = React.useState(false)

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{
        y: -6,
        scale: 1.015,
        borderColor: "rgba(124,58,237,0.35)",
        transition: { duration: 0.2, ease: "easeOut" }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={cn(
        "relative p-8 rounded-xl bg-[#0F0F1A] border border-white/5 flex flex-col transition-[border-color] duration-200 ease-in-out overflow-hidden group mb-6",
        className
      )}
      style={style}
    >
      {/* Hover Glow Pulse */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        style={{
          background: "radial-gradient(ellipse at center, rgba(124,58,237,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Decorative Quote Mark */}
      <motion.span
        variants={quoteMarkVariants}
        className="absolute top-[12px] left-[16px] text-[#7C3AED] opacity-[0.12] pointer-events-none pointer-events-none"
        style={{ fontSize: "72px", fontFamily: "Georgia, serif" }}
      >
        &ldquo;
      </motion.span>

      <div className="flex gap-1 mb-4 relative z-10">
        {[...Array(t.stars)].map((_, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={starVariants}
            className="block"
          >
            <svg className="w-4 h-4 text-yellow-500 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          </motion.span>
        ))}
      </div>

      <p className="text-lg text-white mb-6 leading-relaxed relative z-10 italic">&ldquo;{t.quote}&rdquo;</p>

      <div className="flex items-center gap-4 mt-auto relative z-10">
        <motion.div
          variants={avatarVariants}
          className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]"
        >
          {t.author.split(' ')[0][0]}{t.author.split(' ')[1]?.[0] || ''}
        </motion.div>
        <div>
          <div className="text-sm font-bold text-white">— {t.author}</div>
          <div className="text-xs text-[#475569]">{t.role}</div>
        </div>
      </div>
    </motion.div>
  )
}

export function Testimonials() {
  const testimonials = [
    {
      stars: 5,
      quote: "Our Google rating went from 4.1 to 4.8 stars in just 3 months. We went from replying to 10% of reviews to 100%. The AI replies sound exactly like our practice — warm, professional, genuine.",
      author: "Sarah K.",
      role: "Practice Manager · Smile Dental Clinic"
    },
    {
      stars: 5,
      quote: "I used to spend Sunday evenings replying to reviews. Now ReplyIQ handles everything while I sleep.",
      author: "James T.",
      role: "Owner · PhysioPlus"
    },
    {
      stars: 5,
      quote: "Guests assume I write every reply personally. The AI nails our hotel's tone perfectly.",
      author: "Nadia R.",
      role: "General Manager · Grand View Hotel"
    },
    {
      stars: 5,
      quote: "We manage 6 restaurant locations. ReplyIQ saves us at least 8 hours every single week. The ROI is insane.",
      author: "Marcus B.",
      role: "Operations Director · Urban Eats Group"
    },
    {
      stars: 5,
      quote: "Setup took 4 minutes. First draft came through 2 minutes after our next Google review. Unreal.",
      author: "Priya S.",
      role: "Founder · Glow Beauty Studio"
    }
  ]

  return (
    <section id="testimonials" className="py-32 bg-[#080810] overflow-hidden">
      <motion.div
        className="text-center mb-16 container mx-auto px-6"
        variants={headingVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        <span className="text-eyebrow mb-4 block">WHAT CUSTOMERS SAY</span>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gradient">Real results from real businesses</h2>
      </motion.div>

      <div className="flex overflow-hidden group relative">
        {/* Fades for smooth edge transition */}
        <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-[#080810] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-[#080810] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee-slow whitespace-nowrap gap-6 py-10 px-6">
          {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard
              key={i}
              t={t}
              className="w-[400px] flex-shrink-0 whitespace-normal mb-0 scale-95 group-hover:scale-100 transition-transform duration-500"
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee-slow {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333333%); }
        }
        .animate-marquee-slow {
          animation: marquee-slow 60s linear infinite;
        }
        .animate-marquee-slow:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}

// --- PRICING ---
export function Pricing() {
  const [isAnnual, setIsAnnual] = React.useState(false)

  const plans = [
    {
      name: "Starter",
      price: isAnnual ? "7" : "9",
      desc: "For solo operators",
      features: [
        "1 location", "50 AI replies/mo", "Google Reviews", "Review monitoring", "AI reply drafts", "Approve before publish", "Email notifications"
      ],
      cta: "Get started",
      featured: false
    },
    {
      name: "Growth",
      price: isAnnual ? "13" : "17",
      desc: "For growing businesses",
      features: [
        "3 locations", "Unlimited replies", "All platforms", "Everything in Starter", "Yelp + Tripadvisor", "Tone customisation", "Slack + email alerts", "Priority support"
      ],
      cta: "Start free trial",
      featured: true,
      badge: "Most popular"
    },
    {
      name: "Agency",
      price: isAnnual ? "29" : "39",
      desc: "For agencies & franchises",
      features: [
        "10 locations", "White-label", "API access", "Everything in Growth", "White-label dashboard", "Client reporting exports", "REST API access", "Dedicated onboarding"
      ],
      cta: "Contact sales",
      featured: false
    }
  ]

  return (
    <section id="pricing" className="py-32 bg-[#0A0A16]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-eyebrow mb-4 block">PRICING</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8 text-gradient">Start free. Scale as you grow.</h2>

          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={cn("text-sm font-medium", !isAnnual ? "text-white" : "text-[#475569]")}>Monthly</span>
            <Switch checked={isAnnual} onCheckedChange={setIsAnnual} className="data-[state=checked]:bg-primary" />
            <span className={cn("text-sm font-medium flex items-center gap-2", isAnnual ? "text-white" : "text-[#475569]")}>
              Annual
              <AnimatePresence>
                {isAnnual && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-[10px] font-bold"
                  >
                    SAVE 20%
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className={cn(
                "p-8 rounded-xl bg-[#0F0F1A] border relative flex flex-col",
                plan.featured ? "border-primary/40 shadow-2xl shadow-primary/10" : "border-white/5"
              )}
            >
              {plan.badge && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-primary text-white text-[10px] font-bold uppercase tracking-widest">
                  {plan.badge}
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-[#475569] mb-4">{plan.desc}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">${plan.price}</span>
                  <span className="text-muted-foreground text-sm">/mo</span>
                </div>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <Check size={16} className="text-primary mt-1" />
                    <span className="text-sm text-[#94A3B8]">{f}</span>
                  </div>
                ))}
              </div>

              <Button
                variant={plan.featured ? "default" : "outline"}
                className={cn(
                  "w-full h-12 rounded-lg font-bold text-sm transition-all",
                  plan.featured ? "bg-primary hover:bg-primary/90 text-white shimmer hover:scale-[1.02]" : "border-white/10 hover:bg-white/5 text-white"
                )}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12 text-sm text-[#475569]">
          <p className="mb-2">All plans include a 14-day free trial. No credit card required.</p>
          <a href="#" className="text-primary hover:underline font-medium">Questions? Talk to us →</a>
        </div>
      </div>
    </section>
  )
}

// --- FAQ ---
export function FAQ() {
  const faqs = [
    { q: "Does the AI actually sound like my business?", a: "Yes — you set your tone (Professional, Friendly, or Formal) and add custom instructions like 'always mention our free parking'. The AI follows them consistently across every reply." },
    { q: "Which platforms do you support?", a: "Google Business Profile, Yelp, and Tripadvisor. Facebook and Booking.com coming Q2 2025." },
    { q: "Can I edit the reply before it publishes?", a: "Always. Every reply goes into a draft queue for your approval. You can also enable auto-publish for 4 and 5-star reviews." },
    { q: "What happens with negative reviews?", a: "ReplyIQ flags low-rated reviews (1–2 stars) with a 'Critical' badge and never auto-publishes them. You always review these manually." },
    { q: "Is there a free trial?", a: "Yes — 14 days free on any plan. No credit card needed." },
    { q: "Can I manage multiple locations?", a: "Yes. Growth plan covers 3, Agency covers 10. Need more? Contact us for custom pricing." },
    { q: "How does billing work?", a: "Monthly or annual via Stripe. Cancel anytime — no lock-in." }
  ]

  return (
    <section id="faq" className="py-32 container mx-auto px-6 max-w-3xl">
      <div className="text-center mb-16">
        <span className="text-eyebrow mb-4 block">FAQ</span>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gradient">Common questions</h2>
      </div>

      <Accordion className="space-y-4">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-white/5">
            <AccordionTrigger className="text-left text-white hover:text-primary transition-colors text-lg font-bold">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-[#94A3B8] leading-relaxed text-base pt-4">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}

// --- FINAL CTA ---
export function FinalCTA() {
  return (
    <section className="py-32 container mx-auto px-6">
      <div className="relative p-12 md:p-24 rounded-3xl bg-[#0F0F1A] border border-white/5 overflow-hidden text-center">
        {/* Radial Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.1),transparent)]" />

        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Start replying to every review today.</h2>
          <p className="text-lg md:text-xl text-[#94A3B8] max-w-2xl mx-auto mb-10">
            Join 1,200+ businesses. 14-day free trial. No credit card.
          </p>
          <Button size="lg" className="h-16 px-12 rounded-full bg-primary hover:bg-primary/90 text-white font-bold text-lg shimmer hover:scale-105 transition-transform">
            Get started for free →
          </Button>
          <div className="mt-8 text-sm text-[#475569]">Setup takes 4 minutes.</div>
        </div>
      </div>
    </section>
  )
}

// --- FOOTER ---
export function Footer() {
  const links = [
    { title: "Product", items: ["Features", "Pricing", "Integrations", "API"] },
    { title: "Company", items: ["About", "Careers", "Blog", "Contact"] },
    { title: "Resources", items: ["Documentation", "Help Center", "Community", "Guides"] },
   
  ]


  return (
    <footer className="pt-32 pb-20 border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-32">
          <div className="col-span-2">
            <div className="inline-flex items-center gap-3 mb-8 p-2.5 px-5 rounded-xl border border-primary/20 bg-primary/5 backdrop-blur-md hover:border-primary/40 transition-all group cursor-default shadow-[0_0_20px_rgba(124,58,237,0.05)] hover:shadow-[0_0_30px_rgba(124,58,237,0.15)]">
              <div className="w-8 h-8 bg-primary rounded-tr-lg rounded-bl-sm rounded-tl-sm rounded-br-sm flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 shadow-[0_0_15px_rgba(124,58,237,0.5)]">
                <div className="w-4 h-4 border-2 border-white/40 rounded-sm" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">ReplyIQ</span>
            </div>
            <p className="text-[#475569] max-w-xs leading-relaxed mb-8">
              Premium AI-powered review management for businesses that care about their reputation.
            </p>
            <div className="flex gap-3">
              {[TwitterIcon, LinkedinIcon, GithubIcon].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#475569] hover:text-white transition-all transform hover:-translate-y-1">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {links.map((group, i) => (
            <div key={i}>
              <h4 className="text-[#FAFAFA] font-bold mb-6 text-sm uppercase tracking-widest">{group.title}</h4>
              <ul className="space-y-4">
                {group.items.map((item, j) => (
                  <li key={j}>
                    <a href="#" className="text-[#475569] hover:text-primary transition-colors text-sm font-medium">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal Row (Horizontal) */}
        {/* <div className="mb-20 px-2">
          <h4 className="text-[#FAFAFA] font-bold mb-6 text-sm uppercase tracking-widest opacity-40">Legal</h4>
          <div className="flex flex-wrap gap-x-12 gap-y-4">
            {legalLinks.map((item, i) => (
              <a key={i} href="#" className="text-[#475569] hover:text-primary transition-all text-sm font-medium whitespace-nowrap hover:translate-x-1 inline-block">
                {item}
              </a>
            ))}
          </div>
        </div> */}

        {/* Large Watermark */}
        <div className="relative py-20 flex items-center justify-center overflow-hidden pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-[clamp(60px,16vw,200px)] font-black leading-none whitespace-nowrap tracking-tighter"
            style={{
              WebkitTextStroke: "1px rgba(255,255,255,0.04)",
              color: "transparent",
              textTransform: "uppercase"
            }}
          >
            ReplyIQ AI
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 -mx-6 px-6 py-10 bg-[#130E26] border-t border-primary/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[13px] text-[#475569] font-medium transition-colors hover:text-[#94A3B8]">
            © 2025 SEBS (PVT) LTD. All rights reserved.
          </div>
          <div className="flex gap-8 text-[13px] font-medium text-[#475569]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
