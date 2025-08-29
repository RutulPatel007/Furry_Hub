import { type NextRequest, NextResponse } from "next/server"

// Mock database - in a real app, this would be a proper database
const mockBookings = [
  {
    id: "BK001",
    service: "Professional Grooming",
    petName: "Max",
    petType: "Golden Retriever",
    date: "2025-01-15",
    time: "10:00 AM",
    status: "confirmed",
    price: 75,
    address: "123 Oak Street, Springfield, IL 62701",
    ownerName: "Sarah Johnson",
    ownerPhone: "(555) 123-4567",
    ownerEmail: "sarah.johnson@email.com",
    specialRequests: "Max is nervous around loud noises, please use quiet clippers",
    createdAt: "2025-01-10T09:00:00Z",
  },
  {
    id: "BK002",
    service: "Vet on Call - Health Checkup",
    petName: "Luna",
    petType: "Persian Cat",
    date: "2025-01-18",
    time: "02:00 PM",
    status: "pending",
    price: 120,
    ownerName: "Mike Chen",
    ownerPhone: "(555) 987-6543",
    ownerEmail: "mike.chen@email.com",
    createdAt: "2025-01-12T14:30:00Z",
  },
  {
    id: "BK003",
    service: "Pet Wellness Package",
    petName: "Buddy",
    petType: "Labrador Mix",
    date: "2025-01-12",
    time: "11:00 AM",
    status: "completed",
    price: 95,
    address: "456 Pine Avenue, Springfield, IL 62702",
    ownerName: "Emily Rodriguez",
    ownerPhone: "(555) 456-7890",
    ownerEmail: "emily.rodriguez@email.com",
    specialRequests: "Buddy loves treats! Please bring some for positive reinforcement",
    createdAt: "2025-01-08T16:45:00Z",
  },
]

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const { date, time } = await request.json()

    // Find the booking
    const bookingIndex = mockBookings.findIndex((booking) => booking.id === id)

    if (bookingIndex === -1) {
      return NextResponse.json({ success: false, message: "Booking not found" }, { status: 404 })
    }

    // Update the booking
    mockBookings[bookingIndex] = {
      ...mockBookings[bookingIndex],
      date: new Date(date).toISOString().split("T")[0],
      time: time,
    }

    return NextResponse.json({
      success: true,
      message: "Booking rescheduled successfully",
      booking: mockBookings[bookingIndex],
    })
  } catch (error) {
    console.error("Error rescheduling booking:", error)
    return NextResponse.json({ success: false, message: "Failed to reschedule booking" }, { status: 500 })
  }
}
