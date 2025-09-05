"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Phone, Mail, Clock, MapPin, Send, CheckCircle } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    propertyType: "",
    levels: "",
    preferredDate: "",
    preferredTime: "",
    services: [] as string[],
    notes: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleServiceChange = (service: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        services: [...prev.services, service],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        services: prev.services.filter((s) => s !== service),
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <div className="flex items-center justify-center min-h-[80vh] px-4">
          <Card className="max-w-md w-full text-center">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Thank You!</h2>
              <p className="text-muted-foreground mb-6">
                We'll be in touch shortly with your personalized quote. For urgent bookings, call 022 401 2900.
              </p>
              <Button asChild className="w-full">
                <Link href="/">Return Home</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary">
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">Contact</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section
        className="relative py-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/contact-hero-background.jpg')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-balance text-white">
              Let's brighten <span className="text-blue-400">your view</span>
            </h1>
            <p className="text-xl text-white/90 text-pretty leading-relaxed max-w-2xl mx-auto">
              Tell us about your property and we'll send a clear, fast quote. Free onsite assessments available across
              Auckland.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Options & Form */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <a href="tel:0224012900" className="text-lg text-primary hover:underline">
                        022 401 2900
                      </a>
                      <p className="text-sm text-muted-foreground">For urgent bookings & quotes</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a href="mailto:info@firstwindowcleaning.co.nz" className="text-primary hover:underline">
                        info@firstwindowcleaning.co.nz
                      </a>
                      <p className="text-sm text-muted-foreground">We'll respond within 24 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Hours</h3>
                      <p className="text-muted-foreground">Monday - Saturday</p>
                      <p className="text-muted-foreground">8:00 AM - 6:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Service Areas</h3>
                      <p className="text-muted-foreground">
                        Auckland CBD, North Shore, West Auckland, East Auckland, South Auckland & surrounding suburbs
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Areas Map Placeholder */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Auckland Coverage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className="bg-muted/30 rounded-lg h-48 flex items-center justify-center relative overflow-hidden"
                    style={{
                      backgroundImage: "url('/auckland-coverage-map.jpg')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div className="absolute inset-0 bg-primary/20" />
                    <div className="text-center relative z-10">
                      <MapPin className="h-8 w-8 text-white mx-auto mb-2" />
                      <p className="text-sm text-white font-medium">
                        Interactive map showing our service areas across Auckland
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Get Your Free Quote</CardTitle>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll provide a detailed quote within 24 hours.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="suburb">Suburb *</Label>
                        <Input
                          id="suburb"
                          required
                          placeholder="e.g. Ponsonby, Albany, Newmarket"
                          value={formData.suburb}
                          onChange={(e) => setFormData((prev) => ({ ...prev, suburb: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Property Type *</Label>
                        <Select
                          value={formData.propertyType}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, propertyType: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select property type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="residential">Residential</SelectItem>
                            <SelectItem value="commercial">Commercial</SelectItem>
                            <SelectItem value="post-construction">Post-Construction</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Number of Levels</Label>
                        <Select
                          value={formData.levels}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, levels: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select levels" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 Level</SelectItem>
                            <SelectItem value="2">2 Levels</SelectItem>
                            <SelectItem value="3+">3+ Levels</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="preferredDate">Preferred Date</Label>
                        <Input
                          id="preferredDate"
                          type="date"
                          value={formData.preferredDate}
                          onChange={(e) => setFormData((prev) => ({ ...prev, preferredDate: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Preferred Time</Label>
                        <Select
                          value={formData.preferredTime}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, preferredTime: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="morning">Morning (8AM-12PM)</SelectItem>
                            <SelectItem value="afternoon">Afternoon (12PM-5PM)</SelectItem>
                            <SelectItem value="flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label>Services Needed (Select all that apply)</Label>
                      <div className="grid md:grid-cols-2 gap-3">
                        {[
                          "Window Cleaning (Interior & Exterior)",
                          "Frames & Sills",
                          "Tracks Cleaning",
                          "Screen Cleaning",
                          "Mirror Cleaning",
                          "Skylight Cleaning",
                          "Gutter Cleaning",
                          "Post-Construction Clean",
                        ].map((service) => (
                          <div key={service} className="flex items-center space-x-2">
                            <Checkbox
                              id={service}
                              checked={formData.services.includes(service)}
                              onCheckedChange={(checked) => handleServiceChange(service, checked as boolean)}
                            />
                            <Label htmlFor={service} className="text-sm">
                              {service}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Additional Notes</Label>
                      <Textarea
                        id="notes"
                        placeholder="Tell us about any specific requirements, access issues, or questions you have..."
                        rows={4}
                        value={formData.notes}
                        onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                      />
                      <p className="text-xs text-muted-foreground">
                        Photos help us quote faster - feel free to email them to info@firstwindowcleaning.co.nz
                      </p>
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      <Send className="h-4 w-4 mr-2" />
                      Send Quote Request
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">First Window Cleaning</h3>
              <p className="text-muted-foreground">Premium window cleaning services across Auckland.</p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <a href="tel:0224012900" className="hover:text-primary">
                    022 401 2900
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-primary" />
                  <a href="mailto:info@firstwindowcleaning.co.nz" className="hover:text-primary">
                    info@firstwindowcleaning.co.nz
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Services</h4>
              <div className="space-y-2 text-sm">
                <Link href="/services/residential" className="block text-muted-foreground hover:text-primary">
                  Residential Cleaning
                </Link>
                <Link href="/services/commercial" className="block text-muted-foreground hover:text-primary">
                  Commercial Cleaning
                </Link>
                <Link href="/services/post-construction" className="block text-muted-foreground hover:text-primary">
                  Post-Construction
                </Link>
                <Link href="/services/gutter-cleaning" className="block text-muted-foreground hover:text-primary">
                  Gutter Cleaning
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Company</h4>
              <div className="space-y-2 text-sm">
                <Link href="/about" className="block text-muted-foreground hover:text-primary">
                  About Us
                </Link>
                <Link href="/our-work" className="block text-muted-foreground hover:text-primary">
                  Our Work
                </Link>
                <Link href="/service-areas" className="block text-muted-foreground hover:text-primary">
                  Service Areas
                </Link>
                <Link href="/faqs" className="block text-muted-foreground hover:text-primary">
                  FAQs
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Contact</h4>
              <div className="space-y-2 text-sm">
                <Link href="/contact" className="block text-primary font-medium">
                  Get Quote
                </Link>
                <Link href="/book-now" className="block text-muted-foreground hover:text-primary">
                  Book Service
                </Link>
                <span className="block text-muted-foreground">Mon-Sat 8:00-6:00</span>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2024 First Window Cleaning, Auckland, NZ. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
