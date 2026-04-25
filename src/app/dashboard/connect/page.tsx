"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Globe, 
  ArrowRight, 
  CheckCircle2, 
  Search,
  Zap,
  ShieldCheck,
  LayoutGrid,
  ChevronRight,
  Sparkles
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { fadeUp, stagger } from "@/lib/motion"

const PLATFORMS = [
  {
    id: "google",
    name: "Google Business Profile",
    desc: "Sync business locations and manage Google reviews instantly.",
    icon: "https://www.google.com/s2/favicons?domain=google.com&sz=64",
    color: "bg-blue-500/10",
    textColor: "text-blue-500"
  },
  {
    id: "yelp",
    name: "Yelp Business",
    desc: "Monitor Yelp ratings and respond to local customers.",
    icon: "https://www.google.com/s2/favicons?domain=yelp.com&sz=64",
    color: "bg-red-500/10",
    textColor: "text-red-500"
  },
  {
    id: "tripadvisor",
    name: "Tripadvisor",
    desc: "Hospitality and travel review management automation.",
    icon: "https://www.google.com/s2/favicons?domain=tripadvisor.com&sz=64",
    color: "bg-green-500/10",
    textColor: "text-green-500"
  },
  {
    id: "facebook",
    name: "Facebook Pages",
    desc: "Automate replies for recommendations and page reviews.",
    icon: "https://www.google.com/s2/favicons?domain=facebook.com&sz=64",
    color: "bg-indigo-500/10",
    textColor: "text-indigo-500"
  },
  {
    id: "trustpilot",
    name: "Trustpilot",
    desc: "Sync global e-commerce reviews and TrustScore metrics in real-time.",
    icon: "https://www.google.com/s2/favicons?domain=trustpilot.com&sz=64",
    color: "bg-green-500/10",
    textColor: "text-green-500"
  },
  {
    id: "amazon",
    name: "Amazon Seller",
    desc: "Monitor product reviews and seller feedback from the Amazon marketplace.",
    icon: "https://www.google.com/s2/favicons?domain=amazon.com&sz=64",
    color: "bg-orange-500/10",
    textColor: "text-orange-500"
  },
  {
    id: "appstore",
    name: "Apple App Store",
    desc: "Automate responses to iOS app reviews and version feedback.",
    icon: "https://www.google.com/s2/favicons?domain=apple.com&sz=64",
    color: "bg-blue-400/10",
    textColor: "text-blue-400"
  },
  {
    id: "playstore",
    name: "Google Play Store",
    desc: "Track and reply to Android app reviews across all devices.",
    icon: "https://www.google.com/s2/favicons?domain=play.google.com&sz=64",
    color: "bg-emerald-500/10",
    textColor: "text-emerald-500"
  },
  {
    id: "glassdoor",
    name: "Glassdoor",
    desc: "Manage your employer brand and reply to employee feedback.",
    icon: "https://www.google.com/s2/favicons?domain=glassdoor.com&sz=64",
    color: "bg-teal-500/10",
    textColor: "text-teal-500"
  },
]

export default function ConnectPlatformsPage() {
  const [search, setSearch] = React.useState("")
  const [selected, setSelected] = React.useState<string | null>(null)

  const filtered = PLATFORMS.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-8 items-start mb-16">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-2xl"
        >
          <h1 className="text-4xl font-black text-white tracking-tighter mb-4">
            Connect Platforms
          </h1>
          <p className="text-sm text-[#94A3B8] leading-relaxed mb-8">
            ReplyIQ connects directly to official APIs to sync your reviews, ratings, and customer data in real-time. Choose a platform to begin.
          </p>
          
          <div className="relative group max-w-md">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#475569] group-focus-within:text-primary transition-colors" size={18} />
             <Input 
               placeholder="Search review platforms..." 
               className="h-12 pl-12 bg-white/[0.02] border-white/5 focus:border-primary/40 rounded-2xl text-white placeholder:text-[#475569]"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
             />
          </div>
        </motion.div>
      </div>

      {/* Platforms Grid */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
      >
        {filtered.map((p) => (
          <motion.div
            key={p.id}
            variants={fadeUp}
            whileHover={{ y: -5 }}
            onClick={() => setSelected(p.id)}
            className={cn(
              "p-8 rounded-3xl border transition-all cursor-pointer relative group overflow-hidden flex flex-col h-full",
              selected === p.id 
                ? "bg-primary/10 border-primary/50 shadow-2xl shadow-primary/10" 
                : "bg-[#0F0F1A] border-white/5 hover:border-primary/20"
            )}
          >
            {/* Active Indicator */}
            {selected === p.id && (
              <motion.div 
                layoutId="active-check"
                className="absolute top-4 right-4 text-primary"
              >
                <CheckCircle2 size={24} fill="currentColor" className="text-primary text-white" />
              </motion.div>
            )}

            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-sm p-3", p.color)}>
              <img src={p.icon} alt={p.name} className="w-full h-full object-contain" />
            </div>
            
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{p.name}</h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed mb-8 flex-1">
              {p.desc}
            </p>

            <Button 
               className={cn(
                 "w-full h-11 rounded-xl font-bold text-xs uppercase tracking-widest transition-all",
                 selected === p.id ? "bg-primary text-white" : "bg-white/5 text-white hover:bg-white/10"
               )}
            >
               Connect Now <ArrowRight size={14} className="ml-2" />
            </Button>
          </motion.div>
        ))}
      </motion.div>

      {/* Selection Footer */}
      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-[500px] z-[100] px-4"
          >
            <div className="bg-[#131326] border border-primary/30 rounded-3xl p-6 shadow-[0_30px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl flex items-center justify-between gap-6">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center p-2.5">
                    <img src={PLATFORMS.find(p => p.id === selected)?.icon} alt="" className="w-full h-full" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Continue Connection</h4>
                    <p className="text-[10px] text-[#475569] uppercase tracking-widest">Step 1 of 3: Authorization</p>
                  </div>
               </div>
               <Button className="bg-primary hover:bg-primary/90 text-white font-black px-6 h-12 rounded-xl shimmer shadow-lg shadow-primary/20">
                  Authenticate <ChevronRight size={18} className="ml-1" />
               </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
