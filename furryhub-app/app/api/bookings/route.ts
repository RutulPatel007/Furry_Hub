import { type NextRequest, NextResponse } from "next/server"

// Mock data storage (in a real app, this would be a database)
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

export async function GET() {
  return NextResponse.json({ bookings })
}

export async function POST(request: NextRequest) {
  try {
    const booking = await request.json()

    // Generate a new ID
    const newId = (bookings.length + 1).toString()

    // Create new booking with generated ID and timestamp
    const newBooking = {
      ...booking,
      id: newId,
      status: "pending",
      createdAt: new Date().toISOString(),
    }

    // Add to mock storage
    bookings.push(newBooking)

    return NextResponse.json({
      success: true,
      booking: newBooking,
      message: "Booking created successfully",
    })
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to create booking" }, { status: 500 })
  }
}
