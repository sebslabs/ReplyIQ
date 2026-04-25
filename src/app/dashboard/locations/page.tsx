"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLocations } from "@/hooks/useLocations"
import { locations as locationsApi } from "@/lib/api"
import type { Location } from "@/types"
import {
  MapPin,
  Plus,
  Search,
  Star,
  MessageSquare,
  MoreVertical,
  Globe,
  ChevronRight,
  Filter,
  Loader2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Skeleton } from "@/components/ui/skeleton"
import { fadeUp, stagger } from "@/lib/motion"
import { toast } from "sonner"

export default function LocationsPage() {
  const { locations, isLoading, mutate } = useLocations()
  const [search, setSearch] = React.useState("")
  const [showAdd, setShowAdd] = React.useState(false)
  const [editingLocation, setEditingLocation] = React.useState<Location | null>(null)
  const [connectingGoogle, setConnectingGoogle] = React.useState<Location | null>(null)
  const [deleting, setDeleting] = React.useState<string | null>(null)

  const filtered = locations.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      (l.address ?? "").toLowerCase().includes(search.toLowerCase())
  )

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to remove this location?")) return
    setDeleting(id)
    try {
      await locationsApi.delete(id)
      toast.success("Location removed")
      mutate()
    } catch {
      toast.error("Failed to remove location")
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-4xl font-black text-white tracking-tighter">Locations</h1>
          <p className="text-[#94A3B8]">
            Manage and monitor reputation across all your business locations.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <Button
            onClick={() => setShowAdd(true)}
            className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 rounded-lg shadow-lg shadow-primary/20"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add New Location
          </Button>
        </motion.div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: "Total Locations",
            value: isLoading ? "—" : String(locations.length),
            icon: MapPin,
            color: "text-blue-400",
          },
          {
            label: "Active Locations",
            value: isLoading ? "—" : String(locations.filter((l) => l.isActive).length),
            icon: Star,
            color: "text-yellow-400",
          },
          {
            label: "Total Reviews",
            value: isLoading
              ? "—"
              : locations.reduce((sum, l) => sum + (l._count?.reviews ?? 0), 0).toLocaleString(),
            icon: MessageSquare,
            color: "text-primary",
          },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.1 + i * 0.1 }}
            className="p-6 rounded-2xl bg-white/2 border border-white/5 flex items-center justify-between hover:bg-white/4 transition-all"
          >
            <div>
              <p className="text-xs font-bold text-[#475569] uppercase tracking-widest mb-1">
                {stat.label}
              </p>
              <p className="text-2xl font-black text-white">{stat.value}</p>
            </div>
            <div className={cn("p-3 rounded-xl bg-white/5", stat.color)}>
              <stat.icon size={20} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-100">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#475569]" />
          <Input
            placeholder="Search locations…"
            className="pl-10 h-11 bg-white/2 border-white/5 text-white placeholder:text-[#475569] focus:border-primary/50"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Locations Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#0F0F1A] border border-white/5 space-y-4">
              <Skeleton className="h-12 w-12 rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-16 w-full" />
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {filtered.map((loc) => (
            <LocationCard
              key={loc.id}
              location={loc}
              onEdit={() => setEditingLocation(loc)}
              onConnectGoogle={() => setConnectingGoogle(loc)}
              onDelete={handleDelete}
              isDeleting={deleting === loc.id}
            />
          ))}

          {/* Add card */}
          <motion.button
            variants={fadeUp}
            onClick={() => setShowAdd(true)}
            className="p-6 rounded-2xl border border-dashed border-white/10 flex flex-col items-center justify-center gap-4 group hover:bg-primary/5 hover:border-primary/40 transition-all min-h-75"
          >
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
              <Plus size={32} className="text-[#475569] group-hover:text-white" />
            </div>
            <div className="text-center">
              <p className="font-bold text-white mb-1">Add Another Location</p>
              <p className="text-xs text-[#475569]">Scale your business oversight instantly.</p>
            </div>
          </motion.button>
        </motion.div>
      )}

      <AddLocationModal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        onCreated={() => {
          mutate()
          setShowAdd(false)
        }}
      />

      <EditLocationModal
        location={editingLocation}
        onClose={() => setEditingLocation(null)}
        onUpdated={() => {
          mutate()
          setEditingLocation(null)
        }}
      />

      <ConnectGoogleModal
        location={connectingGoogle}
        onClose={() => setConnectingGoogle(null)}
        onConnected={() => {
          mutate()
          setConnectingGoogle(null)
        }}
      />
    </div>
  )
}

