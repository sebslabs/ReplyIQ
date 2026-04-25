"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { fadeUp, stagger } from "@/lib/motion"
import { Eye, EyeOff } from "lucide-react"
import { createClient } from "@/lib/auth"
import { toast } from "sonner"

export default function LoginPage() {
  return (
    <React.Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#080810]">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary" />
      </div>
    }>
      <LoginContent />
    </React.Suspense>
  )
}

function LoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const isSignup = searchParams.get("signup") === "true"

  const [showPassword, setShowPassword] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    password: "",
  })

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const supabase = createClient()

    if (isSignup) {
      const { error } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: { data: { name: form.name } },
      })
      if (error) {
        toast.error(error.message)
        setLoading(false)
        return
      }
      toast.success("Account created! Check your email to confirm.")
      router.push("/dashboard")
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      })
      if (error) {
        toast.error(error.message)
        setLoading(false)
        return
      }
      router.push("/dashboard")
    }
  }

  async function handleGoogleSignIn() {
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/dashboard` },
    })
    if (error) toast.error(error.message)
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-[45%_55%]">
      {/* LEFT PANEL */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-[#080810] relative overflow-hidden border-r border-white/5">
        <Link href="/" className="flex items-center gap-2 z-10">
          <div className="w-8 h-8 bg-primary rounded-tr-lg rounded-bl-sm rounded-tl-sm rounded-br-sm flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white/40 rounded-sm" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">ReplyIQ</span>
        </Link>

        <div className="relative z-10 max-w-lg">
          <div className="text-[80px] font-black text-primary leading-none mb-8 opacity-20">"</div>
          <blockquote className="text-3xl font-bold text-white mb-10 leading-snug">
            ReplyIQ is the first tool I've used that genuinely sounds like me. Our response rate
            went from 8% to 100%.
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-white">
              SK
            </div>
            <div>
              <div className="font-bold text-white">Sarah K..</div>
              <div className="text-sm text-[#475569]">Practice Manager · Smile Dental Clinic</div>
              <div className="flex gap-0.5 mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-3 h-3 text-yellow-500 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-100px] left-[10%] right-[10%] p-6 rounded-2xl bg-[#0F0F1A] border border-white/10 shadow-2xl opacity-40 rotate-[-2deg]"
        >
          <div className="h-4 bg-white/5 w-1/3 rounded mb-4" />
          <div className="h-4 bg-white/5 w-2/3 rounded mb-4" />
          <div className="h-4 bg-white/5 w-1/2 rounded" />
        </motion.div>
        <div className="absolute bottom-[-20%] left-[-20%] w-[500px] h-[500px] bg-primary/10 blur-[100px] pointer-events-none" />
      </div>

      {/* RIGHT PANEL */}
      <div className="flex flex-col items-center justify-center p-8 md:p-12 bg-[#0A0A12] relative overflow-hidden">
        <motion.div
          className="w-full max-w-[400px]"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center md:text-left mb-10">
            <h1 className="text-3xl font-black text-white mb-2">
              {isSignup ? "Create your account" : "Welcome back"}
            </h1>
            <p className="text-[#94A3B8]">
              {isSignup ? "Start your 14-day free trial today." : "Sign in to your ReplyIQ account"}
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-6">
            <Button
              type="button"
              onClick={handleGoogleSignIn}
              variant="outline"
              className="w-full h-12 bg-white text-black border-none gap-3 font-bold hover:bg-white/90 transition-all hover:scale-[1.01] shadow-lg dark:bg-white dark:text-black dark:hover:bg-white/90"
            >
              <svg width="20" height="20" viewBox="0 0 18 18">
                <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4" />
                <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853" />
                <path d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05" />
                <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z" fill="#EA4335" />
              </svg>
              {isSignup ? "Sign up with Google" : "Continue with Google"}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/5" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#0A0A12] px-2 text-[#475569] font-bold">or</span>
              </div>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {isSignup && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Full Name
                  </label>
                  <Input
                    placeholder="John Smith"
                    value={form.name}
                    onChange={set("name")}
                    className="bg-white/[0.03] border-white/5 focus:ring-2 focus:ring-primary/20 h-11"
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  Email address
                </label>
                <Input
                  type="email"
                  placeholder="name@company.com"
                  value={form.email}
                  onChange={set("email")}
                  required
                  className="bg-white/[0.03] border-white/5 focus:ring-2 focus:ring-primary/20 h-11"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Password
                  </label>
                  {!isSignup && (
                    <a href="#" className="text-xs text-primary font-bold hover:underline">
                      Forgot?
                    </a>
                  )}
                </div>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={set("password")}
                    required
                    minLength={6}
                    className="bg-white/[0.03] border-white/5 focus:ring-2 focus:ring-primary/20 h-11 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#475569] hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 bg-primary hover:bg-primary/90 text-white font-bold transition-transform hover:scale-[1.01] mt-6"
              >
                {loading ? "Please wait…" : isSignup ? "Create account" : "Sign in"}
              </Button>
            </form>

            <div className="text-center mt-8">
              <Link
                href={isSignup ? "/login" : "/login?signup=true"}
                className="text-sm text-[#475569] hover:text-white transition-colors"
              >
                {isSignup
                  ? "Already have an account? Sign in →"
                  : "Don't have an account? Sign up →"}
              </Link>
            </div>
          </motion.div>
        </motion.div>

        <Link href="/" className="lg:hidden absolute top-8 left-8 flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-tr-lg rounded-bl-sm rounded-tl-sm rounded-br-sm flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white/40 rounded-sm" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">ReplyIQ</span>
        </Link>
      </div>
    </div>
  )
}
