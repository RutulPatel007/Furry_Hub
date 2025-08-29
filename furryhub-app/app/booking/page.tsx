"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { Heart, Scissors, Stethoscope, Clock, ArrowLeft, Check, Loader2, Bot } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { AIChat } from "@/components/ai-chat"
import { ThemeToggle } from "@/components/theme-toggle"
import { ProtectedRoute } from "@/components/protected-route"
import { apiFetch } from "@/lib/api"

const services = [
  {
    id: "grooming",
    name: "Professional Grooming",
    icon: Scissors,
    price: 45,
    duration: "2-3 hours",
    description: "Complete grooming including bath, nail trimming, ear cleaning, and styling",
  },
  {
    id: "vet",
    name: "Vet on Call",
    icon: Stethoscope,
    price: 85,
    duration: "1-2 hours",
    description: "Licensed veterinarian home visit for checkups and consultations",
  },
  {
    id: "wellness",
    name: "Pet Wellness",
    icon: Heart,
    price: 65,
    duration: "1.5-2 hours",
    description: "Comprehensive wellness package with nutrition and behavioral consultation",
  },
]

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

export default function BookingPage() {
  const searchParams = useSearchParams()
  const preselectedService = searchParams.get("service")

  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState(preselectedService || "")
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [bookingId, setBookingId] = useState("")
  const [aiRecommendations, setAiRecommendations] = useState<any[]>([])
  const [loadingRecommendations, setLoadingRecommendations] = useState(false)
  const [formData, setFormData] = useState({
    petName: "",
    petType: "",
    petBreed: "",
    petAge: "",
    ownerName: "",
    email: "",
    phone: "",
    address: "",
    specialRequests: "",
  })

  const selectedServiceData = services.find((s) => s.id === selectedService)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const fetchAIRecommendations = async () => {
    if (!formData.petType || !formData.petAge) return

    setLoadingRecommendations(true)
    try {
      const response = await fetch("/api/ai/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          petType: formData.petType,
          petAge: formData.petAge,
          petBreed: formData.petBreed,
          previousServices: [],
        }),
      })

      const data = await response.json()
      if (data.recommendations) {
        setAiRecommendations(data.recommendations)
      }
    } catch (error) {
      console.error("Failed to fetch AI recommendations:", error)
    } finally {
      setLoadingRecommendations(false)
    }
  }

  useEffect(() => {
    if (formData.petType && formData.petAge && step === 3) {
      fetchAIRecommendations()
    }
  }, [formData.petType, formData.petAge, step])

  const toBackendServiceType = (id: string) => {
    switch (id) {
      case "grooming":
        return "GROOMING"
      case "vet":
        return "VET_VISIT"
      default:
        return "BOARDING"
    }
  }

  const parseScheduledAtIso = () => {
    if (!selectedDate || !selectedTime) return null
    // selectedTime like "10:00 AM" → set hours/minutes on selectedDate
    const match = selectedTime.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
    if (!match) return null
    let hours = parseInt(match[1], 10)
    const minutes = parseInt(match[2], 10)
    const ampm = match[3].toUpperCase()
    if (ampm === "PM" && hours !== 12) hours += 12
    if (ampm === "AM" && hours === 12) hours = 0
    const d = new Date(selectedDate)
    d.setHours(hours, minutes, 0, 0)
    return d.toISOString()
  }

  const handleBooking = async () => {
    setIsLoading(true)
    setError("")

    try {
      const scheduledAt = parseScheduledAtIso()
      if (!scheduledAt) throw new Error("Choose a valid date and time")

      const payload = {
        serviceType: toBackendServiceType(selectedService),
        ownerName: formData.ownerName,
        ownerPhone: formData.phone,
        ownerEmail: formData.email,
        petName: formData.petName,
        petType: formData.petType,
        petBreed: formData.petBreed,
        notes: formData.specialRequests,
        scheduledAt,
      }

      const created = await apiFetch<any>("/api/bookings", { method: "POST", body: payload })
      setBookingId(String(created.id))
      setStep(4)
    } catch (err: any) {
      console.error("Booking create failed:", err)
      setError(err?.message || "Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const isStepComplete = (stepNumber: number) => {
    switch (stepNumber) {
      case 1:
        return selectedService !== ""
      case 2:
        return selectedDate && selectedTime !== ""
      case 3:
        return (
          formData.petName &&
          formData.petType &&
          formData.ownerName &&
          formData.email &&
          formData.phone &&
          formData.address
        )
      default:
        return false
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" asChild>
                <Link href="/">
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
              <div className="flex items-center gap-2">
                <Heart className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold text-foreground">FurryHub</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground">Step {step} of 4</div>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center gap-4">
              {[1, 2, 3, 4].map((stepNumber) => (
                <div key={stepNumber} className="flex items-center gap-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step > stepNumber
                        ? "bg-primary text-primary-foreground"
                        : step === stepNumber
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step > stepNumber ? <Check className="h-4 w-4" /> : stepNumber}
                  </div>
                  {stepNumber < 4 && <div className={`w-12 h-0.5 ${step > stepNumber ? "bg-primary" : "bg-muted"}`} />}
                </div>
              ))}
            </div>
          </div>

          {/* Step 1: Service Selection */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-balance mb-2">Choose Your Service</h1>
                <p className="text-muted-foreground text-pretty">Select the service that best fits your pet's needs</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {services.map((service) => {
                  const Icon = service.icon
                  return (
                    <Card
                      key={service.id}
                      className={`cursor-pointer transition-all hover:shadow-lg ${
                        selectedService === service.id ? "ring-2 ring-primary" : ""
                      }`}
                      onClick={() => setSelectedService(service.id)}
                    >
                      <CardHeader>
                        <div className="flex items-center gap-3 mb-2">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <Badge variant="outline">{service.duration}</Badge>
                        </div>
                        <CardTitle>{service.name}</CardTitle>
                        <CardDescription>{service.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex justify-between items-center">
                          <span className="text-2xl font-bold text-primary">${service.price}</span>
                          <span className="text-sm text-muted-foreground">Starting price</span>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              <div className="flex justify-center">
                <Button size="lg" onClick={() => setStep(2)} disabled={!isStepComplete(1)}>
                  Continue to Date & Time
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time Selection */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-balance mb-2">Select Date & Time</h1>
                <p className="text-muted-foreground text-pretty">
                  Choose when you'd like your {selectedServiceData?.name.toLowerCase()}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Choose Date</CardTitle>
                    <CardDescription>Select your preferred appointment date</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date() || date.getDay() === 0}
                      className="rounded-md border"
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Choose Time</CardTitle>
                    <CardDescription>Available time slots for your selected date</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      {timeSlots.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? "default" : "outline"}
                          className="justify-start"
                          onClick={() => setSelectedTime(time)}
                          disabled={!selectedDate}
                        >
                          <Clock className="h-4 w-4 mr-2" />
                          {time}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button size="lg" onClick={() => setStep(3)} disabled={!isStepComplete(2)}>
                  Continue to Details
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Pet & Owner Details */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-balance mb-2">Pet & Owner Details</h1>
                <p className="text-muted-foreground text-pretty">Tell us about your pet and contact information</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Pet Information</CardTitle>
                    <CardDescription>Details about your furry friend</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="petName">Pet Name *</Label>
                      <Input
                        id="petName"
                        placeholder="e.g., Buddy"
                        value={formData.petName}
                        onChange={(e) => handleInputChange("petName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="petType">Pet Type *</Label>
                      <Select value={formData.petType} onValueChange={(value) => handleInputChange("petType", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select pet type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dog">Dog</SelectItem>
                          <SelectItem value="cat">Cat</SelectItem>
                          <SelectItem value="rabbit">Rabbit</SelectItem>
                          <SelectItem value="bird">Bird</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="petBreed">Breed</Label>
                      <Input
                        id="petBreed"
                        placeholder="e.g., Golden Retriever"
                        value={formData.petBreed}
                        onChange={(e) => handleInputChange("petBreed", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="petAge">Age</Label>
                      <Input
                        id="petAge"
                        placeholder="e.g., 3 years"
                        value={formData.petAge}
                        onChange={(e) => handleInputChange("petAge", e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                    <CardDescription>Your contact details for the appointment</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="ownerName">Your Name *</Label>
                      <Input
                        id="ownerName"
                        placeholder="John Doe"
                        value={formData.ownerName}
                        onChange={(e) => handleInputChange("ownerName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Service Address *</Label>
                      <Textarea
                        id="address"
                        placeholder="123 Main St, City, State 12345"
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {aiRecommendations.length > 0 && (
                <Card className="border-primary/20 bg-primary/5">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Bot className="h-5 w-5 text-primary" />
                      <CardTitle className="text-primary">
                        AI Recommendations for {formData.petName || "Your Pet"}
                      </CardTitle>
                    </div>
                    <CardDescription>
                      Based on your {formData.petType}'s profile, our AI suggests these services
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {aiRecommendations.slice(0, 4).map((rec, index) => (
                        <div key={index} className="p-4 bg-background rounded-lg border">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">{rec.service}</h4>
                            <Badge variant="secondary">${rec.price}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{rec.reason}</p>
                        </div>
                      ))}
                    </div>
                    {loadingRecommendations && (
                      <div className="flex items-center justify-center py-4">
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        <span className="text-sm text-muted-foreground">Getting personalized recommendations...</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Special Requests</CardTitle>
                  <CardDescription>Any special instructions or requirements for your pet</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="e.g., My dog is nervous around strangers, please be gentle..."
                    value={formData.specialRequests}
                    onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                  />
                </CardContent>
              </Card>

              <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button size="lg" onClick={handleBooking} disabled={!isStepComplete(3) || isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Booking...
                    </>
                  ) : (
                    "Book Appointment"
                  )}
                </Button>
              </div>

              {error && (
                <div className="text-center">
                  <p className="text-destructive text-sm">{error}</p>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-3xl font-bold text-balance mb-2">Booking Confirmed!</h1>
                <p className="text-muted-foreground text-pretty">Your appointment has been successfully scheduled</p>
                {bookingId && <p className="text-sm text-muted-foreground mt-2">Booking ID: #{bookingId}</p>}
              </div>

              <Card className="max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle>Appointment Details</CardTitle>
                  <CardDescription>Please save these details for your records</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">Service</Label>
                      <p className="font-medium">{selectedServiceData?.name}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">Price</Label>
                      <p className="font-medium">${selectedServiceData?.price}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">Date</Label>
                      <p className="font-medium">{selectedDate?.toLocaleDateString()}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">Time</Label>
                      <p className="font-medium">{selectedTime}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">Pet</Label>
                      <p className="font-medium">
                        {formData.petName} ({formData.petType})
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">Owner</Label>
                      <p className="font-medium">{formData.ownerName}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground">Service Address</Label>
                    <p className="font-medium">{formData.address}</p>
                  </div>
                  {formData.specialRequests && (
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-muted-foreground">Special Requests</Label>
                      <p className="font-medium">{formData.specialRequests}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="text-center space-y-4">
                <p className="text-muted-foreground">A confirmation email has been sent to {formData.email}</p>
                <div className="flex justify-center gap-4">
                  <Button asChild>
                    <Link href="/services">View My Bookings</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/">Back to Home</Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        <AIChat
          petInfo={
            formData.petName
              ? {
                  name: formData.petName,
                  type: formData.petType,
                  breed: formData.petBreed,
                  age: formData.petAge,
                }
              : undefined
          }
        />
      </div>
    </ProtectedRoute>
  )
}