function LocationCard({
  location,
  onEdit,
  onConnectGoogle,
  onDelete,
  isDeleting,
}: {
  location: Location
  onEdit: () => void
  onConnectGoogle: () => void
  onDelete: (id: string) => void
  isDeleting: boolean
}) {
  const platforms = [
    location.googlePlaceId && "Google",
    location.yelpBusinessId && "Yelp",
    location.tripadvisorId && "Tripadvisor",
  ].filter(Boolean) as string[]

  return (
    <motion.div
      variants={fadeUp}
      className="p-6 rounded-2xl bg-[#0F0F1A] border border-white/5 group hover:border-primary/40 transition-all flex flex-col relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <MapPin size={24} />
          </div>
          <div>
            <h3 className="font-bold text-white group-hover:text-primary transition-colors">
              {location.name}
            </h3>
            <p className="text-xs text-[#475569] flex items-center mt-0.5">
              <Globe size={10} className="mr-1" />
              {location.address ?? "No address"}
            </p>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0 text-[#475569] hover:text-white">
              {isDeleting ? <Loader2 size={16} className="animate-spin" /> : <MoreVertical size={16} />}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-[#0F0F1A] border-white/10 text-white">
            <DropdownMenuItem onClick={onEdit} className="cursor-pointer">
              Edit Details
            </DropdownMenuItem>
            {!location.googlePlaceId && (
              <DropdownMenuItem onClick={onConnectGoogle} className="cursor-pointer text-blue-400">
                Connect Google
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              className="text-red-400 hover:bg-red-400/10 cursor-pointer"
              onClick={() => onDelete(location.id)}
            >
              Delete Location
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-3 rounded-xl bg-white/2 border border-white/5">
          <p className="text-[10px] font-bold text-[#475569] uppercase tracking-widest mb-1">
            Reviews
          </p>
          <div className="flex items-center gap-1.5">
            <MessageSquare size={16} className="text-primary" />
            <span className="text-lg font-black text-white">
              {location._count?.reviews ?? 0}
            </span>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-white/2 border border-white/5">
          <p className="text-[10px] font-bold text-[#475569] uppercase tracking-widest mb-1">
            Platforms
          </p>
          <div className="flex items-center gap-1.5">
            <Globe size={16} className="text-blue-400" />
            <span className="text-lg font-black text-white">{platforms.length || "—"}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-[#475569] uppercase tracking-widest">
            Connected Platforms
          </p>
          <div className="flex gap-1 text-xs text-[#475569]">
            {platforms.length > 0 ? platforms.join(", ") : "None"}
          </div>
        </div>

        <div className="pt-4 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "w-2 h-2 rounded-full",
                location.isActive
                  ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
                  : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
              )}
            />
            <span className="text-[10px] font-bold text-white uppercase tracking-widest">
              {location.isActive ? "Active" : "Inactive"}
            </span>
          </div>
          <Button onClick={onEdit} variant="link" className="h-auto p-0 text-primary text-xs font-bold group/btn">
            Manage{" "}
            <ChevronRight
              size={14}
              className="ml-1 group-hover/btn:translate-x-1 transition-transform"
            />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

function AddLocationModal({
  open,
  onClose,
  onCreated,
}: {
  open: boolean
  onClose: () => void
  onCreated: () => void
}) {
  const [name, setName] = React.useState("")
  const [address, setAddress] = React.useState("")
  const [loading, setLoading] = React.useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setLoading(true)
    try {
      await locationsApi.create({ name: name.trim(), address: address.trim() || undefined })
      toast.success("Location added")
      setName("")
      setAddress("")
      onCreated()
    } catch {
      toast.error("Failed to add location")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#0F0F1A] border-white/10 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Add Location</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#475569] uppercase tracking-widest">
              Business Name *
            </label>
            <Input
              placeholder="Smile Dental Clinic"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="bg-white/2 border-white/5 focus:border-primary/40 h-11"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#475569] uppercase tracking-widest">
              Address
            </label>
            <Input
              placeholder="123 Main St, London"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="bg-white/2 border-white/5 focus:border-primary/40 h-11"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-white/10 text-[#94A3B8] hover:text-white"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading || !name.trim()}
              className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold"
            >
              {loading ? <Loader2 size={16} className="animate-spin mr-2" /> : null}
              Add Location
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function EditLocationModal({
  location,
  onClose,
  onUpdated,
}: {
  location: Location | null
  onClose: () => void
  onUpdated: () => void
}) {
  const [name, setName] = React.useState("")
  const [address, setAddress] = React.useState("")
  const [isActive, setIsActive] = React.useState(true)
  const [loading, setLoading] = React.useState(false)

  React.useEffect(() => {
    if (location) {
      setName(location.name)
      setAddress(location.address ?? "")
      setIsActive(location.isActive)
    }
  }, [location])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!location || !name.trim()) return
    setLoading(true)
    try {
      await locationsApi.update(location.id, {
        name: name.trim(),
        address: address.trim() || undefined,
        isActive,
      })
      toast.success("Location updated")
      onUpdated()
    } catch {
      toast.error("Failed to update location")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={!!location} onOpenChange={onClose}>
      <DialogContent className="bg-[#0F0F1A] border-white/10 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Edit Location</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#475569] uppercase tracking-widest">
              Business Name *
            </label>
            <Input
              placeholder="Smile Dental Clinic"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="bg-white/2 border-white/5 focus:border-primary/40 h-11"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#475569] uppercase tracking-widest">
              Address
            </label>
            <Input
              placeholder="123 Main St, London"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="bg-white/2 border-white/5 focus:border-primary/40 h-11"
            />
          </div>
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/2 border border-white/5">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-white uppercase tracking-widest">Active Status</p>
              <p className="text-[10px] text-[#475569]">Enable/disable review polling</p>
            </div>
            <button
              type="button"
              onClick={() => setIsActive(!isActive)}
              className={cn(
                "w-12 h-6 rounded-full transition-all relative p-1",
                isActive ? "bg-primary" : "bg-[#475569]"
              )}
            >
              <div className={cn("w-4 h-4 bg-white rounded-full transition-all", isActive ? "ml-6" : "ml-0")} />
            </button>
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-white/10 text-[#94A3B8] hover:text-white"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading || !name.trim()}
              className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold"
            >
              {loading ? <Loader2 size={16} className="animate-spin mr-2" /> : null}
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function ConnectGoogleModal({
  location,
  onClose,
  onConnected,
}: {
  location: Location | null
  onClose: () => void
  onConnected: () => void
}) {
  const [placeId, setPlaceId] = React.useState("")
  const [loading, setLoading] = React.useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!location || !placeId.trim()) return
    setLoading(true)
    try {
      // Connect Google placeholder call as requested
      await locationsApi.connectGoogle(location.id, {
        googlePlaceId: placeId.trim(),
        googleToken: "placeholder_token",
      })
      toast.success("Google connected successfully")
      onConnected()
    } catch {
      toast.error("Failed to connect Google")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={!!location} onOpenChange={onClose}>
      <DialogContent className="bg-[#0F0F1A] border-white/10 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Connect Google Business</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <p className="text-xs text-[#94A3B8] leading-relaxed">
            Enter your Google Place ID to start syncing reviews for <strong>{location?.name}</strong>.
          </p>
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#475569] uppercase tracking-widest">
              Google Place ID
            </label>
            <Input
              placeholder="ChIJa7zC6... (Get from Google Maps)"
              value={placeId}
              onChange={(e) => setPlaceId(e.target.value)}
              required
              className="bg-white/2 border-white/5 focus:border-primary/40 h-11"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-white/10 text-[#94A3B8] hover:text-white"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading || !placeId.trim()}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold"
            >
              {loading ? <Loader2 size={16} className="animate-spin mr-2" /> : null}
              Connect Google
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

