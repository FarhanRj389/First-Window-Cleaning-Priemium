"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Filter, Phone, Mail, Star, CheckCircle } from "lucide-react"
import { useState } from "react"

const portfolioItems = [
  {
    id: 1,
    title: "Modern Family Home - Ponsonby",
    category: "Residential",
    description: "Complete interior and exterior window cleaning for a 3-level family home with extensive glazing.",
    beforeImage: "/residential-before-cleaning.jpg",
    afterImage: "/residential-after-cleaning.jpg",
  },
  {
    id: 2,
    title: "Retail Storefront - Queen Street",
    category: "Commercial",
    description: "Weekly maintenance program for high-traffic retail location ensuring pristine street presence.",
    beforeImage: "/commercial-storefront-before.jpg",
    afterImage: "/commercial-storefront-after.jpg",
  },
  {
    id: 3,
    title: "New Build - West Auckland",
    category: "Post-Construction",
    description: "Post-construction cleaning removing paint, silicone, and construction debris from new home.",
    beforeImage: "/post-construction-before.jpg",
    afterImage: "/post-construction-after.jpg",
  },
  {
    id: 4,
    title: "Office Complex - Albany",
    category: "Commercial",
    description: "Quarterly exterior cleaning program for multi-story office building with safety compliance.",
    beforeImage: "/office-complex-before.jpg",
    afterImage: "/office-complex-after.jpg",
  },
  {
    id: 5,
    title: "Heritage Villa - Parnell",
    category: "Residential",
    description: "Careful restoration cleaning of heritage property windows with specialized techniques.",
    beforeImage: "/heritage-villa-before.jpg",
    afterImage: "/heritage-villa-after.jpg",
  },
  {
    id: 6,
    title: "Apartment Complex - CBD",
    category: "Residential",
    description: "Monthly service for high-rise apartment building including balcony glass and screens.",
    beforeImage: "/apartment-complex-before.jpg",
    afterImage: "/apartment-complex-after.jpg",
  },
  {
    id: 7,
    title: "Renovation Project - North Shore",
    category: "Post-Construction",
    description: "Final clean for major renovation including paint removal and handover preparation.",
    beforeImage: "/renovation-project-before.jpg",
    afterImage: "/renovation-project-after.jpg",
  },
  {
    id: 8,
    title: "Café & Restaurant - Newmarket",
    category: "Commercial",
    description: "Bi-weekly cleaning maintaining crystal-clear views for dining customers.",
    beforeImage: "/cafe-restaurant-before.jpg",
    afterImage: "/cafe-restaurant-after.jpg",
  },
]

const caseStudies = [
  {
    title: "Retail Front, Ponsonby",
    description: "Monthly maintenance kept glass pristine, boosting foot traffic.",
    results: ["25% increase in window shopping", "Consistent brand presentation", "Zero weather-related issues"],
  },
  {
    title: "New Build, West Auckland",
    description: "Post-construction clean removed silicone haze safely.",
    results: ["Handover-ready finish", "No glass damage", "Client satisfaction: 100%"],
  },
  {
    title: "Office Block, Albany",
    description: "Quarterly exterior program improved appearance & longevity.",
    results: ["Professional image maintained", "Cost-effective maintenance", "Safety compliance achieved"],
  },
]

export default function OurWorkPage() {
  const [selectedFilter, setSelectedFilter] = useState("All")
  const filters = ["All", "Residential", "Commercial", "Post-Construction"]

  const filteredItems =
    selectedFilter === "All" ? portfolioItems : portfolioItems.filter((item) => item.category === selectedFilter)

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
            <span className="text-foreground">Our Work</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-20"
          style={{
            backgroundImage: "url('/our-work-hero-background.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/20" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-balance">
              Our <span className="text-primary">Work</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-2xl mx-auto">
              See the difference professional window cleaning makes. From residential homes to commercial buildings, we
              deliver exceptional results every time.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={selectedFilter === filter ? "default" : "outline"}
                onClick={() => setSelectedFilter(filter)}
                className="flex items-center space-x-2"
              >
                <Filter className="h-4 w-4" />
                <span>{filter}</span>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Gallery */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Before & After Gallery</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Real results from real projects across Auckland. See the transformation our professional service delivers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <Card key={item.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative">
                  <Badge className="absolute top-4 left-4 z-10">{item.category}</Badge>

                  {/* Before/After Image Comparison */}
                  <div className="grid grid-cols-2 h-48">
                    <div className="relative overflow-hidden">
                      <img
                        src={item.beforeImage || "/placeholder.svg"}
                        alt="Before cleaning"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute bottom-2 left-2 bg-red-600 text-white px-2 py-1 text-xs rounded">
                        Before
                      </div>
                    </div>
                    <div className="relative overflow-hidden">
                      <img
                        src={item.afterImage || "/placeholder.svg"}
                        alt="After cleaning"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute bottom-2 right-2 bg-green-600 text-white px-2 py-1 text-xs rounded">
                        After
                      </div>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No projects found for the selected category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Success Stories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Real results and measurable outcomes from our professional window cleaning services.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="text-center relative overflow-hidden group">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                  style={{
                    backgroundImage: `url('/case-study-${index + 1}.jpg')`,
                  }}
                />
                <CardContent className="relative p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Star className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{study.title}</h3>
                  <p className="text-muted-foreground mb-6">{study.description}</p>
                  <div className="space-y-2">
                    {study.results.map((result, resultIndex) => (
                      <div key={resultIndex} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{result}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">What Our Customers Say</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/customer-review-1.jpg')",
                }}
              />
              <CardContent className="relative p-8">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg mb-4">
                  "Brilliant job — glass looks new again. The team was professional and respectful of our property."
                </blockquote>
                <cite className="text-sm text-muted-foreground">— Retail Owner, Auckland CBD</cite>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/customer-review-2.jpg')",
                }}
              />
              <CardContent className="relative p-8">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg mb-4">
                  "Fast, friendly and meticulous. They transformed our home's appearance completely."
                </blockquote>
                <cite className="text-sm text-muted-foreground">— Homeowner, North Shore</cite>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/customer-review-3.jpg')",
                }}
              />
              <CardContent className="relative p-8">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg mb-4">
                  "Excellent post-construction cleaning. Removed all the paint and debris perfectly."
                </blockquote>
                <cite className="text-sm text-muted-foreground">— Property Developer, West Auckland</cite>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Like What You See?</h2>
          <p className="text-xl opacity-90 text-pretty">
            Ready to see your property transformed? Get your free quote today and join our growing list of satisfied
            customers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Get Free Quote</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              asChild
            >
              <a href="tel:0224012900">Call 022 401 2900</a>
            </Button>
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
                <Link href="/our-work" className="block text-primary font-medium">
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
                <Link href="/contact" className="block text-muted-foreground hover:text-primary">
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
