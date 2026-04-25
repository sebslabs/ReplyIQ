"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Bell, 
  Star, 
  Zap, 
  AlertCircle, 
  BarChart2, 
  MessageSquare,
  X,
  CheckCircle2
} from "lucide-react"
import { cn } from "@/lib/utils"
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"

const NOTIFICATIONS = [
  {
    id: 1,
    title: "New 5-Star Review",
    desc: "Smile Dental Central received a glowing review on Google.",
    time: "2m ago",
    icon: Star,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    unread: true
  },
  {
    id: 2,
    title: "AI Draft Ready",
    desc: "Claude generated a draft for the latest Yelp review.",
    time: "15m ago",
    icon: Zap,
    color: "text-primary",
    bg: "bg-primary/10",
    unread: true
  },
  {
    id: 3,
    title: "Critical Review Alert",
    desc: "New 1-star review detected at West End location.",
    time: "1h ago",
    icon: AlertCircle,
    color: "text-red-400",
    bg: "bg-red-400/10",
    unread: false
  },
  {
    id: 4,
    title: "Monthly Analytics",
    desc: "Your reputation report for March is now available.",
    time: "5h ago",
    icon: BarChart2,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    unread: false
  }
]

export function NotificationBell() {
  const [isOpen, setIsOpen] = React.useState(false)
  const unreadCount = NOTIFICATIONS.filter(n => n.unread).length

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button 
          className={cn(
            "relative w-9 h-9 rounded-lg flex items-center justify-center transition-all",
            isOpen ? "bg-primary/20 text-primary" : "text-[#475569] hover:text-white hover:bg-white/5"
          )}
        >
          <Bell size={20} className={cn(isOpen && "animate-pulse")} />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_rgba(124,58,237,0.6)]" />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[380px] p-0 bg-[#0F0F1A] border-white/10 shadow-2xl shadow-black/50 overflow-hidden">
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-white">Notifications</h3>
            {unreadCount > 0 && (
              <span className="text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded-full font-bold">
                {unreadCount} NEW
              </span>
            )}
          </div>
          <button className="text-[11px] font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-widest">
            Mark all as read
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
          {NOTIFICATIONS.length > 0 ? (
            <div className="divide-y divide-white/5">
              {NOTIFICATIONS.map((n, i) => (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    "p-4 flex gap-4 hover:bg-white/[0.03] transition-colors cursor-pointer group",
                    n.unread && "bg-primary/[0.02]"
                  )}
                >
                  <div className={cn("w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center", n.bg, n.color)}>
                    <n.icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-0.5">
                      <h4 className="text-[13px] font-bold text-white truncate group-hover:text-primary transition-colors">
                        {n.title}
                      </h4>
                      <span className="text-[10px] text-[#475569] font-medium flex-shrink-0">{n.time}</span>
                    </div>
                    <p className="text-[12px] text-[#475569] leading-relaxed line-clamp-2">
                       {n.desc}
                    </p>
                    {n.unread && (
                       <div className="mt-2 flex items-center gap-1.5 text-primary">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span className="text-[10px] font-bold uppercase tracking-widest">Action Required</span>
                       </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="p-12 flex flex-col items-center justify-center text-center">
               <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[#475569] mb-4">
                  <CheckCircle2 size={24} />
               </div>
               <p className="text-sm font-bold text-white">All caught up!</p>
               <p className="text-xs text-[#475569]">No new notifications at this time.</p>
            </div>
          )}
        </div>

        <div className="p-3 border-t border-white/5 bg-white/[0.01] text-center">
          <Link href="/dashboard/notifications" onClick={() => setIsOpen(false)}>
            <Button variant="ghost" className="w-full text-xs font-bold text-[#475569] hover:text-white">
               View All Notifications
            </Button>
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  )
}
