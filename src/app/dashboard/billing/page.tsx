"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { 
  CreditCard, 
  CheckCircle2, 
  ArrowUpRight, 
  Download, 
  Zap, 
  Clock, 
  ShieldCheck,
  Plus,
  RefreshCcw,
  Star
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { fadeUp, stagger } from "@/lib/motion"
import { Progress } from "@/components/ui/progress"

const INVOICES = [
  { id: "INV-001", date: "Mar 1, 2025", amount: "$149.00", status: "Paid" },
  { id: "INV-002", date: "Feb 1, 2025", amount: "$149.00", status: "Paid" },
  { id: "INV-003", date: "Jan 1, 2025", amount: "$99.00", status: "Paid" },
]

export default function BillingPage() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <h1 className="text-4xl font-black text-white tracking-tighter">Billing & Subscription</h1>
        <p className="text-[#94A3B8]">Manage your plan, payment methods and billing history.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Current Plan Card */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="lg:col-span-2 space-y-6"
        >
          <div className="p-8 rounded-3xl bg-[#0F0F1A] border border-primary/20 relative overflow-hidden group">
             {/* Background Glow */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] -mr-32 -mt-32 pointer-events-none" />
             
             <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8 relative z-10">
               <div>
                 <div className="flex items-center gap-2 mb-2">
                   <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em]">Current Plan</h2>
                   <span className="bg-primary/10 text-primary text-[10px] font-black px-2 py-0.5 rounded-full border border-primary/20">MOST POPULAR</span>
                 </div>
                 <h3 className="text-4xl font-black text-white">Elite Growth</h3>
                 <p className="text-[#94A3B8] mt-1">Next renewal on April 1, 2025 ($149.00/mo)</p>
               </div>
               <Button className="bg-white text-black hover:bg-white/90 font-bold px-6 rounded-lg h-11 transition-all">
                 Upgrade Plan
               </Button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
               <div className="space-y-4">
                 <div className="flex justify-between items-end">
                    <span className="text-sm font-bold text-white">Reviews Monthly</span>
                    <span className="text-xs text-[#475569]">842 / 2,500</span>
                 </div>
                 <Progress value={34} className="h-2 bg-white/5" indicatorClassName="bg-primary" />
                 <p className="text-[10px] text-[#475569] font-medium uppercase tracking-widest leading-none">34% of limit used</p>
               </div>
               <div className="space-y-4">
                 <div className="flex justify-between items-end">
                    <span className="text-sm font-bold text-white">AI Draft Credits</span>
                    <span className="text-xs text-[#475569]">1,200 / Unlimited</span>
                 </div>
                 <div className="h-2 w-full bg-primary/20 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.5 }}
                      className="h-full bg-primary shadow-[0_0_15px_rgba(124,58,237,0.5)]"
                    />
                 </div>
                 <p className="text-[10px] text-primary font-bold uppercase tracking-widest leading-none">Unlimited Power Active</p>
               </div>
             </div>

             <div className="mt-10 pt-8 border-t border-white/5 grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
               {[
                 { label: "Locations", val: "Up to 5", icon: CheckCircle2 },
                 { label: "AI Drafting", val: "Priority", icon: Zap },
                 { label: "Analytics", val: "Advaced", icon: ArrowUpRight },
                 { label: "Support", val: "24/7 VIP", icon: ShieldCheck },
               ].map((feat, i) => (
                 <div key={i}>
                   <div className="flex items-center gap-2 mb-1 text-primary">
                      <feat.icon size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">{feat.label}</span>
                   </div>
                   <p className="text-sm font-bold text-white">{feat.val}</p>
                 </div>
               ))}
             </div>
          </div>

          <div className="p-8 rounded-3xl bg-[#0F0F1A] border border-white/5">
             <h3 className="text-xl font-bold text-white mb-6">Payment Method</h3>
             <div className="flex flex-col md:flex-row items-center gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5 border-dashed">
                <div className="w-16 h-10 bg-white/10 rounded-lg flex items-center justify-center border border-white/10 relative overflow-hidden group">
                   <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
                   <CreditCard size={24} className="text-[#94A3B8]" />
                </div>
                <div className="flex-1 text-center md:text-left">
                   <h4 className="font-bold text-white">Mastercard ending in 8412</h4>
                   <p className="text-xs text-[#475569] mt-0.5 uppercase tracking-widest font-bold">Expiry: 12/28 • Default Payment Method</p>
                </div>
                <div className="flex gap-2">
                   <Button variant="ghost" className="text-xs font-bold text-[#475569] hover:text-white">Remove</Button>
                   <Button variant="outline" className="border-white/5 bg-white/5 text-xs font-bold text-white px-6">Edit</Button>
                </div>
             </div>
             <Button variant="link" className="mt-4 p-0 h-auto text-primary text-xs font-bold">
               <Plus size={14} className="mr-1" /> Add new replacement method
             </Button>
          </div>
        </motion.div>

        {/* Invoices Column */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="space-y-6"
        >
          <div className="p-8 rounded-3xl bg-[#0F0F1A] border border-white/5 flex flex-col h-full">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-xl font-bold text-white">Invoices</h3>
               <button className="text-[#475569] hover:text-white transition-colors">
                  <RefreshCcw size={16} />
               </button>
            </div>
            
            <div className="space-y-2 flex-1">
               {INVOICES.map((inv) => (
                 <div key={inv.id} className="p-4 rounded-xl hover:bg-white/[0.02] transition-colors border border-transparent hover:border-white/5 group">
                    <div className="flex justify-between items-start mb-1">
                       <span className="text-sm font-bold text-white">{inv.id}</span>
                       <span className="text-sm font-bold text-white">{inv.amount}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                       <div className="flex items-center gap-2">
                          <span className="text-[#475569]">{inv.date}</span>
                          <span className="text-green-400 bg-green-400/10 px-1.5 py-0.5 rounded flex items-center gap-1">
                             <div className="w-1 h-1 rounded-full bg-green-400" />
                             {inv.status}
                          </span>
                       </div>
                       <button className="text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                          PDF <Download size={10} className="ml-1" />
                       </button>
                    </div>
                 </div>
               ))}
            </div>

            <Button variant="ghost" className="mt-8 w-full border border-white/5 text-xs font-bold text-[#475569] hover:text-white h-11">
               View All Billing Activity
            </Button>
          </div>

          <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20">
             <div className="flex items-center gap-2 mb-4 text-primary">
                <Star size={18} className="fill-primary" />
                <h4 className="text-sm font-black uppercase tracking-widest">Enterprise Feature</h4>
             </div>
             <p className="text-sm text-white font-bold leading-relaxed mb-4">
                Need more than 5 locations? Connect with our team for custom high-volume pricing.
             </p>
             <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-lg h-11">
                Contact Sales
             </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
