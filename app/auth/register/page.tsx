import { Metadata } from "next"
import { RegisterClient } from "./register-client"

export const metadata: Metadata = {
  title: "Register | Focus Zanzibar Tours & Safaris",
  description: "Create your Focus Zanzibar account to start booking amazing African adventures",
}

export default function RegisterPage() {
  return <RegisterClient />
}
