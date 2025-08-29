"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Heart,
  Scissors,
  Stethoscope,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  Search,
  Filter,
  Plus,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { ThemeToggle } from "@/components/theme-toggle"
import { ProtectedRoute } from "@/components/protected-route"
import { apiFetch } from "@/lib/api"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"

interface Booking {
  id: string
  service: string
  petName: string
  petType: string
  date: string
  time: string
  status: string
  price: number
  address?: string
  ownerName: string
  ownerPhone: string
  ownerEmail: string
  specialRequests?: string
  createdAt: string
}

const getServiceIcon = (serviceName: string) => {
  if (serviceName.toLowerCase().includes("grooming")) return Scissors
  if (serviceName.toLowerCase().includes("vet")) return Stethoscope
  return Heart // Default for wellness or other services
}

const statusColors = {
  confirmed: "default",
  pending: "secondary",
  completed: "outline",
  cancelled: "destructive",
} as const

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [rescheduleDialogOpen, setRescheduleDialogOpen] = useState(false)
  const [bookingToReschedule, setBookingToReschedule] = useState<Booking | null>(null)
  const { toast } = useToast()
  const { logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await apiFetch<any[]>("/api/bookings")
        // Transform backend Booking to UI shape
        const mapped = data.map((b: any) => ({
          id: String(b.id),
          service: b.serviceType,
          petName: b.petName,
          petType: b.petType,
          date: b.scheduledAt,
          time: new Date(b.scheduledAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          status: (b.status || "pending").toLowerCase(),
          price: 0,
          ownerName: b.ownerName,
          ownerPhone: b.ownerPhone,
          ownerEmail: b.ownerEmail,
          createdAt: b.createdAt || b.scheduledAt,
        }))
        setBookings(mapped)
      } catch (err) {
        setError("Failed to load bookings")
        console.error("Error fetching bookings:", err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchBookings()
  }, [])

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.petName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const selectedBookingData = bookings.find((booking) => booking.id === selectedBooking)

  const handleCancelBooking = async (bookingId: string) => {
    try {
      const response = await fetch(`/api/bookings/${bookingId}`, {
        method: "DELETE",
      })

      const result = await response.json()

      if (result.success) {
        setBookings((prev) => prev.filter((booking) => booking.id !== bookingId))
        setSelectedBooking(null)
        toast({
          title: "Booking cancelled",
          description: "Your booking has been successfully cancelled.",
        })
      } else {
        setError(result.message || "Failed to cancel booking")
      }
    } catch (err) {
      setError("Failed to cancel booking")
      console.error("Error cancelling booking:", err)
    }
  }

  const handleRescheduleClick = (booking: Booking) => {
    setBookingToReschedule(booking)
    setRescheduleDialogOpen(true)
  }

  const handleReschedule = async (bookingId: string, newDate: string, newTime: string) => {
    try {
      const scheduledAt = new Date(`${newDate}T${newTime}`).toISOString()
      const updated = await apiFetch<any>(`/api/bookings/${bookingId}/reschedule`, {
        method: "PATCH",
        body: { scheduledAt },
      })
      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === bookingId
            ? {
                ...booking,
                date: updated.scheduledAt,
                time: new Date(updated.scheduledAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                status: (updated.status || "pending").toLowerCase(),
              }
            : booking,
        ),
      )
      toast({ title: "Booking rescheduled", description: "Your appointment has been successfully rescheduled." })
    } catch (err) {
      toast({ title: "Reschedule failed", description: "Failed to reschedule booking", variant: "destructive" })
      console.error("Error rescheduling booking:", err)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your bookings...</p>
        </div>
      </div>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">FurryHub</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
              <Link href="/services" className="text-foreground font-medium">
                My Services
              </Link>
              <Link href="/booking" className="text-muted-foreground hover:text-foreground transition-colors">
                Book New
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button asChild>
                <Link href="/booking">
                  <Plus className="h-4 w-4 mr-2" />
                  New Booking
                </Link>
              </Button>
              <Button variant="outline" onClick={() => { logout(); router.push("/login"); }}>
                Logout
              </Button>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-balance mb-2">My Pet Services</h1>
                <p className="text-muted-foreground text-pretty">
                  Manage your booked services and track appointment history
                </p>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <p className="text-destructive text-sm">{error}</p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by pet name, service, or booking ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                {filteredBookings.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">No bookings found</h3>
                      <p className="text-muted-foreground mb-4">
                        {searchTerm || statusFilter !== "all"
                          ? "Try adjusting your search or filter criteria"
                          : "You haven't booked any services yet"}
                      </p>
                      <Button asChild>
                        <Link href="/booking">Book Your First Service</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  filteredBookings.map((booking) => {
                    const Icon = getServiceIcon(booking.service)
                    return (
                      <Card
                        key={booking.id}
                        className={`cursor-pointer transition-all hover:shadow-lg ${
                          selectedBooking === booking.id ? "ring-2 ring-primary" : ""
                        }`}
                        onClick={() => setSelectedBooking(booking.id)}
                      >
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <Icon className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <CardTitle className="text-lg">{booking.service}</CardTitle>
                                <CardDescription>
                                  {booking.petName} • {booking.petType}
                                </CardDescription>
                              </div>
                            </div>
                            <Badge variant={statusColors[booking.status as keyof typeof statusColors]}>
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              <span>{new Date(booking.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span>{booking.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <span className="font-semibold text-primary">${booking.price}</span>
                            </div>
                          </div>
                          {booking.address && (
                            <div className="flex items-center gap-2 text-muted-foreground mt-2">
                              <MapPin className="h-4 w-4" />
                              <span className="text-sm">{booking.address}</span>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })
                )}
              </div>
            </div>

            {selectedBookingData && (
              <div className="lg:w-96">
                <Card className="sticky top-24">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Booking Details</CardTitle>
                      <Badge variant={statusColors[selectedBookingData.status as keyof typeof statusColors]}>
                        {selectedBookingData.status.charAt(0).toUpperCase() + selectedBookingData.status.slice(1)}
                      </Badge>
                    </div>
                    <CardDescription>Booking ID: {selectedBookingData.id}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Service</h4>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          {(() => {
                            const Icon = getServiceIcon(selectedBookingData.service)
                            return <Icon className="h-5 w-5 text-primary" />
                          })()}
                        </div>
                        <div>
                          <p className="font-medium">{selectedBookingData.service}</p>
                          <p className="text-sm text-muted-foreground">${selectedBookingData.price}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Pet</h4>
                      <div>
                        <p className="font-medium">{selectedBookingData.petName}</p>
                        <p className="text-sm text-muted-foreground">{selectedBookingData.petType}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                        Appointment
                      </h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{new Date(selectedBookingData.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{selectedBookingData.time}</span>
                        </div>
                        {selectedBookingData.address && (
                          <div className="flex items-start gap-2">
                            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                            <span className="text-sm">{selectedBookingData.address}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Contact</h4>
                      <div className="space-y-2">
                        <p className="font-medium">{selectedBookingData.ownerName}</p>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{selectedBookingData.ownerPhone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{selectedBookingData.ownerEmail}</span>
                        </div>
                      </div>
                    </div>

                    {selectedBookingData.specialRequests && (
                      <div className="space-y-3">
                        <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                          Special Requests
                        </h4>
                        <p className="text-sm text-muted-foreground">{selectedBookingData.specialRequests}</p>
                      </div>
                    )}

                    <div className="space-y-3 pt-4 border-t">
                      {selectedBookingData.status === "confirmed" && (
                        <>
                          <Button
                            variant="outline"
                            className="w-full bg-transparent"
                            onClick={() => handleRescheduleClick(selectedBookingData)}
                          >
                            Reschedule
                          </Button>
                          <Button
                            variant="destructive"
                            className="w-full"
                            onClick={() => handleCancelBooking(selectedBookingData.id)}
                          >
                            Cancel Booking
                          </Button>
                        </>
                      )}
                      {selectedBookingData.status === "completed" && <Button className="w-full">Leave Review</Button>}
                      {selectedBookingData.status === "pending" && (
                        <Button variant="outline" className="w-full bg-transparent">
                          Contact Support
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
