"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { 
  Search, 
  Bell, 
  Command,
  ChevronRight
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { NotificationBell } from "./NotificationBell"

export function TopNav() {
  const pathname = usePathname()
  
  // Breadcrumb generator
  const getBreadcrumbs = () => {
    const parts = pathname.split("/").filter(Boolean)
    return parts.map((part, i) => {
      const href = "/" + parts.slice(0, i + 1).join("/")
      return {
        label: part.charAt(0).toUpperCase() + part.slice(1),
        href
      }
    })
  }

  const breadcrumbs = getBreadcrumbs()

  return (
    <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#080810]/50 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center gap-4">
        {breadcrumbs.map((crumb, i) => (
          <React.Fragment key={crumb.href}>
            <span className={cn(
              "text-sm font-medium",
              i === breadcrumbs.length - 1 ? "text-white" : "text-[#475569]"
            )}>
              {crumb.label}
            </span>
            {i < breadcrumbs.length - 1 && <ChevronRight size={14} className="text-[#475569]" />}
          </React.Fragment>
        ))}
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]" size={16} />
          <Input 
            placeholder="Search reviews..." 
            className="w-[280px] h-9 bg-white/[0.03] border-white/5 pl-9 pr-12 text-sm focus:ring-1 focus:ring-primary/20"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded border border-white/10 bg-white/5 text-[10px] text-[#475569] font-bold">
            <Command size={10} />
            <span>K</span>
          </div>
        </div>

        <NotificationBell />

        <Avatar className="h-8 w-8 rounded-lg cursor-pointer">
          <AvatarFallback className="bg-primary text-white text-xs font-bold">AS</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}
