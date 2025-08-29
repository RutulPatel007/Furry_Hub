import { type NextRequest, NextResponse } from "next/server"

// This would typically come from a database
const bookings: any[] = [
  {
    id: "1",
    service: "Premium Grooming",
    petName: "Buddy",
    petType: "dog",
    date: "2024-01-15",
    time: "10:00 AM",
    ownerName: "John Smith",
    ownerEmail: "john@example.com",
    ownerPhone: "(555) 123-4567",
    specialRequests: "Please be gentle, first time grooming",
    status: "confirmed",
    price: 75,
    createdAt: "2024-01-10T10:00:00Z",
  },
  {
    id: "2",
    service: "Vet On-Call",
    petName: "Whiskers",
    petType: "cat",
    date: "2024-01-20",
    time: "2:00 PM",
    ownerName: "Sarah Johnson",
    ownerEmail: "sarah@example.com",
    ownerPhone: "(555) 987-6543",
    specialRequests: "Annual checkup",
    status: "pending",
    price: 120,
    createdAt: "2024-01-12T14:30:00Z",
  },
]

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const booking = bookings.find((b) => b.id === params.id)

  if (!booking) {
    return NextResponse.json({ success: false, message: "Booking not found" }, { status: 404 })
  }

  return NextResponse.json({ booking })
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const updates = await request.json()
    const bookingIndex = bookings.findIndex((b) => b.id === params.id)

    if (bookingIndex === -1) {
      return NextResponse.json({ success: false, message: "Booking not found" }, { status: 404 })
    }

    // Update the booking
    bookings[bookingIndex] = { ...bookings[bookingIndex], ...updates }

    return NextResponse.json({
      success: true,
      booking: bookings[bookingIndex],
      message: "Booking updated successfully",
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to update booking" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const bookingIndex = bookings.findIndex((b) => b.id === params.id)

  if (bookingIndex === -1) {
    return NextResponse.json({ success: false, message: "Booking not found" }, { status: 404 })
  }

  // Remove the booking
  bookings.splice(bookingIndex, 1)

  return NextResponse.json({
    success: true,
    message: "Booking cancelled successfully",
  })
}
