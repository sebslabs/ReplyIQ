"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  User,
  Globe,
  Sparkles,
  Bell,
  Shield,
  RefreshCw,
  Loader2,
  Check,
  Smartphone,
  Mail,
  Fingerprint,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { fadeUp } from "@/lib/motion"
import { useSettings } from "@/hooks/useSettings"
import { settings as settingsApi } from "@/lib/api"
import { toast } from "sonner"
import { useAuth } from "@/hooks/useAuth"

export default function SettingsPage() {
  const { user } = useAuth()
  const { settings, isLoading, mutate } = useSettings()
  const [saving, setSaving] = React.useState(false)
  const [testingSlack, setTestingSlack] = React.useState(false)

  // Local state for form fields to allow editing before save
  const [formData, setFormData] = React.useState({
    tone: "PROFESSIONAL",
    customInstructions: "",
    language: "English",
    autoPublish: false,
    autoPublishMinRating: 4,
    emailAlerts: true,
    slackWebhook: "",
    slackAlerts: false,
    dailyDigest: true,
    weeklyDigest: false,
  })

  React.useEffect(() => {
    if (settings) {
      setFormData({
        tone: settings.tone,
        customInstructions: settings.customInstructions ?? "",
        language: settings.language,
        autoPublish: settings.autoPublish,
        autoPublishMinRating: settings.autoPublishMinRating,
        emailAlerts: settings.emailAlerts,
        slackWebhook: settings.slackWebhook ?? "",
        slackAlerts: settings.slackAlerts,
        dailyDigest: settings.dailyDigest,
        weeklyDigest: settings.weeklyDigest,
      })
    }
  }, [settings])

  async function handleSave() {
    setSaving(true)
    try {
      await settingsApi.update(formData as any)
      toast.success("Settings saved successfully")
      mutate()
    } catch {
      toast.error("Failed to save settings")
    } finally {
      setSaving(false)
    }
  }

  async function handleTestSlack() {
    if (!formData.slackWebhook) return toast.error("Enter a Slack webhook first")
    setTestingSlack(true)
    try {
      await settingsApi.testSlack(formData.slackWebhook)
      toast.success("Slack test message sent!")
    } catch {
      toast.error("Failed to send Slack test message")
    } finally {
      setTestingSlack(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="animate-spin text-primary" size={32} />
      </div>
    )
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-12">
        <h1 className="text-4xl font-black text-white tracking-tighter">Settings</h1>
        <p className="text-[#94A3B8] mt-2">
          Configure your profile, security, and global AI automation brain.
        </p>
      </motion.div>

      <Tabs defaultValue="profile" className="space-y-10">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
          <TabsList className="bg-[#0F0F1A] border border-white/5 p-1 h-auto w-full md:w-fit justify-start rounded-2xl">
            {[
              { id: "profile", label: "Profile", icon: User },
              { id: "ai", label: "AI Brain", icon: Sparkles },
              { id: "notifications", label: "Alerts", icon: Bell },
              { id: "security", label: "Security", icon: Shield },
            ].map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="gap-2 px-6 py-3 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-primary/20 transition-all font-bold text-xs uppercase tracking-widest text-[#475569]"
              >
                <tab.icon size={16} />
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </motion.div>

        {/* PROFILE TAB */}
        <TabsContent value="profile" className="space-y-8 outline-none">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2 space-y-6">
              <div className="p-8 rounded-3xl bg-[#0F0F1A] border border-white/5 space-y-8">
                <div className="flex items-center gap-8">
                  <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center text-3xl font-black text-white shadow-2xl shadow-primary/20">
                    {user?.email?.[0].toUpperCase() ?? "U"}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white">{user?.email?.split("@")[0]}</h3>
                    <p className="text-sm text-[#475569]">Growth Plan • Premium Member</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-[#475569] uppercase tracking-widest">
                      Email Address
                    </label>
                    <Input
                      value={user?.email ?? ""}
                      disabled
                      className="h-12 bg-white/[0.02] border-white/5 rounded-xl text-[#475569]"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-[#475569] uppercase tracking-widest">
                      Language
                    </label>
                    <Input
                      value={formData.language}
                      onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                      className="h-12 bg-white/[0.02] border-white/5 rounded-xl focus:border-primary/40"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-xl"
                >
                  {saving ? <Loader2 className="animate-spin mr-2" size={16} /> : null}
                  Save Changes
                </Button>
              </div>
            </div>
          </motion.div>
        </TabsContent>

        {/* AI BRAIN TAB */}
        <TabsContent value="ai" className="space-y-8 outline-none">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="max-w-3xl space-y-8">
            <div className="p-8 rounded-3xl bg-[#0F0F1A] border border-white/5 space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white">Auto-Publish</h3>
                  <p className="text-sm text-[#475569]">
                    AI will reply to {formData.autoPublishMinRating}+ star reviews automatically.
                  </p>
                </div>
                <Switch
                  checked={formData.autoPublish}
                  onCheckedChange={(checked) => setFormData({ ...formData, autoPublish: checked })}
                  className="data-[state=checked]:bg-primary"
                />
              </div>

              <div className="pt-8 border-t border-white/5">
                <h3 className="text-sm font-black text-[#475569] uppercase tracking-widest mb-4">
                  Response Tone
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {["PROFESSIONAL", "FRIENDLY", "FORMAL"].map((tone) => (
                    <div
                      key={tone}
                      onClick={() => setFormData({ ...formData, tone: tone as any })}
                      className={cn(
                        "p-4 rounded-xl border cursor-pointer transition-all",
                        formData.tone === tone
                          ? "border-primary bg-primary/5 text-white"
                          : "border-white/10 bg-white/[0.02] text-[#475569] hover:border-white/20"
                      )}
                    >
                      <div className="font-bold">{tone}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-white/5">
                <h3 className="text-sm font-black text-[#475569] uppercase tracking-widest mb-4">
                  Custom Instructions
                </h3>
                <textarea
                  value={formData.customInstructions}
                  onChange={(e) => setFormData({ ...formData, customInstructions: e.target.value })}
                  placeholder="e.g. Always mention our seasonal offers..."
                  rows={4}
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl p-4 text-white text-sm focus:border-primary/40 outline-none"
                />
              </div>

              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-xl"
              >
                {saving ? <Loader2 className="animate-spin mr-2" size={16} /> : null}
                Save AI Settings
              </Button>
            </div>
          </motion.div>
        </TabsContent>

        {/* NOTIFICATIONS TAB */}
        <TabsContent value="notifications" className="space-y-8 outline-none">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="max-w-3xl space-y-8">
            <div className="p-8 rounded-3xl bg-[#0F0F1A] border border-white/5 space-y-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white">Email Alerts</h4>
                    <p className="text-xs text-[#475569]">Receive instant email for new reviews.</p>
                  </div>
                  <Switch
                    checked={formData.emailAlerts}
                    onCheckedChange={(v) => setFormData({ ...formData, emailAlerts: v })}
                    className="data-[state=checked]:bg-primary"
                  />
                </div>

                <div className="pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-white">Slack Integration</h4>
                      <p className="text-xs text-[#475569]">Send notifications to your Slack channel.</p>
                    </div>
                    <Switch
                      checked={formData.slackAlerts}
                      onCheckedChange={(v) => setFormData({ ...formData, slackAlerts: v })}
                      className="data-[state=checked]:bg-primary"
                    />
                  </div>
                  <div className="space-y-4">
                    <Input
                      placeholder="Slack Webhook URL"
                      value={formData.slackWebhook}
                      onChange={(e) => setFormData({ ...formData, slackWebhook: e.target.value })}
                      className="bg-white/[0.02] border-white/5"
                    />
                    <Button
                      variant="outline"
                      onClick={handleTestSlack}
                      disabled={testingSlack || !formData.slackWebhook}
                      className="border-white/10 text-xs font-bold"
                    >
                      {testingSlack ? <Loader2 className="animate-spin mr-2" size={12} /> : null}
                      Test Slack Webhook
                    </Button>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-white">Daily Digest</h4>
                      <p className="text-xs text-[#475569]">Summary of activity every morning.</p>
                    </div>
                    <Switch
                      checked={formData.dailyDigest}
                      onCheckedChange={(v) => setFormData({ ...formData, dailyDigest: v })}
                      className="data-[state=checked]:bg-primary"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-white">Weekly Report</h4>
                      <p className="text-xs text-[#475569]">Full analytics overview every Monday.</p>
                    </div>
                    <Switch
                      checked={formData.weeklyDigest}
                      onCheckedChange={(v) => setFormData({ ...formData, weeklyDigest: v })}
                      className="data-[state=checked]:bg-primary"
                    />
                  </div>
                </div>
              </div>

              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 rounded-xl"
              >
                {saving ? <Loader2 className="animate-spin mr-2" size={16} /> : null}
                Save Notification Settings
              </Button>
            </div>
          </motion.div>
        </TabsContent>

        {/* SECURITY TAB */}
        <TabsContent value="security" className="space-y-8 outline-none">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="max-w-2xl space-y-6">
            <div className="p-8 rounded-3xl bg-[#0F0F1A] border border-white/5 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center">
                  <Fingerprint className="text-primary" size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Two-Factor Authentication</h3>
                  <p className="text-xs text-[#475569]">Add an extra layer of security to your account.</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-6 rounded-2xl bg-white/[0.04] border border-white/5">
                <div className="flex items-center gap-4">
                  <Smartphone className="text-[#475569]" size={20} />
                  <div className="text-sm font-bold text-white">SMS Authentication</div>
                </div>
                <Button variant="outline" className="h-9 text-xs border-white/10 bg-white/5">
                  Enable
                </Button>
              </div>

              <div className="flex items-center justify-between p-6 rounded-2xl bg-white/[0.04] border border-white/5">
                <div className="flex items-center gap-4">
                  <Mail className="text-[#475569]" size={20} />
                  <div className="text-sm font-bold text-white">Security Notifications</div>
                </div>
                <Switch defaultChecked className="data-[state=checked]:bg-primary" />
              </div>
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
