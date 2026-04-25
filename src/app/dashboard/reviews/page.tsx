"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useReviews } from "@/hooks/useReviews"
import { replies, reviews as reviewsApi } from "@/lib/api"
import type { Review, Platform, ReviewStatus } from "@/types"
import {
  RefreshCw,
  Star,
  Sparkles,
  Copy,
  Trash2,
  Send,
  MoreVertical,
  Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

type FilterStatus = "all" | ReviewStatus
type FilterPlatform = "all" | Platform

export default function ReviewsPage() {
  const [statusFilter, setStatusFilter] = React.useState<FilterStatus>("all")
  const [platformFilter, setPlatformFilter] = React.useState<FilterPlatform>("all")
  const [ratingFilter, setRatingFilter] = React.useState<number | undefined>()
  const [editingDrafts, setEditingDrafts] = React.useState<Record<string, string>>({})
  const [publishing, setPublishing] = React.useState<Record<string, boolean>>({})
  const [regenerating, setRegenerating] = React.useState<Record<string, boolean>>({})

  const filters = {
    ...(statusFilter !== "all" && { status: statusFilter }),
    ...(platformFilter !== "all" && { platform: platformFilter }),
    ...(ratingFilter && { rating: ratingFilter }),
  }

  const { reviews, isLoading, mutate } = useReviews(filters)

  function getDraft(review: Review) {
    return editingDrafts[review.id] ?? review.aiDraft ?? ""
  }

  async function handlePublish(review: Review) {
    const draft = getDraft(review)
    if (!draft) return toast.error("No reply draft to publish")
    setPublishing((p) => ({ ...p, [review.id]: true }))
    try {
      await replies.publish(review.id, draft)
      toast.success("Reply published ✓")
      mutate()
    } catch {
      toast.error("Failed to publish reply")
    } finally {
      setPublishing((p) => ({ ...p, [review.id]: false }))
    }
  }

  async function handleIgnore(id: string) {
    try {
      await reviewsApi.updateStatus(id, "IGNORED")
      toast.success("Review ignored")
      mutate()
    } catch {
      toast.error("Failed to ignore review")
    }
  }

  async function handleRegenerate(review: Review) {
    setRegenerating((r) => ({ ...r, [review.id]: true }))
    try {
      const updated = await reviewsApi.regenerate(review.id)
      setEditingDrafts((d) => ({ ...d, [review.id]: updated.aiDraft ?? "" }))
      toast.success("Draft regenerated")
      mutate()
    } catch {
      toast.error("Failed to regenerate draft")
    } finally {
      setRegenerating((r) => ({ ...r, [review.id]: false }))
    }
  }

  async function handleSaveDraft(review: Review) {
    const draft = getDraft(review)
    try {
      await replies.saveDraft(review.id, draft)
      toast.success("Draft saved")
      mutate()
    } catch {
      toast.error("Failed to save draft")
    }
  }

  const pendingCount = reviews.filter(
    (r) => r.status === "PENDING" || r.status === "DRAFT_READY"
  ).length

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Top Bar */}
      <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-[#080810]/50 backdrop-blur-md z-20">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter">Reviews</h1>
          <p className="text-[#94A3B8]">
            {isLoading ? "Loading…" : `${pendingCount} pending replies`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => mutate()}
            className="gap-2 text-[#94A3B8] hover:text-white"
          >
            <RefreshCw size={16} />
            Refresh
          </Button>
          <div className="w-px h-4 bg-white/5 mx-2" />
          <span className="text-xs font-bold text-[#475569] uppercase tracking-widest">
            {reviews.length} shown
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="px-8 py-4 border-b border-white/5 flex items-center justify-between sticky top-0 bg-[#080810] z-10 overflow-x-auto">
        <div className="flex items-center gap-2 flex-wrap">
          {(["all", "PENDING", "DRAFT_READY", "PUBLISHED", "IGNORED"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap",
                statusFilter === f
                  ? "bg-primary text-white"
                  : "bg-white/3 text-[#475569] hover:text-[#94A3B8] border border-white/5"
              )}
            >
              {f === "all" ? "ALL" : f.replace("_", " ")}
            </button>
          ))}
          <div className="w-px h-4 bg-white/5 mx-2" />
          {(["all", "GOOGLE", "YELP", "TRIPADVISOR"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPlatformFilter(p)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap",
                platformFilter === p
                  ? "bg-primary/20 text-primary border border-primary/30"
                  : "bg-white/3 text-[#475569] hover:text-[#94A3B8] border border-white/5"
              )}
            >
              {p}
            </button>
          ))}
          <div className="w-px h-4 bg-white/5 mx-2" />
          <div className="flex items-center gap-1">
            {[5, 4, 3, 2, 1].map((star) => (
              <button
                key={star}
                onClick={() => setRatingFilter(ratingFilter === star ? undefined : star)}
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center text-yellow-500 transition-colors",
                  ratingFilter === star
                    ? "bg-yellow-500/20 border border-yellow-500/40"
                    : "bg-white/3 hover:bg-white/5"
                )}
              >
                <Star size={14} className="fill-current" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Review List */}
      <div className="p-8 flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto space-y-6">
          {isLoading && (
            <>
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-6 rounded-xl bg-[#0F0F1A] border border-white/5 space-y-4">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-20 w-full" />
                </div>
              ))}
            </>
          )}

          <AnimatePresence mode="popLayout">
            {!isLoading &&
              reviews.map((review, i) => (
                <motion.div
                  key={review.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: i * 0.04 }}
                  className="p-6 rounded-xl bg-[#0F0F1A] border border-white/5 hover:border-primary/20 transition-all group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                      <Badge
                        variant="outline"
                        className={cn(
                          "uppercase text-[10px] py-1 px-2 flex items-center gap-1.5 border-white/5",
                          review.platform === "GOOGLE"
                            ? "text-blue-400 bg-blue-500/5"
                            : review.platform === "YELP"
                            ? "text-red-400 bg-red-500/5"
                            : "text-green-400 bg-green-500/5"
                        )}
                      >
                        {review.platform}
                      </Badge>
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, j) => (
                          <Star
                            key={j}
                            size={12}
                            className={cn(
                              j < review.rating
                                ? "text-yellow-500 fill-current"
                                : "text-[#475569]"
                            )}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-bold text-[#475569] uppercase tracking-wide">
                        {new Date(review.reviewedAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      {review.sentiment === "NEGATIVE" && (
                        <Badge className="bg-red-500/10 text-red-500 border-none text-[10px] font-bold">
                          CRITICAL
                        </Badge>
                      )}
                      <StatusBadge status={review.status} />
                    </div>
                  </div>

                  <div className="flex gap-4 mb-6">
                    <Avatar className="h-10 w-10 border border-white/5">
                      <AvatarFallback className="bg-primary/20 text-primary text-xs font-bold">
                        {getInitials(review.reviewerName)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-bold text-white mb-0.5">
                        {review.reviewerName ?? "Anonymous"}
                      </div>
                      <div className="text-xs text-[#475569]">{review.location?.name}</div>
                    </div>
                  </div>

                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">{review.body}</p>

                  <div className="p-4 rounded-lg bg-white/2 border border-white/5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Sparkles size={14} className="text-primary" />
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
                          AI Reply Draft
                        </span>
                      </div>
                      <button
                        onClick={() => handleRegenerate(review)}
                        disabled={regenerating[review.id]}
                        className="text-[10px] font-bold text-[#475569] hover:text-white flex items-center gap-1 transition-colors disabled:opacity-50"
                      >
                        <RefreshCw size={10} className={cn(regenerating[review.id] && "animate-spin")} />
                        REGENERATE
                      </button>
                    </div>

                    <textarea
                      value={getDraft(review)}
                      onChange={(e) =>
                        setEditingDrafts((d) => ({ ...d, [review.id]: e.target.value }))
                      }
                      onBlur={() => handleSaveDraft(review)}
                      rows={3}
                      className="w-full text-sm text-white leading-relaxed bg-transparent outline-none focus:ring-1 focus:ring-primary/20 rounded p-2 transition-all resize-none"
                      placeholder="AI draft will appear here…"
                    />

                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(getDraft(review))
                            toast.success("Copied to clipboard")
                          }}
                          className="flex items-center gap-1.5 text-[11px] font-bold text-[#475569] hover:text-white transition-colors"
                        >
                          <Copy size={13} />
                          COPY
                        </button>
                        {review.status !== "IGNORED" && (
                          <button
                            onClick={() => handleIgnore(review.id)}
                            className="flex items-center gap-1.5 text-[11px] font-bold text-[#475569] hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={13} />
                            IGNORE
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-[10px] font-bold text-[#475569]">
                          {getDraft(review).length} chars
                        </span>
                        {review.status !== "PUBLISHED" && (
                          <Button
                            size="sm"
                            onClick={() => handlePublish(review)}
                            disabled={publishing[review.id] || !getDraft(review)}
                            className="h-8 bg-primary hover:bg-primary/90 text-white font-bold gap-2 text-xs"
                          >
                            {publishing[review.id] ? "Publishing…" : "Publish reply"}
                            <Send size={12} />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
          </AnimatePresence>

          {!isLoading && reviews.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-white/2 border border-white/5 flex items-center justify-center text-primary mb-6">
                <Check size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">All caught up!</h3>
              <p className="text-[#475569] max-w-xs">
                No reviews match your current filters. Adjust the filters or add a location to start
                collecting reviews.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function getInitials(name: string | null): string {
  if (!name) return "?"
  const parts = name.trim().split(" ")
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase()
}

function StatusBadge({ status }: { status: ReviewStatus }) {
  const map: Record<ReviewStatus, { label: string; className: string }> = {
    PENDING: { label: "Pending", className: "bg-amber-500/10 text-amber-500" },
    DRAFT_READY: { label: "Draft Ready", className: "bg-blue-500/10 text-blue-400" },
    APPROVED: { label: "Approved", className: "bg-green-500/10 text-green-400" },
    PUBLISHED: { label: "Published", className: "bg-primary/10 text-primary" },
    IGNORED: { label: "Ignored", className: "bg-white/5 text-[#475569]" },
  }
  const { label, className } = map[status]
  return (
    <Badge className={cn("border-none text-[10px] font-bold", className)}>{label}</Badge>
  )
}
