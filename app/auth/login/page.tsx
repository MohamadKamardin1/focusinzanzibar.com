import { Metadata } from "next"
import { LoginClient } from "./login-client"

export const metadata: Metadata = {
  title: "Login | Focus Zanzibar Tours & Safaris",
  description: "Sign in to your Focus Zanzibar account to manage bookings and view your trips",
}

export default function LoginPage() {
  return <LoginClient />
}
