import { Metadata } from "next"
import { ForgotPasswordClient } from "./forgot-password-client"

export const metadata: Metadata = {
  title: "Reset Password | Focus Zanzibar Tours & Safaris",
  description: "Reset your Focus Zanzibar account password",
}

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />
}
