"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Sparkles, 
  X, 
  Send, 
  MessageSquare, 
  Zap, 
  BarChart2, 
  Search,
  ThumbsUp,
  Brain
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function AIWidget() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [message, setMessage] = React.useState("")
  const [chat, setChat] = React.useState([
    { role: 'assistant', content: "Hi! I'm your ReplyIQ Assistant. How can I help you improve your brand's reputation today?" }
  ])

  const handleSend = () => {
    if (!message.trim()) return
    const newChat = [...chat, { role: 'user', content: message }]
    setChat(newChat)
    setMessage("")
    
    // Fake AI response
    setTimeout(() => {
      setChat(prev => [...prev, { 
        role: 'assistant', 
        content: "I've analyzed your latest 10 Google reviews. Your sentiment score has increased by 12%! Would you like me to draft replies for the 2 remaining neutral reviews?" 
      }])
    }, 1000)
  }

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[380px] h-[520px] bg-[#0F0F1A] border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-5 bg-primary/10 border-b border-white/5 flex items-center justify-between relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -mr-16 -mt-16 pointer-events-none" />
               <div className="flex items-center gap-3 relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-[0_0_15px_rgba(124,58,237,0.5)]">
                     <Brain size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">ReplyIQ AI</h3>
                    <div className="flex items-center gap-1.5">
                       <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                       <span className="text-[10px] font-bold text-green-400 uppercase tracking-widest">Active Insight Engine</span>
                    </div>
                  </div>
               </div>
               <button 
                 onClick={() => setIsOpen(false)}
                 className="text-[#475569] hover:text-white transition-colors"
               >
                 <X size={20} />
               </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 custom-scrollbar">
               {chat.map((m, i) => (
                 <motion.div
                   key={i}
                   initial={{ opacity: 0, x: m.role === 'user' ? 10 : -10 }}
                   animate={{ opacity: 1, x: 0 }}
                   className={cn(
                     "flex flex-col gap-2 max-w-[85%]",
                     m.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                   )}
                 >
                    <div className={cn(
                      "p-3.5 rounded-2xl text-sm leading-relaxed",
                      m.role === 'user' 
                        ? "bg-primary text-white rounded-tr-sm shadow-lg shadow-primary/10" 
                        : "bg-white/[0.04] text-[#94A3B8] border border-white/5 rounded-tl-sm"
                    )}>
                      {m.content}
                    </div>
                    <span className="text-[10px] font-bold text-[#475569] uppercase tracking-tighter">
                      {m.role === 'user' ? 'You' : 'ReplyIQ AI'} • Just now
                    </span>
                 </motion.div>
               ))}
            </div>

            {/* Suggestions */}
            <div className="px-5 py-2 flex gap-2 overflow-x-auto no-scrollbar">
               {[
                 { label: "Summarize Reviews", icon: BarChart2 },
                 { label: "Draft Reply", icon: Zap },
                 { label: "Improve Rating", icon: Sparkles }
               ].map((s) => (
                 <button 
                   key={s.label}
                   className="flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/5 text-[10px] font-bold text-[#94A3B8] hover:text-white hover:bg-primary/20 hover:border-primary/30 transition-all"
                 >
                   <s.icon size={12} />
                   {s.label}
                 </button>
               ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/5 bg-white/[0.01]">
               <div className="relative group">
                  <Input 
                    placeholder="Ask anything about your reputation..." 
                    className="bg-white/[0.03] border-white/5 text-sm h-12 pr-12 focus:border-primary/50 rounded-xl"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  />
                  <button 
                    onClick={handleSend}
                    className="absolute right-2 top-1.5 w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 group-hover:scale-105"
                  >
                    <Send size={16} />
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-2xl transition-all overflow-hidden group",
          isOpen ? "bg-[#0F0F1A] border border-white/10" : "bg-primary"
        )}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} className="flex flex-col items-center">
              <Sparkles size={28} className="animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Glow Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent)] opacity-0 group-hover:opacity-100 transition-opacity" />
        {!isOpen && (
           <div className="absolute inset-0 bg-gradient-to-tr from-primary via-primary to-violet-400 opacity-50" />
        )}
      </motion.button>
    </div>
  )
}
