import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Scissors, Stethoscope, Star, Clock, Shield, Users, Bot, Sparkles } from "lucide-react"
import Link from "next/link"
import { AIChat } from "@/components/ai-chat"
import { Navigation } from "@/components/navigation"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-card/30 to-background">
        <div className="container mx-auto max-w-4xl">
          <Badge variant="secondary" className="mb-6">
            <Bot className="h-4 w-4 mr-2" />
            AI-Powered Pet Care • Trusted by 10,000+ Pet Owners
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6 text-foreground">
            Premium Pet Care Services at Your Doorstep
          </h1>
          <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto leading-relaxed">
            Professional grooming, veterinary care, and wellness services for your beloved pets. Now with AI-powered
            recommendations and 24/7 pet care assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/booking">Book a Service</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#services">Explore Services</Link>
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="font-semibold">Licensed Professionals</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Clock className="h-8 w-8 text-primary" />
              <span className="font-semibold">Same-Day Booking</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Bot className="h-8 w-8 text-primary" />
              <span className="font-semibold">AI Pet Assistant</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Heart className="h-8 w-8 text-primary" />
              <span className="font-semibold">Pet-First Approach</span>
            </div>
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              <Sparkles className="h-4 w-4 mr-2" />
              AI-Powered Features
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Smart Pet Care Technology</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Our AI assistant provides personalized recommendations and 24/7 support for all your pet care questions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="p-2 bg-primary/10 rounded-lg w-fit">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>AI Pet Assistant</CardTitle>
                <CardDescription>
                  Get instant answers to pet care questions, health concerns, and behavioral advice from our AI
                  assistant.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 24/7 pet care guidance</li>
                  <li>• Health symptom analysis</li>
                  <li>• Behavioral training tips</li>
                  <li>• Emergency first aid advice</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="p-2 bg-primary/10 rounded-lg w-fit">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Smart Recommendations</CardTitle>
                <CardDescription>
                  Receive personalized service recommendations based on your pet's breed, age, and health history.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Breed-specific care plans</li>
                  <li>• Age-appropriate services</li>
                  <li>• Health-based suggestions</li>
                  <li>• Seasonal care reminders</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="p-2 bg-primary/10 rounded-lg w-fit">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Wellness Tracking</CardTitle>
                <CardDescription>
                  AI-powered insights to track your pet's health trends and suggest preventive care measures.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Health pattern analysis</li>
                  <li>• Vaccination reminders</li>
                  <li>• Weight management tips</li>
                  <li>• Preventive care alerts</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Comprehensive Pet Care Services</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              From grooming to health checkups, we provide everything your pet needs to stay happy and healthy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Grooming Service */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Scissors className="h-6 w-6 text-primary" />
                  </div>
                  <Badge variant="secondary">Popular</Badge>
                </div>
                <CardTitle>Professional Grooming</CardTitle>
                <CardDescription>
                  Complete grooming services including bath, nail trimming, ear cleaning, and styling.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Starting from</span>
                    <span className="text-2xl font-bold text-primary">$45</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Full bath & dry</li>
                    <li>• Nail trimming</li>
                    <li>• Ear cleaning</li>
                    <li>• Basic styling</li>
                  </ul>
                  <Button className="w-full" asChild>
                    <Link href="/booking?service=grooming">Book Grooming</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Vet on Call */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Stethoscope className="h-6 w-6 text-primary" />
                  </div>
                  <Badge variant="outline">24/7 Available</Badge>
                </div>
                <CardTitle>Vet on Call</CardTitle>
                <CardDescription>
                  Licensed veterinarians available for home visits and emergency consultations.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Starting from</span>
                    <span className="text-2xl font-bold text-primary">$85</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Health checkups</li>
                    <li>• Vaccinations</li>
                    <li>• Emergency care</li>
                    <li>• Health certificates</li>
                  </ul>
                  <Button className="w-full" asChild>
                    <Link href="/booking?service=vet">Book Vet Visit</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Pet Wellness */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <Badge variant="outline">Wellness</Badge>
                </div>
                <CardTitle>Pet Wellness</CardTitle>
                <CardDescription>
                  Comprehensive wellness packages including nutrition consultation and behavioral training.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Starting from</span>
                    <span className="text-2xl font-bold text-primary">$65</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Nutrition planning</li>
                    <li>• Behavioral training</li>
                    <li>• Exercise programs</li>
                    <li>• Wellness tracking</li>
                  </ul>
                  <Button className="w-full" asChild>
                    <Link href="/booking?service=wellness">Book Wellness</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">About FurryHub</h2>
          <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto leading-relaxed">
            Founded by pet lovers for pet lovers, FurryHub brings professional pet care services directly to your home.
            Our team of licensed veterinarians and certified groomers are passionate about providing the best care for
            your furry family members.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-muted-foreground">Happy Pets Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Licensed Professionals</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Emergency Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">Get in Touch</h2>
          <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
            Have questions about our services? Need help with booking? Our friendly team is here to help.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6 text-center">
                <h3 className="font-semibold mb-2">Phone Support</h3>
                <p className="text-muted-foreground mb-2">Available 24/7 for emergencies</p>
                <p className="text-primary font-semibold">(555) 123-PETS</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <h3 className="font-semibold mb-2">Email Support</h3>
                <p className="text-muted-foreground mb-2">Response within 2 hours</p>
                <p className="text-primary font-semibold">help@furryhub.com</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <h3 className="font-semibold mb-2">Live Chat</h3>
                <p className="text-muted-foreground mb-2">Instant AI-powered assistance</p>
                <p className="text-primary font-semibold">Available 24/7</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">What Pet Parents Say</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Join thousands of satisfied customers who trust FurryHub with their pets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "The grooming service was exceptional! My Golden Retriever has never looked better. The team was
                  professional and gentle with him."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Sarah Johnson</p>
                    <p className="text-sm text-muted-foreground">Golden Retriever Owner</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "The vet-on-call service saved us during an emergency. Dr. Martinez was incredibly knowledgeable and
                  caring with our cat."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Mike Chen</p>
                    <p className="text-sm text-muted-foreground">Cat Parent</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "FurryHub's wellness program helped my dog lose weight and become more active. The personalized
                  nutrition plan was perfect!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">Emily Rodriguez</p>
                    <p className="text-sm text-muted-foreground">Dog Mom</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Ready to Give Your Pet the Best Care?</h2>
          <p className="text-xl text-primary-foreground/80 text-pretty mb-8 max-w-2xl mx-auto">
            Join thousands of pet parents who trust FurryHub for their pet care needs. Book your first service today and
            see the difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/booking">Book Your First Service</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-card border-t">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">FurryHub</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Premium pet care services delivered to your doorstep with love and professionalism.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/booking?service=grooming" className="hover:text-foreground transition-colors">
                    Pet Grooming
                  </Link>
                </li>
                <li>
                  <Link href="/booking?service=vet" className="hover:text-foreground transition-colors">
                    Vet on Call
                  </Link>
                </li>
                <li>
                  <Link href="/booking?service=wellness" className="hover:text-foreground transition-colors">
                    Pet Wellness
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-foreground transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/help" className="hover:text-foreground transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 FurryHub. All rights reserved. Made with ❤️ for pets and their families.</p>
          </div>
        </div>
      </footer>

      <AIChat />
    </div>
  )
}
