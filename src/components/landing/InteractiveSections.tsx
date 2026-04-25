"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { fadeUp, stagger } from "@/lib/motion"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Layers, Zap, Mic2, Moon, BarChart3, Users, Sparkles } from "lucide-react"

export function FeaturesBento() {
  return (
    <section id="features" className="py-32 container mx-auto px-6">
      <motion.div 
        className="max-w-3xl mb-20 text-center mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
      >
        <motion.span variants={fadeUp} className="text-eyebrow mb-4 block">FEATURES</motion.span>
        <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-gradient">
          Built for businesses that take reputation seriously
        </motion.h2>
      </motion.div>

      <div className="grid grid-cols-12 gap-6 auto-rows-[240px]">
        {/* LARGE CARD */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="col-span-12 md:col-span-8 p-8 rounded-xl bg-[#0F0F1A] border border-white/5 relative overflow-hidden group transition-all hover:border-primary/40"
        >
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform">
                <Layers size={20} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">All platforms, one inbox</h3>
              <p className="text-muted-foreground max-w-sm">
                Connect all your review platforms and manage everything in one place. No tab-switching.
              </p>
            </div>
            {/* Visual */}
            <div className="absolute right-[-20px] bottom-[-20px] w-[300px] h-[200px] bg-white/[0.02] border border-white/5 rounded-tl-xl p-4 hidden md:block">
               <div className="space-y-3">
                 {[1,2,3].map(j => (
                   <div key={j} className="h-10 bg-white/5 rounded flex items-center px-3 justify-between">
                     <div className="flex gap-2">
                       <div className="w-4 h-4 rounded-full bg-primary/40" />
                       <div className="w-20 h-2 bg-white/10 rounded" />
                     </div>
                     <div className="w-8 h-2 bg-white/10 rounded" />
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </motion.div>

        {/* SMALL CARD */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="col-span-12 md:col-span-4 p-8 rounded-xl bg-[#0F0F1A] border border-white/5 group transition-all hover:border-primary/40 text-center flex flex-col items-center justify-center"
        >
          <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
            <Zap size={20} />
          </div>
          <div className="text-4xl font-black text-gradient mb-2">4.2s</div>
          <p className="text-sm font-medium text-[#475569]">Average time from new review to AI draft</p>
        </motion.div>

        {/* SMALL CARD 2 */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="col-span-12 md:col-span-4 p-8 rounded-xl bg-[#0F0F1A] border border-white/5 group transition-all hover:border-primary/40"
        >
           <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-500 mb-6 group-hover:scale-110 transition-transform">
            <Mic2 size={20} />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Sounds like you</h3>
          <p className="text-sm text-[#475569]">Tone selector pill group: Professional / Friendly / Formal</p>
        </motion.div>

        {/* MEDIUM CARD */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="col-span-12 md:col-span-8 p-8 rounded-xl bg-[#0F0F1A] border border-white/5 group transition-all hover:border-primary/40 overflow-hidden relative"
        >
          <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-500 mb-6 group-hover:scale-110 transition-transform">
            <Moon size={20} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Works while you sleep</h3>
          <p className="text-sm text-[#475569] max-w-xs">Auto-publish optional. Approval workflow built-in.</p>
          <div className="absolute right-0 top-0 h-full w-[40%] bg-gradient-to-l from-primary/5 to-transparent flex items-center justify-end p-8 hidden md:flex">
             <div className="space-y-2 text-right">
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">11:00 PM Review</div>
                <div className="text-[10px] text-primary uppercase tracking-widest font-bold">11:00:04 Draft ready</div>
             </div>
          </div>
        </motion.div>

        {/* BOTTOM ROW SMALLS */}
         <motion.div 
          whileHover={{ y: -4 }}
          className="col-span-12 md:col-span-4 p-8 rounded-xl bg-[#0F0F1A] border border-white/5 group transition-all hover:border-primary/40"
        >
          <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-500 mb-6 group-hover:scale-110 transition-transform">
            <BarChart3 size={20} />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Sentiment detection</h3>
          <div className="flex gap-2 mt-4">
            <span className="px-2 py-1 rounded bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-wider">Positive</span>
            <span className="px-2 py-1 rounded bg-red-500/10 text-red-500 text-[10px] font-bold uppercase tracking-wider">Critical</span>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -4 }}
          className="col-span-12 md:col-span-8 p-8 rounded-xl bg-[#0F0F1A] border border-white/5 group transition-all hover:border-primary/40 flex items-center justify-between"
        >
           <div>
             <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center text-violet-500 mb-6 group-hover:scale-110 transition-transform">
              <Users size={20} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Team ready</h3>
            <p className="text-sm text-[#475569]">Invite your manager to approve before publishing</p>
           </div>
           
           <div className="flex -space-x-3">
             <div className="w-12 h-12 rounded-full border-2 border-[#0F0F1A] bg-primary flex items-center justify-center text-xs font-bold">SK</div>
             <div className="w-12 h-12 rounded-full border-2 border-[#0F0F1A] bg-indigo-500 flex items-center justify-center text-xs font-bold">JT</div>
             <div className="w-12 h-12 rounded-full border-2 border-[#0F0F1A] bg-violet-400 flex items-center justify-center text-xs font-bold">MB</div>
           </div>
        </motion.div>
      </div>
    </section>
  )
}

export function LiveDemo() {
  const [review, setReview] = React.useState("The waiting time was too long and the receptionist wasn't very friendly. The doctor was great though.")
  const [tone, setTone] = React.useState("professional")
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [output, setOutput] = React.useState("")

  const generateReply = () => {
    setIsGenerating(true)
    setOutput("")
    
    setTimeout(() => {
      setIsGenerating(false)
      const mockReplies: Record<string, string> = {
        professional: "Dear reviewer, we sincerely apologize for the wait time and your experience at reception. We are glad you appreciated our doctor. We will address this internally.",
        friendly: "Hey! So sorry to hear about the wait and the chilly reception. We're super happy you liked the doc, though! We'll work on making things smoother next time.",
        formal: "Management acknowledges your feedback regarding service delays and staff interactions. We are pleased our medical staff met expectations. Corrective measures will be implemented."
      }
      
      let i = 0
      const text = mockReplies[tone]
      const interval = setInterval(() => {
        setOutput(text.slice(0, i))
        i++
        if (i > text.length) clearInterval(interval)
      }, 30)
    }, 1500)
  }

  return (
    <section id="demo" className="py-32 bg-[#080810] noise-overlay relative">
       <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <span className="text-eyebrow mb-4 block">TRY IT</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-gradient">See the AI in action</h2>
          <p className="text-[#94A3B8]">Experience how ReplyIQ crafts the perfect response in seconds.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Paste a review</label>
              <Textarea 
                value={review}
                onChange={(e) => setReview(e.target.value)}
                className="bg-[#0F0F1A] border-white/5 focus:border-primary/40 h-32 resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Choose tone</label>
              <Tabs value={tone} onValueChange={setTone} className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-white/5 border border-white/5">
                  <TabsTrigger value="professional" className="text-xs data-[state=active]:bg-primary">Professional</TabsTrigger>
                  <TabsTrigger value="friendly" className="text-xs data-[state=active]:bg-primary">Friendly</TabsTrigger>
                  <TabsTrigger value="formal" className="text-xs data-[state=active]:bg-primary">Formal</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <Button 
              onClick={generateReply}
              disabled={isGenerating}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold shimmer"
            >
              {isGenerating ? "Processing..." : "Generate reply"}
            </Button>
            <p className="text-[10px] text-center text-[#475569] italic">This is a preview — real ReplyIQ uses Claude AI</p>
          </div>

          <div className="bg-[#0F0F1A] border border-white/10 rounded-xl p-8 min-h-[300px] flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="text-primary"><Sparkles size={16} /></span>
                <span className="text-xs font-bold text-white uppercase tracking-widest">AI Generated Reply</span>
              </div>
              {output && <Button variant="ghost" size="sm" className="h-8 text-[10px] text-[#475569]">Copy</Button>}
            </div>
            
            <div className="flex-1 flex items-center justify-center">
              {isGenerating ? (
                <div className="space-y-4 w-full">
                  <div className="h-4 bg-white/5 rounded w-full animate-pulse" />
                  <div className="h-4 bg-white/5 rounded w-[90%] animate-pulse" />
                  <div className="h-4 bg-white/5 rounded w-[70%] animate-pulse" />
                </div>
              ) : output ? (
                <p className="text-white text-lg leading-relaxed">{output}</p>
              ) : (
                <p className="text-[#475569] text-center italic">Generated reply will appear here...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
