"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import Link from "next/link"
import Image from "next/image"
import { Eye, EyeOff, Loader2, Mail, Lock, User, Phone, ChevronDown, Check, Sparkles } from "lucide-react"

const registerSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  countryCode: z.string().min(1, "Required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  acceptTerms: z.boolean().refine((val) => val === true, "You must accept the terms"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

type RegisterFormData = z.infer<typeof registerSchema>

const countryCodes = [
  { code: "+255", flag: "🇹🇿", country: "Tanzania" },
  { code: "+1", flag: "🇺🇸", country: "USA" },
  { code: "+44", flag: "🇬🇧", country: "UK" },
  { code: "+49", flag: "🇩🇪", country: "Germany" },
  { code: "+33", flag: "🇫🇷", country: "France" },
  { code: "+39", flag: "🇮🇹", country: "Italy" },
  { code: "+31", flag: "🇳🇱", country: "Netherlands" },
  { code: "+61", flag: "🇦🇺", country: "Australia" },
  { code: "+65", flag: "🇸🇬", country: "Singapore" },
  { code: "+971", flag: "🇦🇪", country: "UAE" },
]

function getPasswordStrength(password: string): { score: number; label: string; color: string } {
  let score = 0
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[^a-zA-Z0-9]/.test(password)) score++

  if (score <= 1) return { score: 1, label: "Weak", color: "#E05C3A" }
  if (score === 2) return { score: 2, label: "Fair", color: "#F59E0B" }
  if (score === 3) return { score: 3, label: "Good", color: "#C9A84C" }
  if (score >= 4) return { score: 4, label: "Strong", color: "#10B981" }
  return { score: 0, label: "", color: "#6B6560" }
}

