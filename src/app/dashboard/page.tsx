"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { fadeUp } from "@/lib/motion"
import {
  ArrowUpRight,
  Star,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Clock,
  Loader2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { useReviews } from "@/hooks/useReviews"
import { useAuth } from "@/hooks/useAuth"

const chartData = [
  { name: "Mon", value: 40 },
  { name: "Tue", value: 30 },
  { name: "Wed", value: 65 },
  { name: "Thu", value: 45 },
  { name: "Fri", value: 80 },
  { name: "Sat", value: 75 },
  { name: "Sun", value: 90 },
]

function CountUp({
  end,
  duration = 1.5,
  isRating = false,
}: {
  end: number
  duration?: number
  isRating?: boolean
}) {
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    let start = 0
    const endValue = end
    const totalMiliseconds = duration * 1000
    const incrementTime = 50
    const step = (endValue / totalMiliseconds) * incrementTime

    const timer = setInterval(() => {
      start += step
      if (start >= endValue) {
        setCount(endValue)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, incrementTime)

    return () => clearInterval(timer)
  }, [end, duration])

  return <span>{isRating ? count.toFixed(1) : Math.floor(count)}</span>
}

export default function DashboardOverview() {
  const { user } = useAuth()
  const { reviews, isLoading } = useReviews()

  const totalReviews = reviews.length
  const pendingReviews = reviews.filter((r) => r.status === "PENDING" || r.status === "DRAFT_READY").length
  const averageRating =
    totalReviews > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews : 0

  const startOfWeek = new Date()
  startOfWeek.setDate(startOfWeek.getDate() - 7)
  const publishedThisWeek = reviews.filter(
    (r) => r.status === "PUBLISHED" && new Date(r.updatedAt) > startOfWeek
  ).length

  const recentActivity = [...reviews]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 10)

  const stats = [
    { label: "Total Reviews", value: totalReviews, icon: MessageSquare, color: "text-blue-400" },
    {
      label: "Pending Replies",
      value: pendingReviews,
      icon: Clock,
      color: "text-amber-500",
      badge: true,
    },
    {
      label: "Published (7d)",
      value: publishedThisWeek,
      icon: CheckCircle2,
      color: "text-primary",
      trend: "+12%",
    },
    { label: "Average Rating", value: averageRating, icon: Star, color: "text-yellow-500", isRating: true },
  ]

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="animate-spin text-primary" size={32} />
      </div>
    )
  }

  return (
    <div className="p-8 space-y-10">
      {/* Header */}
      <div>
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-4xl font-black text-white tracking-tighter">
            Good morning, {user?.email?.split("@")[0] ?? "User"}.
          </h1>
          <p className="text-[#94A3B8] mt-1">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
            {" • "}
            Your reputation is looking strong.
          </p>
        </motion.div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-xl bg-[#0F0F1A] border border-white/5 hover:border-primary/20 transition-all hover:-translate-y-1 group"
          >
            <div className="text-xs font-bold text-[#475569] uppercase tracking-widest mb-4 flex justify-between">
              {stat.label}
              <stat.icon size={14} className={stat.color} />
            </div>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-black text-white">
                <CountUp end={stat.value} isRating={stat.isRating} />
                {stat.isRating && (
                  <Star className="inline ml-2 text-yellow-500 fill-current" size={20} />
                )}
              </div>
              {stat.trend && (
                <div className="flex items-center text-[10px] font-bold px-2 py-1 rounded bg-green-500/10 text-green-500">
                  <ArrowUpRight size={12} />
                  {stat.trend}
                </div>
              )}
              {stat.badge && stat.value > 0 && (
                <div className="px-2 py-1 rounded bg-amber-500/10 text-amber-500 text-[10px] font-bold">
                  ACTION REQ
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider text-sm opacity-50">
              Recent activity
            </h3>
            <button className="text-xs text-primary font-bold hover:underline">View all</button>
          </div>
          <div className="rounded-xl border border-white/5 bg-[#0F0F1A]/50 divide-y divide-white/5">
            {recentActivity.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="p-4 flex items-center justify-between group hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "w-2 h-2 rounded-full",
                      review.rating >= 4
                        ? "bg-green-500"
                        : review.rating <= 2
                        ? "bg-red-500"
                        : "bg-amber-500"
                    )}
                  />
                  <div className="text-sm text-[#94A3B8] font-medium group-hover:text-white transition-colors">
                    {review.reviewerName ?? "Anonymous"} left a {review.rating}-star review on{" "}
                    {review.platform}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-xs text-[#475569]">
                    {new Date(review.updatedAt).toLocaleDateString()}
                  </div>
                  <StatusBadge status={review.status} />
                </div>
              </motion.div>
            ))}
            {recentActivity.length === 0 && (
              <div className="p-8 text-center text-[#475569] text-sm">No recent activity</div>
            )}
          </div>
        </div>

        {/* Reply Rate Chart */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold text-white">Reply rate</h3>
          <div className="rounded-xl border border-white/5 bg-[#0F0F1A] p-6 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#475569", fontSize: 11 }}
                  dy={10}
                />
                <YAxis hide domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0F0F1A",
                    borderColor: "rgba(255,255,255,0.06)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  itemStyle={{ color: "#7C3AED" }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#7C3AED"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorValue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    PENDING: "text-amber-500",
    DRAFT_READY: "text-blue-400",
    APPROVED: "text-green-400",
    PUBLISHED: "text-primary",
    IGNORED: "text-[#475569]",
  }
  return <span className={cn("text-[10px] font-bold uppercase tracking-widest", map[status])}>{status.replace("_", " ")}</span>
}

