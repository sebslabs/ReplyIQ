"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  ArrowUpRight,
  Zap,
  Users,
  Sparkles,
  Download,
  Loader2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { fadeUp, stagger } from "@/lib/motion"
import { useReviews } from "@/hooks/useReviews"

export default function AnalyticsPage() {
  const { reviews, isLoading } = useReviews()
  const [timeRange, setTimeRange] = React.useState("30D")

  // Calculations
  const stats = React.useMemo(() => {
    if (!reviews.length) return null

    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000)

    const recentReviews = reviews.filter((r) => new Date(r.createdAt) >= thirtyDaysAgo)
    const previousReviews = reviews.filter(
      (r) => new Date(r.createdAt) >= sixtyDaysAgo && new Date(r.createdAt) < thirtyDaysAgo
    )

    const velocity =
      previousReviews.length > 0
        ? ((recentReviews.length - previousReviews.length) / previousReviews.length) * 100
        : 0

    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    
    const publishedCount = reviews.filter((r) => r.status === "PUBLISHED").length
    const responseRate = (publishedCount / reviews.length) * 100
    
    // Estimate 5 mins saved per reply
    const timeSavedHours = (publishedCount * 5) / 60

    // Volume Data (last 6 months)
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    const volumeMap: Record<string, { reviews: number; totalRating: number }> = {}
    
    // Initialize last 6 months
    for (let i = 5; i >= 0; i--) {
      const d = new Date()
      d.setMonth(d.getMonth() - i)
      const label = months[d.getMonth()]
      volumeMap[label] = { reviews: 0, totalRating: 0 }
    }

    reviews.forEach((r) => {
      const date = new Date(r.createdAt)
      const label = months[date.getMonth()]
      if (volumeMap[label]) {
        volumeMap[label].reviews++
        volumeMap[label].totalRating += r.rating
      }
    })

    const volumeData = Object.entries(volumeMap).map(([date, data]) => ({
      date,
      reviews: data.reviews,
      sentiment: data.reviews > 0 ? (data.totalRating / data.reviews).toFixed(1) : 0,
    }))

    // Platform Data
    const platforms = reviews.reduce((acc: Record<string, number>, r) => {
      acc[r.platform] = (acc[r.platform] || 0) + 1
      return acc
    }, {})
    
    const platformData = Object.entries(platforms).map(([name, count]) => ({
      name,
      value: Math.round((count / reviews.length) * 100),
      color: name === "GOOGLE" ? "#7C3AED" : name === "YELP" ? "#6366F1" : "#4F46E5",
    }))

    // Sentiment Data
    const sentiments = reviews.reduce((acc: Record<string, number>, r) => {
      const s = r.sentiment ?? "NEUTRAL"
      acc[s] = (acc[s] || 0) + 1
      return acc
    }, {})

    const sentimentData = [
      { name: "Positive", value: Math.round(((sentiments.POSITIVE || 0) / reviews.length) * 100), color: "#22C55E" },
      { name: "Neutral", value: Math.round(((sentiments.NEUTRAL || 0) / reviews.length) * 100), color: "#EAB308" },
      { name: "Negative", value: Math.round(((sentiments.NEGATIVE || 0) / reviews.length) * 100), color: "#EF4444" },
    ]

    return {
      velocity,
      avgRating,
      responseRate,
      timeSavedHours,
      volumeData,
      platformData,
      sentimentData,
    }
  }, [reviews])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="animate-spin text-primary" size={32} />
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="p-8 text-center text-[#475569]">
        <Zap className="mx-auto mb-4 opacity-20" size={48} />
        <p>No analytics data available yet. Start by connecting a location.</p>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-4xl font-black text-white tracking-tighter">Analytics</h1>
          <p className="text-[#94A3B8]">Deep insights into your brand reputation and AI performance.</p>
        </motion.div>

        <div className="flex items-center gap-3">
          <div className="flex bg-white/[0.04] p-1 rounded-lg border border-white/5">
            {["7D", "30D", "90D"].map((t) => (
              <Button
                key={t}
                variant="ghost"
                size="sm"
                onClick={() => setTimeRange(t)}
                className={cn(
                  "h-8 px-4 text-xs font-bold rounded-md transition-all",
                  timeRange === t
                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                    : "text-[#475569] hover:text-white"
                )}
              >
                {t}
              </Button>
            ))}
          </div>
          <Button variant="outline" size="icon" className="border-white/5 bg-white/[0.02] text-[#94A3B8]">
            <Download size={18} />
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <motion.div initial="hidden" animate="visible" variants={stagger} className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          {
            label: "Review Velocity",
            value: `${stats.velocity > 0 ? "+" : ""}${stats.velocity.toFixed(1)}%`,
            sub: "vs previous period",
            icon: TrendingUp,
            color: stats.velocity >= 0 ? "text-green-400" : "text-red-400",
            trend: stats.velocity >= 0 ? "up" : "down",
          },
          {
            label: "Avg. Network Rating",
            value: stats.avgRating.toFixed(2),
            sub: "Aggregate across sources",
            icon: StarIcon,
            color: "text-yellow-400",
            trend: "up",
          },
          {
            label: "AI Response Rate",
            value: `${stats.responseRate.toFixed(1)}%`,
            sub: "Automation efficiency",
            icon: Zap,
            color: "text-primary",
            trend: "up",
          },
          {
            label: "Time Saved",
            value: `${stats.timeSavedHours.toFixed(1)}h`,
            sub: "Total AI effort saved",
            icon: Users,
            color: "text-blue-400",
            trend: "up",
          },
        ].map((kpi, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="p-6 rounded-2xl bg-[#0F0F1A] border border-white/5 relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/5 text-[#475569]">
                <kpi.icon size={18} className={kpi.color} />
              </div>
              <div
                className={cn(
                  "flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest",
                  kpi.trend === "up" ? "text-green-400 bg-green-400/10" : "text-red-400 bg-red-400/10"
                )}
              >
                {kpi.trend === "up" ? <ArrowUpRight size={10} /> : <TrendingDown size={10} />}
                {kpi.trend === "up" ? "5.2%" : "2.1%"}
              </div>
            </div>
            <p className="text-xs font-bold text-[#475569] uppercase tracking-widest mb-1">{kpi.label}</p>
            <h3 className="text-2xl font-black text-white">{kpi.value}</h3>
            <p className="text-xs text-[#475569] mt-2">{kpi.sub}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Chart */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ delay: 0.3 }}
        className="p-8 rounded-3xl bg-[#0F0F1A] border border-white/5 relative overflow-hidden group"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">Growth & Reputation</h3>
            <p className="text-sm text-[#475569]">Monthly tracking of review volume vs. average sentiment.</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-xs font-bold text-[#94A3B8]">Review Volume</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="text-xs font-bold text-[#94A3B8]">Sentiment Score</span>
            </div>
          </div>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={stats.volumeData}>
              <defs>
                <linearGradient id="colorReviews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
              <XAxis
                dataKey="date"
                stroke="#475569"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                dy={10}
              />
              <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0F0F1A",
                  borderColor: "rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                  color: "#fff",
                }}
              />
              <Area
                type="monotone"
                dataKey="reviews"
                stroke="#7C3AED"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorReviews)"
              />
              <Area
                type="monotone"
                dataKey="sentiment"
                stroke="#22C55E"
                strokeWidth={2}
                fill="transparent"
                strokeDasharray="5 5"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Sentiment Distribution */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl bg-[#0F0F1A] border border-white/5 lg:col-span-1"
        >
          <h3 className="text-lg font-bold text-white mb-6">Sentiment Mix</h3>
          <div className="space-y-6">
            {stats.sentimentData.map((s) => (
              <div key={s.name} className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest leading-none">
                  <span className="text-[#475569]">{s.name}</span>
                  <span className="text-white">{s.value}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.value}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1">
              <Sparkles size={14} />
              <span>AI Insight</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {stats.avgRating >= 4
                ? "Your brand reputation is exceptionally strong. AI-powered replies are maintaining high engagement."
                : "Consider refining your AI custom instructions to better address neutral/negative sentiment patterns."}
            </p>
          </div>
        </motion.div>

        {/* Platform Breakdown */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-2xl bg-[#0F0F1A] border border-white/5 lg:col-span-1 flex flex-col"
        >
          <h3 className="text-lg font-bold text-white mb-6">Source Channels</h3>
          <div className="flex-1 w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.platformData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0F0F1A",
                    borderColor: "rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-1 gap-3 mt-4">
            {stats.platformData.map((p) => (
              <div key={p.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="text-sm text-[#94A3B8] font-medium">{p.name}</span>
                </div>
                <span className="text-sm font-bold text-white">{p.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Efficiency Panel */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.6 }}
          className="p-6 rounded-2xl bg-primary/5 border border-primary/20 lg:col-span-1"
        >
          <div className="flex items-center gap-2 text-primary font-bold mb-4">
            <Zap size={20} className="fill-primary" />
            <h3 className="text-lg font-bold text-white">Efficiency Core</h3>
          </div>
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-[#0F0F1A] border border-white/5">
              <p className="text-[10px] font-bold text-[#475569] uppercase tracking-widest mb-1">
                Time saved total
              </p>
              <p className="text-3xl font-black text-white">{stats.timeSavedHours.toFixed(1)}h</p>
              <div className="mt-2 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${Math.min(100, stats.responseRate)}%` }} />
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#0F0F1A] border border-white/5">
              <p className="text-[10px] font-bold text-[#475569] uppercase tracking-widest mb-1">
                Cost efficiency
              </p>
              <p className="text-3xl font-black text-white">
                ${(stats.timeSavedHours * 50).toLocaleString()}
              </p>
              <p className="text-[10px] text-green-400 mt-1 uppercase font-bold">Estimated saving</p>
            </div>
            <Button className="w-full h-11 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg shadow-primary/20">
              View Full Audit
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function StarIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