export function RegisterClient() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: "", color: "#6B6560" })

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      countryCode: "+255",
    },
  })

  const password = watch("password", "")

  useEffect(() => {
    setPasswordStrength(getPasswordStrength(password))
  }, [password])

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true)

    // TODO: Replace with → POST /api/auth/register/
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      console.log("Register data:", data)
      setIsSuccess(true)
    } catch {
      console.error("Registration failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex bg-[#0a0a0a]">
      {/* Left: Form */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 overflow-y-auto"
      >
        <div className="w-full max-w-md py-8">
          {/* Logo */}
          <Link href="/" className="inline-block mb-8">
            <span className="font-serif text-2xl text-[#C9A84C]">FOCUS</span>
          </Link>

          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                {/* Confetti-like particles */}
                <div className="relative mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="w-24 h-24 rounded-full bg-[#C9A84C]/20 flex items-center justify-center mx-auto"
                  >
                    <Sparkles className="w-12 h-12 text-[#C9A84C]" />
                  </motion.div>
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0.5],
                        x: Math.cos((i * Math.PI) / 4) * 80,
                        y: Math.sin((i * Math.PI) / 4) * 80,
                      }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                      className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-[#C9A84C]"
                    />
                  ))}
                </div>
                <h2 className="font-serif text-3xl text-[#F5F0E8] mb-4">Welcome to Focus Zanzibar!</h2>
                <p className="text-[#6B6560] mb-8">Please check your email to verify your account.</p>
                <Link
                  href="/auth/login"
                  className="inline-block bg-[#C9A84C] text-[#0a0a0a] px-8 py-4 rounded-full font-medium hover:bg-[#C9A84C]/90 transition-colors"
                >
                  Go to Login
                </Link>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Header */}
                <div className="mb-8">
                  <h1 className="font-serif text-3xl lg:text-4xl text-[#F5F0E8] mb-2">Create account</h1>
                  <p className="text-[#6B6560]">Start your African adventure today</p>
                </div>

                {/* Form Card */}
                <div className="bg-[rgba(255,255,255,0.04)] backdrop-blur-xl border border-[rgba(255,255,255,0.08)] rounded-2xl p-8">
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm text-[#F5F0E8]/80 mb-2">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6560]" />
                        <input
                          {...register("fullName")}
                          type="text"
                          placeholder="John Doe"
                          className={`w-full bg-[#111111] border rounded-lg pl-12 pr-4 py-3.5 text-[#F5F0E8] placeholder:text-[#6B6560] focus:outline-none transition-colors ${
                            errors.fullName ? "border-[#E05C3A]" : "border-[#222222] focus:border-[#C9A84C]"
                          }`}
                        />
                      </div>
                      {errors.fullName && (
                        <p className="text-xs text-[#E05C3A] mt-1">{errors.fullName.message}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm text-[#F5F0E8]/80 mb-2">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6560]" />
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="you@example.com"
                          className={`w-full bg-[#111111] border rounded-lg pl-12 pr-4 py-3.5 text-[#F5F0E8] placeholder:text-[#6B6560] focus:outline-none transition-colors ${
                            errors.email ? "border-[#E05C3A]" : "border-[#222222] focus:border-[#C9A84C]"
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="text-xs text-[#E05C3A] mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm text-[#F5F0E8]/80 mb-2">Phone Number</label>
                      <div className="flex gap-2">
                        <div className="relative w-28">
                          <select
                            {...register("countryCode")}
                            className="w-full bg-[#111111] border border-[#222222] rounded-lg px-3 py-3.5 text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] appearance-none cursor-pointer"
                          >
                            {countryCodes.map((cc) => (
                              <option key={cc.code} value={cc.code}>
                                {cc.flag} {cc.code}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6560] pointer-events-none" />
                        </div>
                        <div className="relative flex-1">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6560]" />
                          <input
                            {...register("phone")}
                            type="tel"
                            placeholder="712 345 678"
                            className={`w-full bg-[#111111] border rounded-lg pl-12 pr-4 py-3.5 text-[#F5F0E8] placeholder:text-[#6B6560] focus:outline-none transition-colors ${
                              errors.phone ? "border-[#E05C3A]" : "border-[#222222] focus:border-[#C9A84C]"
                            }`}
                          />
                        </div>
                      </div>
                      {errors.phone && (
                        <p className="text-xs text-[#E05C3A] mt-1">{errors.phone.message}</p>
                      )}
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm text-[#F5F0E8]/80 mb-2">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6560]" />
                        <input
                          {...register("password")}
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a strong password"
                          className={`w-full bg-[#111111] border rounded-lg pl-12 pr-12 py-3.5 text-[#F5F0E8] placeholder:text-[#6B6560] focus:outline-none transition-colors ${
                            errors.password ? "border-[#E05C3A]" : "border-[#222222] focus:border-[#C9A84C]"
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B6560] hover:text-[#F5F0E8]"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      {/* Password Strength */}
                      {password && (
                        <div className="mt-2">
                          <div className="flex gap-1 mb-1">
                            {[1, 2, 3, 4].map((level) => (
                              <motion.div
                                key={level}
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                className="h-1 flex-1 rounded-full"
                                style={{
                                  backgroundColor:
                                    level <= passwordStrength.score ? passwordStrength.color : "#222222",
                                }}
                              />
                            ))}
                          </div>
                          <p className="text-xs" style={{ color: passwordStrength.color }}>
                            {passwordStrength.label}
                          </p>
                        </div>
                      )}
                      {errors.password && (
                        <p className="text-xs text-[#E05C3A] mt-1">{errors.password.message}</p>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-sm text-[#F5F0E8]/80 mb-2">Confirm Password</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6560]" />
                        <input
                          {...register("confirmPassword")}
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          className={`w-full bg-[#111111] border rounded-lg pl-12 pr-12 py-3.5 text-[#F5F0E8] placeholder:text-[#6B6560] focus:outline-none transition-colors ${
                            errors.confirmPassword ? "border-[#E05C3A]" : "border-[#222222] focus:border-[#C9A84C]"
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B6560] hover:text-[#F5F0E8]"
                        >
                          {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-xs text-[#E05C3A] mt-1">{errors.confirmPassword.message}</p>
                      )}
                    </div>

                    {/* Terms */}
                    <div className="flex items-start gap-3">
                      <div className="relative mt-0.5">
                        <input
                          {...register("acceptTerms")}
                          type="checkbox"
                          className="peer w-5 h-5 appearance-none bg-[#111111] border border-[#222222] rounded cursor-pointer checked:bg-[#C9A84C] checked:border-[#C9A84C] transition-colors"
                        />
                        <Check className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-[#0a0a0a] pointer-events-none opacity-0 peer-checked:opacity-100" />
                      </div>
                      <label className="text-sm text-[#6B6560]">
                        I agree to the{" "}
                        <Link href="/terms" className="text-[#C9A84C] hover:underline">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="text-[#C9A84C] hover:underline">
                          Privacy Policy
                        </Link>
                      </label>
                    </div>
                    {errors.acceptTerms && (
                      <p className="text-xs text-[#E05C3A]">{errors.acceptTerms.message}</p>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-[#C9A84C] text-[#0a0a0a] py-4 rounded-full font-medium hover:bg-[#C9A84C]/90 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Creating account...
                        </>
                      ) : (
                        "Create Account"
                      )}
                    </button>
                  </form>

                  {/* Login Link */}
                  <p className="text-center mt-6 text-[#6B6560]">
                    Already have an account?{" "}
                    <Link href="/auth/login" className="text-[#C9A84C] hover:text-[#C9A84C]/80">
                      Sign in
                    </Link>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Right: Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="hidden lg:block w-1/2 relative"
      >
        <Image
          src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&q=80"
          alt="African safari"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent" />
      </motion.div>
    </div>
  )
}
