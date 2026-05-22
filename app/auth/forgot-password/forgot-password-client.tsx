"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import Link from "next/link"
import { Loader2, Mail, ArrowLeft, Check, Send } from "lucide-react"

const forgotSchema = z.object({
  email: z.string().email("Please enter a valid email"),
})

type ForgotFormData = z.infer<typeof forgotSchema>

export function ForgotPasswordClient() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<ForgotFormData>({
    resolver: zodResolver(forgotSchema),
  })

  const onSubmit = async (data: ForgotFormData) => {
    setIsLoading(true)

    // TODO: Replace with → POST /api/auth/password-reset/
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      console.log("Reset email sent to:", data.email)
      setIsSuccess(true)
    } catch {
      console.error("Failed to send reset email")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] p-6">
      <div className="w-full max-w-md">
        {/* Back Link */}
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-2 text-sm text-[#6B6560] hover:text-[#F5F0E8] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to login
        </Link>

        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[rgba(255,255,255,0.04)] backdrop-blur-xl border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6"
              >
                <Check className="w-10 h-10 text-emerald-400" />
              </motion.div>
              <h2 className="font-serif text-2xl text-[#F5F0E8] mb-3">Check your email</h2>
              <p className="text-[#6B6560] mb-6">
                {"We've sent a password reset link to "}
                <span className="text-[#F5F0E8]">{getValues("email")}</span>
              </p>
              <p className="text-sm text-[#6B6560]">
                {"Didn't receive the email? Check your spam folder or "}
                <button
                  onClick={() => setIsSuccess(false)}
                  className="text-[#C9A84C] hover:underline"
                >
                  try again
                </button>
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-full bg-[#C9A84C]/20 flex items-center justify-center mx-auto mb-6">
                  <Send className="w-8 h-8 text-[#C9A84C]" />
                </div>
                <h1 className="font-serif text-3xl text-[#F5F0E8] mb-2">Forgot password?</h1>
                <p className="text-[#6B6560]">
                  {"No worries, we'll send you reset instructions."}
                </p>
              </div>

              {/* Form Card */}
              <div className="bg-[rgba(255,255,255,0.04)] backdrop-blur-xl border border-[rgba(255,255,255,0.08)] rounded-2xl p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Email */}
                  <div>
                    <label className="block text-sm text-[#F5F0E8]/80 mb-2">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B6560]" />
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="Enter your email"
                        className={`w-full bg-[#111111] border rounded-lg pl-12 pr-4 py-3.5 text-[#F5F0E8] placeholder:text-[#6B6560] focus:outline-none transition-colors ${
                          errors.email
                            ? "border-[#E05C3A] focus:border-[#E05C3A]"
                            : "border-[#222222] focus:border-[#C9A84C]"
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-xs text-[#E05C3A] mt-1"
                      >
                        {errors.email.message}
                      </motion.p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#C9A84C] text-[#0a0a0a] py-4 rounded-full font-medium hover:bg-[#C9A84C]/90 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Reset Link"
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
