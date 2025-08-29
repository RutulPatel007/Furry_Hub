"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  DollarSign,
  CheckCircle,
  XCircle,
  AlertCircle,
  Shield,
  Loader2,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { ThemeToggle } from "@/components/theme-toggle"
import { ProtectedRoute } from "@/components/protected-route"
import { useAuth } from "@/components/auth-provider"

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
  return Heart
}

const statusColors = {
  confirmed: "default",
  pending: "secondary",
  completed: "outline",
  cancelled: "destructive",
  rejected: "destructive",
} as const

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const { user, logout } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch("/api/admin/bookings")
        const data = await response.json()

        if (data.bookings) {
          setBookings(data.bookings)
        }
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
      booking.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const pendingBookings = bookings.filter((booking) => booking.status === "pending")
  const confirmedBookings = bookings.filter((booking) => booking.status === "confirmed")
  const completedBookings = bookings.filter((booking) => booking.status === "completed")
  const totalRevenue = completedBookings.reduce((sum, booking) => sum + booking.price, 0)

  const selectedBookingData = bookings.find((booking) => booking.id === selectedBooking)

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/bookings/${bookingId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      })

      const result = await response.json()

      if (result.success) {
        setBookings((prev) =>
          prev.map((booking) => (booking.id === bookingId ? { ...booking, status: newStatus } : booking)),
        )

        toast({
          title: "Status updated",
          description: `Booking ${bookingId} has been ${newStatus}.`,
        })
      } else {
        toast({
          title: "Update failed",
          description: result.message || "Failed to update booking status",
          variant: "destructive",
        })
      }
    } catch (err) {
      toast({
        title: "Update failed",
        description: "Failed to update booking status",
        variant: "destructive",
      })
      console.error("Error updating booking status:", err)
    }
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <ProtectedRoute requireAdmin={true}>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">FurryHub Admin</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">Welcome, {user?.name}</span>
              </div>
              <ThemeToggle />
              <Button variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-balance mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground text-pretty">
              Manage bookings, approve requests, and monitor business performance
            </p>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="bookings">All Bookings</TabsTrigger>
              <TabsTrigger value="pending" className="relative">
                Pending Requests
                {pendingBookings.length > 0 && (
                  <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 text-xs">
                    {pendingBookings.length}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{bookings.length}</div>
                    <p className="text-xs text-muted-foreground">All time bookings</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                    <AlertCircle className="h-4 w-4 text-secondary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-secondary">{pendingBookings.length}</div>
                    <p className="text-xs text-muted-foreground">Awaiting approval</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{confirmedBookings.length}</div>
                    <p className="text-xs text-muted-foreground">Active appointments</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">${totalRevenue}</div>
                    <p className="text-xs text-muted-foreground">From completed services</p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Bookings</CardTitle>
                  <CardDescription>Latest booking requests and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {bookings
                      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                      .slice(0, 5)
                      .map((booking) => {
                        const Icon = getServiceIcon(booking.service)
                        return (
                          <div key={booking.id} className="flex items-center gap-4 p-4 border rounded-lg">
                            <div className="p-2 bg-primary/10 rounded-lg">
                              <Icon className="h-4 w-4 text-primary" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">
                                {booking.service} for {booking.petName}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {booking.ownerName} • {new Date(booking.date).toLocaleDateString()}
                              </p>
                            </div>
                            <Badge variant={statusColors[booking.status as keyof typeof statusColors]}>
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </Badge>
                          </div>
                        )
                      })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bookings" className="space-y-6">
              {error && (
                <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <p className="text-destructive text-sm">{error}</p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by pet name, service, owner, or booking ID..."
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
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1">
                  <div className="space-y-4">
                    {filteredBookings.map((booking) => {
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
                                    {booking.petName} ({booking.petType}) • {booking.ownerName}
                                  </CardDescription>
                                </div>
                              </div>
                              <Badge variant={statusColors[booking.status as keyof typeof statusColors]}>
                                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>{new Date(booking.date).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                <span>{booking.time}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <DollarSign className="h-4 w-4" />
                                <span className="font-semibold">${booking.price}</span>
                              </div>
                              <div className="text-xs text-muted-foreground">ID: {booking.id}</div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>

                {selectedBookingData && (
                  <div className="lg:w-96">
                    <Card className="sticky top-24">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>Booking Management</CardTitle>
                          <Badge variant={statusColors[selectedBookingData.status as keyof typeof statusColors]}>
                            {selectedBookingData.status.charAt(0).toUpperCase() + selectedBookingData.status.slice(1)}
                          </Badge>
                        </div>
                        <CardDescription>ID: {selectedBookingData.id}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-3">
                          <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                            Service
                          </h4>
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
                          <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                            Pet & Owner
                          </h4>
                          <div className="space-y-2">
                            <p className="font-medium">
                              {selectedBookingData.petName} ({selectedBookingData.petType})
                            </p>
                            <p className="text-sm text-muted-foreground">{selectedBookingData.ownerName}</p>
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

                        {selectedBookingData.specialRequests && (
                          <div className="space-y-3">
                            <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                              Special Requests
                            </h4>
                            <p className="text-sm text-muted-foreground">{selectedBookingData.specialRequests}</p>
                          </div>
                        )}

                        <div className="space-y-3 pt-4 border-t">
                          <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                            Actions
                          </h4>
                          {selectedBookingData.status === "pending" && (
                            <div className="space-y-2">
                              <Button
                                className="w-full"
                                onClick={() => handleStatusChange(selectedBookingData.id, "confirmed")}
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Approve Booking
                              </Button>
                              <Button
                                variant="destructive"
                                className="w-full"
                                onClick={() => handleStatusChange(selectedBookingData.id, "rejected")}
                              >
                                <XCircle className="h-4 w-4 mr-2" />
                                Reject Booking
                              </Button>
                            </div>
                          )}
                          {selectedBookingData.status === "confirmed" && (
                            <Button
                              className="w-full"
                              onClick={() => handleStatusChange(selectedBookingData.id, "completed")}
                            >
                              Mark as Completed
                            </Button>
                          )}
                          {(selectedBookingData.status === "confirmed" || selectedBookingData.status === "pending") && (
                            <Button
                              variant="outline"
                              className="w-full bg-transparent"
                              onClick={() => handleStatusChange(selectedBookingData.id, "cancelled")}
                            >
                              Cancel Booking
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="pending" className="space-y-6">
              <div className="space-y-4">
                {pendingBookings.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">No pending requests</h3>
                      <p className="text-muted-foreground">All booking requests have been processed.</p>
                    </CardContent>
                  </Card>
                ) : (
                  pendingBookings.map((booking) => {
                    const Icon = getServiceIcon(booking.service)
                    return (
                      <Card key={booking.id} className="border-secondary/50">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-secondary/10 rounded-lg">
                                <Icon className="h-5 w-5 text-secondary" />
                              </div>
                              <div>
                                <CardTitle className="text-lg">{booking.service}</CardTitle>
                                <CardDescription>
                                  {booking.petName} ({booking.petType}) • {booking.ownerName}
                                </CardDescription>
                              </div>
                            </div>
                            <Badge variant="secondary">Pending Approval</Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              <span>{new Date(booking.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span>{booking.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <DollarSign className="h-4 w-4" />
                              <span className="font-semibold">${booking.price}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleStatusChange(booking.id, "confirmed")}>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleStatusChange(booking.id, "rejected")}
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Reject
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ProtectedRoute>
  )
}
