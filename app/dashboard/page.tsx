"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  CreditCard, 
  Bell,
  ChevronRight,
  Star,
  Download
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Mock user data
const mockUser = {
  name: "Sarah Johnson",
  email: "sarah.johnson@email.com",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  memberSince: "2024",
  loyaltyPoints: 2450
}

// Mock upcoming bookings
const upcomingBookings = [
  {
    id: "BK001",
    tourName: "Spice Farm Adventure",
    date: "2026-05-15",
    time: "09:00 AM",
    guests: 2,
    status: "confirmed",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop",
    price: 180
  },
  {
    id: "BK002",
    tourName: "Sunset Dhow Cruise",
    date: "2026-05-18",
    time: "04:30 PM",
    guests: 4,
    status: "pending",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop",
    price: 340
  }
]

// Mock notifications
const notifications = [
  {
    id: 1,
    type: "reminder",
    title: "Upcoming Tour Reminder",
    message: "Your Spice Farm Adventure is in 3 days!",
    time: "2 hours ago",
    read: false
  },
  {
    id: 2,
    type: "promo",
    title: "Special Offer",
    message: "Get 20% off on Safari packages this month",
    time: "1 day ago",
    read: true
  },
  {
    id: 3,
    type: "update",
    title: "Booking Confirmed",
    message: "Your Sunset Dhow Cruise booking is confirmed",
    time: "3 days ago",
    read: true
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function DashboardPage() {
  const [activeNotifications] = useState(notifications.filter(n => !n.read).length)

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Welcome Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-foreground">
            Welcome back, {mockUser.name.split(" ")[0]}
          </h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s what&apos;s happening with your adventures
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="relative border-border/50">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
            {activeNotifications > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-coral text-white text-xs rounded-full flex items-center justify-center">
                {activeNotifications}
              </span>
            )}
          </Button>
          <Button className="bg-gold hover:bg-gold/90 text-background">
            Book New Tour
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card/50 border-border/30 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Upcoming Tours</p>
                <p className="text-3xl font-serif text-foreground mt-1">2</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-gold" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/30 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Trips</p>
                <p className="text-3xl font-serif text-foreground mt-1">8</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-coral/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-coral" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/30 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Loyalty Points</p>
                <p className="text-3xl font-serif text-foreground mt-1">{mockUser.loyaltyPoints.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                <Star className="w-6 h-6 text-gold" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/30 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Spent</p>
                <p className="text-3xl font-serif text-foreground mt-1">$2,840</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-coral/10 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-coral" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Bookings */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="bg-card/50 border-border/30 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-serif text-xl text-foreground">Upcoming Tours</CardTitle>
              <Link href="/dashboard/bookings" className="text-sm text-gold hover:text-gold/80 flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg bg-background/50 border border-border/20 hover:border-gold/30 transition-colors"
                >
                  <div className="relative w-full sm:w-32 h-24 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={booking.image}
                      alt={booking.tourName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-medium text-foreground truncate">{booking.tourName}</h3>
                      <Badge 
                        variant={booking.status === "confirmed" ? "default" : "secondary"}
                        className={booking.status === "confirmed" ? "bg-green-500/20 text-green-400 border-green-500/30" : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"}
                      >
                        {booking.status}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(booking.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {booking.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {booking.guests} guests
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-gold font-medium">${booking.price}</span>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                          <Download className="w-4 h-4 mr-1" />
                          Ticket
                        </Button>
                        <Button variant="outline" size="sm" className="border-gold/50 text-gold hover:bg-gold/10">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Notifications */}
        <motion.div variants={itemVariants}>
          <Card className="bg-card/50 border-border/30 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-serif text-xl text-foreground">Notifications</CardTitle>
              <Button variant="ghost" size="sm" className="text-muted-foreground text-sm">
                Mark all read
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 rounded-lg border transition-colors ${
                    notification.read 
                      ? "bg-background/30 border-border/20" 
                      : "bg-gold/5 border-gold/20"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      notification.read ? "bg-muted-foreground/30" : "bg-gold"
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-foreground">{notification.title}</p>
                      <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">{notification.message}</p>
                      <p className="text-xs text-muted-foreground/60 mt-1">{notification.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <Card className="bg-gradient-to-r from-gold/10 via-coral/5 to-gold/10 border-gold/20 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl text-foreground">Ready for your next adventure?</h3>
                <p className="text-muted-foreground mt-1">Explore our curated tours and create unforgettable memories</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="border-border/50">
                  View Wishlist
                </Button>
                <Button className="bg-gold hover:bg-gold/90 text-background">
                  Explore Tours
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
