"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Command } from "cmdk"
import { 
  Search, 
  LayoutDashboard, 
  MessageSquare, 
  MapPin, 
  Settings, 
  LogOut 
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

export function CommandMenu() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = (command: () => void) => {
    setOpen(false)
    command()
  }

  return (
    <AnimatePresence>
      {open && (
        <Command.Dialog
          open={open}
          onOpenChange={setOpen}
          label="Global Command Menu"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="w-full max-w-[640px] bg-[#0F0F1A] border border-white/10 rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center px-4 py-3 border-b border-white/5">
              <Search className="mr-3 h-4 w-4 shrink-0 text-[#475569]" />
              <Command.Input
                placeholder="Type a command or search..."
                className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-[#475569] disabled:cursor-not-allowed disabled:opacity-50 text-white"
              />
              <div className="text-[10px] font-bold text-[#475569] border border-white/5 px-1.5 py-0.5 rounded bg-white/5">ESC</div>
            </div>
            
            <Command.List className="max-h-[300px] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-white/10">
              <Command.Empty className="py-6 text-center text-sm text-[#475569]">No results found.</Command.Empty>
              
              <Command.Group heading="Navigation" className="px-2 py-3 text-[10px] font-bold text-[#475569] uppercase tracking-widest">
                <Item onSelect={() => runCommand(() => router.push("/dashboard"))}>
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  <span>Dashboard Overview</span>
                </Item>
                <Item onSelect={() => runCommand(() => router.push("/dashboard/reviews"))}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  <span>Manage Reviews</span>
                </Item>
                <Item onSelect={() => runCommand(() => router.push("/dashboard/locations"))}>
                  <MapPin className="mr-2 h-4 w-4" />
                  <span>Locations</span>
                </Item>
              </Command.Group>

              <Command.Separator className="h-px bg-white/5 my-2" />

              <Command.Group heading="Settings" className="px-2 py-3 text-[10px] font-bold text-[#475569] uppercase tracking-widest">
                <Item onSelect={() => runCommand(() => router.push("/dashboard/settings"))}>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>General Settings</span>
                </Item>
                <Item onSelect={() => runCommand(() => console.log("Logout"))}>
                  <LogOut className="mr-2 h-4 w-4 text-red-400" />
                  <span className="text-red-400">Logout</span>
                </Item>
              </Command.Group>
            </Command.List>
          </motion.div>
        </Command.Dialog>
      )}
    </AnimatePresence>
  )
}

function Item({ children, onSelect }: { children: React.ReactNode; onSelect?: () => void }) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer select-none items-center rounded-lg px-3 py-2.5 text-sm font-medium text-[#94A3B8] outline-none hover:bg-white/5 hover:text-white aria-selected:bg-white/5 aria-selected:text-white transition-all data-[selected=true]:bg-white/5 data-[selected=true]:text-white"
    >
      {children}
    </Command.Item>
  )
}
