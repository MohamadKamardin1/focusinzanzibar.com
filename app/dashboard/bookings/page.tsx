"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { 
  Calendar, 
  Clock, 
  Users, 
  MapPin,
  Download,
  Filter,
  Search,
  ChevronDown,
  X,
  CheckCircle2,
  AlertCircle,
  Clock3
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

// Mock bookings data
const allBookings = [
  {
    id: "BK001",
    tourName: "Spice Farm Adventure",
    date: "2026-05-15",
    time: "09:00 AM",
    guests: 2,
    status: "confirmed",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop",
    price: 180,
    location: "Kidichi Spice Farm",
    duration: "4 hours"
  },
  {
    id: "BK002",
    tourName: "Sunset Dhow Cruise",
    date: "2026-05-18",
    time: "04:30 PM",
    guests: 4,
    status: "pending",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop",
    price: 340,
    location: "Stone Town Harbor",
    duration: "3 hours"
  },
  {
    id: "BK003",
    tourName: "Stone Town Walking Tour",
    date: "2026-04-20",
    time: "10:00 AM",
    guests: 2,
    status: "completed",
    image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=400&h=300&fit=crop",
    price: 120,
    location: "Stone Town",
    duration: "3 hours"
  },
  {
    id: "BK004",
    tourName: "Prison Island Excursion",
    date: "2026-04-10",
    time: "08:30 AM",
    guests: 3,
    status: "completed",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop",
    price: 195,
    location: "Prison Island",
    duration: "5 hours"
  },
  {
    id: "BK005",
    tourName: "Safari Blue",
    date: "2026-03-28",
    time: "07:00 AM",
    guests: 2,
    status: "cancelled",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop",
    price: 280,
    location: "Fumba Beach",
    duration: "Full day"
  }
]

const statusConfig = {
  confirmed: {
    label: "Confirmed",
    icon: CheckCircle2,
    className: "bg-green-500/20 text-green-400 border-green-500/30"
  },
  pending: {
    label: "Pending",
    icon: Clock3,
    className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    className: "bg-blue-500/20 text-blue-400 border-blue-500/30"
  },
  cancelled: {
    label: "Cancelled",
    icon: AlertCircle,
    className: "bg-red-500/20 text-red-400 border-red-500/30"
  }
}

type StatusType = keyof typeof statusConfig

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

export default function BookingsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState<typeof allBookings[0] | null>(null)

  const filteredBookings = allBookings.filter(booking => {
    const matchesSearch = booking.tourName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const upcomingCount = allBookings.filter(b => b.status === "confirmed" || b.status === "pending").length
  const completedCount = allBookings.filter(b => b.status === "completed").length

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-foreground">My Bookings</h1>
          <p className="text-muted-foreground mt-1">
            {upcomingCount} upcoming · {completedCount} completed
          </p>
        </div>
        <Button className="bg-gold hover:bg-gold/90 text-background w-fit">
          Book New Tour
        </Button>
      </motion.div>

      {/* Search and Filters */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search bookings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card/50 border-border/30"
          />
        </div>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="border-border/50"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filter
          <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showFilters ? "rotate-180" : ""}`} />
        </Button>
      </motion.div>

      {/* Filter Pills */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-wrap gap-2"
          >
            {["all", "confirmed", "pending", "completed", "cancelled"].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-full text-sm capitalize transition-colors ${
                  statusFilter === status
                    ? "bg-gold text-background"
                    : "bg-card/50 text-muted-foreground hover:bg-card border border-border/30"
                }`}
              >
                {status}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bookings List */}
      <motion.div variants={itemVariants} className="space-y-4">
        {filteredBookings.length === 0 ? (
          <Card className="bg-card/50 border-border/30">
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No bookings found matching your criteria</p>
            </CardContent>
          </Card>
        ) : (
          filteredBookings.map((booking, index) => {
            const status = statusConfig[booking.status as StatusType]
            const StatusIcon = status.icon
            
            return (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="bg-card/50 border-border/30 hover:border-gold/30 transition-colors overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col lg:flex-row">
                      {/* Image */}
                      <div className="relative w-full lg:w-64 h-48 lg:h-auto flex-shrink-0">
                        <Image
                          src={booking.image}
                          alt={booking.tourName}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-3 left-3">
                          <Badge className={status.className}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {status.label}
                          </Badge>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-6">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm text-muted-foreground">Booking #{booking.id}</p>
                              <h3 className="font-serif text-xl text-foreground mt-1">{booking.tourName}</h3>
                            </div>

                            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4 text-gold" />
                                {new Date(booking.date).toLocaleDateString("en-US", { 
                                  weekday: "short",
                                  month: "short", 
                                  day: "numeric", 
                                  year: "numeric" 
                                })}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4 text-gold" />
                                {booking.time}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Users className="w-4 h-4 text-gold" />
                                {booking.guests} guests
                              </span>
                              <span className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-gold" />
                                {booking.location}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-col items-start md:items-end gap-3">
                            <div className="text-right">
                              <p className="text-sm text-muted-foreground">Total</p>
                              <p className="text-2xl font-serif text-gold">${booking.price}</p>
                            </div>
                            <div className="flex gap-2">
                              {(booking.status === "confirmed" || booking.status === "completed") && (
                                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                                  <Download className="w-4 h-4 mr-1" />
                                  Ticket
                                </Button>
                              )}
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="border-gold/50 text-gold hover:bg-gold/10"
                                onClick={() => setSelectedBooking(booking)}
                              >
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })
        )}
      </motion.div>

      {/* Booking Detail Modal */}
      <AnimatePresence>
        {selectedBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedBooking(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-card border border-border/50 rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-48">
                <Image
                  src={selectedBooking.image}
                  alt={selectedBooking.tourName}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <Badge className={statusConfig[selectedBooking.status as StatusType].className}>
                    {statusConfig[selectedBooking.status as StatusType].label}
                  </Badge>
                  <h2 className="font-serif text-2xl text-foreground mt-3">{selectedBooking.tourName}</h2>
                  <p className="text-muted-foreground">Booking #{selectedBooking.id}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-background/50 border border-border/20">
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium text-foreground mt-1">
                      {new Date(selectedBooking.date).toLocaleDateString("en-US", { 
                        month: "long", 
                        day: "numeric", 
                        year: "numeric" 
                      })}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-background/50 border border-border/20">
                    <p className="text-sm text-muted-foreground">Time</p>
                    <p className="font-medium text-foreground mt-1">{selectedBooking.time}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background/50 border border-border/20">
                    <p className="text-sm text-muted-foreground">Guests</p>
                    <p className="font-medium text-foreground mt-1">{selectedBooking.guests} people</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background/50 border border-border/20">
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-medium text-foreground mt-1">{selectedBooking.duration}</p>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-gold/5 border border-gold/20">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Amount</span>
                    <span className="text-2xl font-serif text-gold">${selectedBooking.price}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  {selectedBooking.status === "confirmed" && (
                    <>
                      <Button variant="outline" className="flex-1 border-border/50">
                        Reschedule
                      </Button>
                      <Button variant="outline" className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10">
                        Cancel
                      </Button>
                    </>
                  )}
                  {(selectedBooking.status === "confirmed" || selectedBooking.status === "completed") && (
                    <Button className="flex-1 bg-gold hover:bg-gold/90 text-background">
                      <Download className="w-4 h-4 mr-2" />
                      Download Ticket
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
