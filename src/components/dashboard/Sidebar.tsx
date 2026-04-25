"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import {
  LayoutDashboard,
  MessageSquare,
  MapPin,
  BarChart2,
  Settings,
  CreditCard,
  LogOut,
  ChevronRight,
  Globe
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function Sidebar() {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = React.useState(false)

  const navItems = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Reviews", href: "/dashboard/reviews", icon: MessageSquare, badge: 7 },
    { name: "Locations", href: "/dashboard/locations", icon: MapPin },
    { name: "Analytics", href: "/dashboard/analytics", icon: BarChart2 },
    { name: "Connections", href: "/dashboard/connect", icon: Globe },
  ]

  const accountItems = [
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
    { name: "Billing", href: "/dashboard/billing", icon: CreditCard },
  ]

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 240 }}
      className="hidden lg:flex flex-col h-screen bg-[#08080F] border-r border-white/5 sticky top-0 overflow-visible z-40 transition-colors"
    >
      <div className={cn("p-6 flex items-center", isCollapsed ? "justify-center" : "justify-between")}>
        <Link href="/" className="flex items-center gap-2 group overflow-hidden">
          <div className="w-7 h-7 bg-primary rounded-tr-lg rounded-bl-sm rounded-tl-sm rounded-br-sm flex-shrink-0 flex items-center justify-center transition-transform group-hover:scale-110">
            <div className="w-3.5 h-3.5 border-2 border-white/40 rounded-sm" />
          </div>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-lg font-bold tracking-tight text-white whitespace-nowrap"
            >
              ReplyIQ
            </motion.span>
          )}
        </Link>
      </div>

      <div className="px-4 py-2 space-y-8 flex-1 overflow-x-hidden">
        <div>
          {!isCollapsed && (
            <div className="px-4 text-[10px] font-bold text-[#475569] tracking-widest uppercase mb-4">Workspace</div>
          )}
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link key={item.name} href={item.href}>
                  <div className={cn(
                    "flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all group relative",
                    isCollapsed ? "justify-center" : "justify-between",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-[#94A3B8] hover:bg-white/[0.04] hover:text-white"
                  )}>
                    {isActive && <motion.div layoutId="sidebar-active" className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-primary rounded-full" />}
                    <div className="flex items-center gap-3">
                      <item.icon size={18} className="flex-shrink-0" />
                      {!isCollapsed && <span className="whitespace-nowrap">{item.name}</span>}
                    </div>
                    {!isCollapsed && item.badge && (
                      <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg shadow-primary/20">
                        {item.badge}
                      </span>
                    )}
                    {isCollapsed && item.badge && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full border-2 border-[#08080F]" />
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        <div>
          {!isCollapsed && (
            <div className="px-4 text-[10px] font-bold text-[#475569] tracking-widest uppercase mb-4">Account</div>
          )}
          <div className="space-y-1">
            {accountItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link key={item.name} href={item.href}>
                  <div className={cn(
                    "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all group relative",
                    isCollapsed ? "justify-center" : "justify-start",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-[#94A3B8] hover:bg-white/[0.04] hover:text-white"
                  )}>
                    {isActive && <motion.div layoutId="sidebar-active" className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-primary rounded-full" />}
                    <item.icon size={18} className="flex-shrink-0" />
                    {!isCollapsed && <span className="whitespace-nowrap">{item.name}</span>}
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      <div className="p-4 mt-auto space-y-4">
        <div className={cn("p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center transition-all", isCollapsed ? "justify-center" : "justify-between")}>
          <div className="flex items-center gap-3 overflow-hidden">
            <Avatar className="h-8 w-8 rounded-lg flex-shrink-0">
              <AvatarFallback className="bg-primary text-white text-xs font-bold">AS</AvatarFallback>
            </Avatar>
            {!isCollapsed && (
              <div className="flex-1 overflow-hidden">
                <div className="text-sm font-bold text-white truncate">Achintha S.</div>
                <div className="text-[10px] text-primary font-bold uppercase tracking-widest">Growth</div>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <button className="text-[#475569] hover:text-red-400 transition-colors">
              <LogOut size={16} />
            </button>
          )}
        </div>

        {/* Collapse Toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full h-10 flex items-center justify-center rounded-lg border border-white/5 hover:bg-white/[0.04] text-[#475569] hover:text-white transition-all transform"
        >
          <motion.div
            animate={{ rotate: isCollapsed ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronRight size={18} className={cn(!isCollapsed && "rotate-180")} />
          </motion.div>
          {!isCollapsed && <span className="ml-2 text-xs font-bold uppercase tracking-widest">Collapse</span>}
        </button>
      </div>
    </motion.aside>
  )
}
