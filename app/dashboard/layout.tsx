"use client"

import { ReactNode, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  LayoutDashboard, 
  Map, 
  Heart, 
  User, 
  CreditCard, 
  Bell, 
  Settings, 
  LogOut,
  Menu,
  X
} from "lucide-react"

interface DashboardLayoutProps {
  children: ReactNode
}

const sidebarLinks = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
  { href: "/dashboard/bookings", icon: Map, label: "My Bookings" },
  { href: "/dashboard/wishlist", icon: Heart, label: "Wishlist" },
  { href: "/dashboard/profile", icon: User, label: "Profile" },
  { href: "/dashboard/payments", icon: CreditCard, label: "Payments" },
  { href: "/dashboard/notifications", icon: Bell, label: "Notifications" },
  { href: "/dashboard/settings", icon: Settings, label: "Settings" },
]

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard"
    return pathname.startsWith(href)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-[#222222] bg-[#111111] px-6 pb-4">
          {/* Logo */}
          <div className="flex h-20 items-center">
            <Link href="/" className="font-serif text-2xl text-[#C9A84C]">
              FOCUS
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex flex-1 flex-col">
            <ul className="flex flex-1 flex-col gap-y-2">
              {sidebarLinks.map((link) => {
                const active = isActive(link.href)
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`group relative flex items-center gap-x-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? "text-[#C9A84C]"
                          : "text-[#6B6560] hover:text-[#F5F0E8] hover:bg-[#161616]"
                      }`}
                    >
                      {/* Active indicator pill */}
                      {active && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute inset-0 bg-[#C9A84C]/10 rounded-lg border border-[#C9A84C]/30"
                        />
                      )}
                      <link.icon className="w-5 h-5 relative z-10" />
                      <span className="relative z-10">{link.label}</span>
                    </Link>
                  </li>
                )
              })}

              {/* Logout at bottom */}
              <li className="mt-auto">
                <button
                  onClick={() => {
                    // TODO: Replace with logout API call
                    window.location.href = "/"
                  }}
                  className="flex w-full items-center gap-x-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#6B6560] hover:text-[#E05C3A] hover:bg-[#E05C3A]/10 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  Logout
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="sticky top-0 z-40 flex items-center gap-x-4 bg-[#0a0a0a]/95 backdrop-blur-sm px-4 py-4 lg:hidden border-b border-[#222222]">
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 text-[#F5F0E8]"
        >
          <Menu className="w-6 h-6" />
        </button>
        <Link href="/" className="font-serif text-xl text-[#C9A84C]">
          FOCUS
        </Link>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-64 bg-[#111111] border-r border-[#222222] lg:hidden"
            >
              <div className="flex h-20 items-center justify-between px-6">
                <Link href="/" className="font-serif text-2xl text-[#C9A84C]">
                  FOCUS
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-[#6B6560]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="px-4">
                <ul className="space-y-1">
                  {sidebarLinks.map((link) => {
                    const active = isActive(link.href)
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center gap-x-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                            active
                              ? "text-[#C9A84C] bg-[#C9A84C]/10"
                              : "text-[#6B6560] hover:text-[#F5F0E8] hover:bg-[#161616]"
                          }`}
                        >
                          <link.icon className="w-5 h-5" />
                          {link.label}
                        </Link>
                      </li>
                    )
                  })}
                  <li className="pt-4 border-t border-[#222222] mt-4">
                    <button
                      onClick={() => {
                        window.location.href = "/"
                      }}
                      className="flex w-full items-center gap-x-3 rounded-lg px-3 py-3 text-sm font-medium text-[#6B6560] hover:text-[#E05C3A]"
                    >
                      <LogOut className="w-5 h-5" />
                      Logout
                    </button>
                  </li>
                </ul>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="lg:pl-64">
        <div className="px-4 py-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#111111] border-t border-[#222222] lg:hidden z-40">
        <nav className="flex justify-around py-2">
          {sidebarLinks.slice(0, 5).map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex flex-col items-center gap-1 px-3 py-2 transition-colors ${
                  active ? "text-[#C9A84C]" : "text-[#6B6560]"
                }`}
              >
                <link.icon className="w-5 h-5" />
                <span className="text-[10px]">{link.label.split(" ")[0]}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
