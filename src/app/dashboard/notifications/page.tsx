"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Bell, 
  CheckCircle2, 
  MessageSquare, 
  Zap, 
  AlertTriangle, 
  Star,
  Search,
  MoreVertical,
  Filter,
  CheckCheck,
  Settings
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { fadeUp, stagger } from "@/lib/motion"
import Link from "next/link"

const NOTIFICATIONS = [
  {
    id: "1",
    type: "review",
    title: "New 5-star review on Google",
    desc: "Achintha S. just left a glowing review for 'Smile Dental Clinic'. Our AI has already drafted a reply.",
    time: "2 mins ago",
    unread: true,
    icon: Star,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10"
  },
  {
    id: "2",
    type: "system",
    title: "AI Brain Updated",
    desc: "We've upgraded your drafting engine to Claude 3.5 Sonnet. Responses are now 20% more personalized.",
    time: "1 hour ago",
    unread: true,
    icon: Zap,
    color: "text-primary",
    bg: "bg-primary/10"
  },
  {
    id: "3",
    type: "alert",
    title: "Google Sync Warning",
    desc: "Your Google Business API token expires in 3 days. Please re-authenticate to avoid sync gaps.",
    time: "4 hours ago",
    unread: false,
    icon: AlertTriangle,
    color: "text-red-500",
    bg: "bg-red-500/10"
  },
  {
    id: "4",
    type: "review",
    title: "New review pending reply",
    desc: "A 3-star review from Yelp needs your manual attention for 'PhysioPlus Rehab'.",
    time: "Yesterday",
    unread: false,
    icon: MessageSquare,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    id: "5",
    type: "billing",
    title: "Invoice Paid successfully",
    desc: "Your payment for the Growth Plan was processed successfully. Thank you for your support!",
    time: "2 days ago",
    unread: false,
    icon: CheckCircle2,
    color: "text-green-500",
    bg: "bg-green-500/10"
  }
]

export default function NotificationsPage() {
  const [filter, setFilter] = React.useState("all")
  const [search, setSearch] = React.useState("")
  const [notifications, setNotifications] = React.useState(NOTIFICATIONS)

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })))
  }

  const filtered = notifications.filter(n => {
    if (filter === "unread") return n.unread
    return true
  }).filter(n => n.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <h1 className="text-4xl font-black text-white tracking-tighter">Notifications</h1>
          <p className="text-[#94A3B8] mt-1">Stay updated with your brand reputation and system alerts.</p>
        </motion.div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex items-center gap-3"
        >
          <Button 
            onClick={markAllRead}
            variant="ghost" 
            className="text-xs font-bold text-[#475569] hover:text-white gap-2"
          >
            <CheckCheck size={16} /> Mark all Read
          </Button>
          <Link href="/dashboard/settings">
            <Button variant="outline" className="border-white/5 bg-white/[0.02] h-10 w-10 p-0 rounded-xl hover:bg-white/5">
              <Settings size={18} className="text-[#94A3B8]" />
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Toolbar */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ delay: 0.1 }}
        className="flex flex-col md:flex-row gap-4 mb-8"
      >
        <div className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#475569] group-focus-within:text-primary transition-colors" size={18} />
          <Input 
            placeholder="Search alerts..." 
            className="h-12 pl-12 bg-white/[0.02] border-white/5 focus:border-primary/40 rounded-2xl text-white placeholder:text-[#475569]"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex bg-[#0F0F1A] p-1 rounded-2xl border border-white/5">
           {["all", "unread"].map((t) => (
             <button
               key={t}
               onClick={() => setFilter(t)}
               className={cn(
                 "px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
                 filter === t ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-[#475569] hover:text-[#94A3B8]"
               )}
             >
               {t}
             </button>
           ))}
        </div>
      </motion.div>

      {/* Notification List */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="space-y-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((notification, i) => (
            <motion.div
              key={notification.id}
              variants={fadeUp}
              layout
              className={cn(
                "p-6 rounded-3xl border transition-all group cursor-pointer relative overflow-hidden",
                notification.unread 
                  ? "bg-[#131326] border-primary/20 shadow-xl shadow-primary/5" 
                  : "bg-[#0F0F1A] border-white/5 hover:border-white/10"
              )}
            >
              <div className="flex gap-6 items-start relative z-10">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm", notification.bg, notification.color)}>
                   <notification.icon size={22} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <h3 className={cn("font-bold truncate group-hover:text-primary transition-colors", notification.unread ? "text-white" : "text-[#94A3B8]")}>
                      {notification.title}
                    </h3>
                    <span className="text-[10px] font-bold text-[#475569] uppercase tracking-widest whitespace-nowrap">
                      {notification.time}
                    </span>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed line-clamp-2 italic">
                    {notification.desc}
                  </p>
                </div>

                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <Button variant="ghost" size="icon" className="h-8 w-8 text-[#475569] hover:text-white">
                      <MoreVertical size={16} />
                   </Button>
                </div>
              </div>

              {/* Unread Glow */}
              {notification.unread && (
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[40px] -mr-16 -mt-16" />
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
           <div className="py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center text-[#475569] mx-auto mb-6">
                 <Bell size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Inbox Zero</h3>
              <p className="text-sm text-[#475569]">No notifications matching your search filters.</p>
           </div>
        )}
      </motion.div>
    </div>
  )
}
