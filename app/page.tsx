import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { QuickQuoteWidget } from "@/components/quick-quote-widget"
import { Shield, Award, Leaf, Users, MapPin, Star, CheckCircle } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background ">
      {/* Hero Section */}
      <section className="relative  py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-60"
          style={{
            backgroundImage: "url('/hero-window-cleaning-professional.jpg')",
          }}
        />
        <div className="absolute inset-0 " />
        <div className="relative w-full mx-auto px-4 sm:px-6 lg:px-20 ">
          <div className="grid lg:grid-cols-2 gap-12 items-center backdrop-blur-sm p-8">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-7xl font-bold text-white leading-tight">
                  Elevate your view with the art of <span className="text-white">luxury window care</span>
                </h1>
                <p className="text-xl text-muted-foreground text-white leading-relaxed">
                  Expert residential & commercial window cleaning across Auckland streak-free shine, insured team,
                  eco-friendly products.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/book-now">Book Now</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">Get a Free Quote</Link>
                </Button>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <QuickQuoteWidget />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="pb-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center  text-center">
            <div className="flex flex-col items-center space-y-2 group">
              <div
                className="relative w-16 h-16 rounded-full bg-cover bg-center opacity-0 group-hover:opacity-20 transition-opacity duration-300 absolute"
                style={{
                  backgroundImage: "url('/fully-insured-badge.jpg')",
                }}
              />
              <Shield className="h-8 w-8 text-primary relative z-10" />
              <span className="text-sm font-medium">Fully Insured</span>
            </div>
            <div className="flex flex-col items-center space-y-2 group">
              <div
                className="relative w-16 h-16 rounded-full bg-cover bg-center opacity-0 group-hover:opacity-20 transition-opacity duration-300 absolute"
                style={{
                  backgroundImage: "url('/experience-award.jpg')",
                }}
              />
              <Award className="h-8 w-8 text-primary relative z-10" />
              <span className="text-sm font-medium">10+ Years Experience</span>
            </div>
            <div className="flex flex-col items-center space-y-2 group">
              <div
                className="relative w-16 h-16 rounded-full bg-cover bg-center opacity-0 group-hover:opacity-20 transition-opacity duration-300 absolute"
                style={{
                  backgroundImage: "url('/eco-friendly-cleaning.jpg')",
                }}
              />
              <Leaf className="h-8 w-8 text-primary relative z-10" />
              <span className="text-sm font-medium">Eco-Friendly</span>
            </div>
            <div className="flex flex-col items-center space-y-2 group">
              <div
                className="relative w-16 h-16 rounded-full bg-cover bg-center opacity-0 group-hover:opacity-20 transition-opacity duration-300 absolute"
                style={{
                  backgroundImage: "url('/safety-first-team.jpg')",
                }}
              />
              <Users className="h-8 w-8 text-primary relative z-10" />
              <span className="text-sm font-medium">Safety-First</span>
            </div>
            <div className="flex flex-col items-center space-y-2 group">
              <div
                className="relative w-16 h-16 rounded-full bg-cover bg-center opacity-0 group-hover:opacity-20 transition-opacity duration-300 absolute"
                style={{
                  backgroundImage: "url('/five-star-rating.jpg')",
                }}
              />
              <Star className="h-8 w-8 text-primary relative z-10" />
              <span className="text-sm font-medium">5-Star Rated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary/10 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{
            backgroundImage: "url('/statistics-background-auckland.jpg')",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Trusted by Auckland</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Numbers that speak to our commitment to excellence and customer satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-2 group">
              <div
                className="w-20 h-20 bg-cover bg-center rounded-full mx-auto opacity-0 group-hover:opacity-30 transition-opacity duration-300 absolute"
                style={{
                  backgroundImage: "url('/happy-customers-stat.jpg')",
                }}
              />
              <div className="text-4xl font-bold text-primary relative z-10">500+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
            <div className="text-center space-y-2 group">
              <div
                className="w-20 h-20 bg-cover bg-center rounded-full mx-auto opacity-0 group-hover:opacity-30 transition-opacity duration-300 absolute"
                style={{
                  backgroundImage: "url('/windows-cleaned-stat.jpg')",
                }}
              />
              <div className="text-4xl font-bold text-primary relative z-10">10,000+</div>
              <div className="text-sm text-muted-foreground">Windows Cleaned</div>
            </div>
            <div className="text-center space-y-2 group">
              <div
                className="w-20 h-20 bg-cover bg-center rounded-full mx-auto opacity-0 group-hover:opacity-30 transition-opacity duration-300 absolute"
                style={{
                  backgroundImage: "url('/years-experience-stat.jpg')",
                }}
              />
              <div className="text-4xl font-bold text-primary relative z-10">10+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center space-y-2 group">
              <div
                className="w-20 h-20 bg-cover bg-center rounded-full mx-auto opacity-0 group-hover:opacity-30 transition-opacity duration-300 absolute"
                style={{
                  backgroundImage: "url('/five-star-reviews-stat.jpg')",
                }}
              />
              <div className="text-4xl font-bold text-primary relative z-10">98%</div>
              <div className="text-sm text-muted-foreground">5-Star Reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Professional Window Cleaning Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              From residential homes to commercial buildings, we deliver spotless results every time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-shadow overflow-hidden">
              <div
                className="h-72 bg-cover bg-center relative"
                style={{
                  backgroundImage: "url('/COMMERCIAL RESIDENTIAL.webp')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle>Residential Window Cleaning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Make every room brighter with our comprehensive home window cleaning service.
                </p>
                <Button variant="outline" asChild>
                  <Link href="/services/residential">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow overflow-hidden">
              <div
                className="h-72 bg-cover bg-center relative"
                style={{
                  backgroundImage: "url('/commercial windows cleaning.jpg')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle>Commercial Window Cleaning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Professional storefront and office cleaning to maintain your business image.
                </p>
                <Button variant="outline" asChild>
                  <Link href="/services/commercial">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow overflow-hidden">
              <div
                className="h-72 bg-cover bg-center relative"
                style={{
                  backgroundImage: "url('/post-construction-window-cleaning.jpg')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle>Post-Construction Cleaning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Specialized cleaning for new builds and renovations, removing all construction residue.
                </p>
                <Button variant="outline" asChild>
                  <Link href="/services/post-construction">Learn More</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <Card className="border-primary/20 overflow-hidden">
              <div
                className="h-60 bg-cover bg-center relative"
                style={{
                  backgroundImage: "url('/GUTTER CLEANING AND UNBLOCKING.webp')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Leaf className="h-5 w-5 text-primary" />
                  <span>Gutter Cleaning</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Prevent leaks and costly damage with our comprehensive gutter cleaning service.
                </p>
                <Button variant="outline" asChild>
                  <Link href="/services/gutter-cleaning">Learn More</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-muted overflow-hidden">
              <div
                className="h-60 bg-cover bg-center relative opacity-50"
                style={{
                  backgroundImage: "url('/BUILDING WASH COMMERCIAL.jpeg')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Badge variant="secondary">Coming Soon</Badge>
                  <span>Building Wash</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Soft wash for exteriors to gently remove grime, algae, and salt air residue.
                </p>
                <Button variant="outline" disabled>
                  Join Waitlist
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20   bg-[#faf1de63]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Why Choose First Window Cleaning?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center space-y-4 group">
              <div className="relative">
                <div
                  className="absolute inset-0 w-16 h-16 bg-cover bg-center rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-300 mx-auto"
                  style={{
                    backgroundImage: "url('/experienced-professionals-team.jpg')",
                  }}
                />
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto relative z-10">
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold">Experienced Professionals</h3>
              <p className="text-muted-foreground">Skilled, trained & insured team with over 10 years of experience.</p>
            </div>

            <div className="text-center space-y-4 group">
              <div className="relative">
                <div
                  className="absolute inset-0 w-16 h-16 bg-cover bg-center rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-300 mx-auto"
                  style={{
                    backgroundImage: "url('/eco-friendly-solutions.jpg')",
                  }}
                />
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto relative z-10">
                  <Leaf className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold">Eco-Friendly Solutions</h3>
              <p className="text-muted-foreground">Safe for your home & garden with biodegradable cleaning products.</p>
            </div>

            <div className="text-center space-y-4 group">
              <div className="relative">
                <div
                  className="absolute inset-0 w-16 h-16 bg-cover bg-center rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-300 mx-auto"
                  style={{
                    backgroundImage: "url('/customer-focused-service.jpg')",
                  }}
                />
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto relative z-10">
                  <Star className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold">Customer-Focused Service</h3>
              <p className="text-muted-foreground">
                Tailored to your schedule with transparent pricing and no surprises.
              </p>
            </div>

            <div className="text-center space-y-4 group">
              <div className="relative">
                <div
                  className="absolute inset-0 w-16 h-16 bg-cover bg-center rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-300 mx-auto"
                  style={{
                    backgroundImage: "url('/transparent-pricing-quote.jpg')",
                  }}
                />
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto relative z-10">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold">Transparent Pricing</h3>
              <p className="text-muted-foreground">Clear quotes with no hidden fees or surprise charges.</p>
            </div>

            <div className="text-center space-y-4 group">
              <div className="relative">
                <div
                  className="absolute inset-0 w-16 h-16 bg-cover bg-center rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-300 mx-auto"
                  style={{
                    backgroundImage: "url('/local-auckland-team.jpg')",
                  }}
                />
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto relative z-10">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold">Local Auckland Team</h3>
              <p className="text-muted-foreground">Fast response across the city with local knowledge and expertise.</p>
            </div>

            <div className="text-center space-y-4 group">
              <div className="relative">
                <div
                  className="absolute inset-0 w-16 h-16 bg-cover bg-center rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-300 mx-auto"
                  style={{
                    backgroundImage: "url('/fully-insured-coverage.jpg')",
                  }}
                />
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto relative z-10">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold">Fully Insured</h3>
              <p className="text-muted-foreground">Complete peace of mind with comprehensive insurance coverage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">What Our Customers Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Don't just take our word for it - hear from satisfied customers across Auckland.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-10"
                style={{
                  backgroundImage: "url('/happy-customer-residential.jpg')",
                }}
              />
              <CardContent className="relative p-6 space-y-4">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground italic">
                  Great job! The guys were punctual, friendly, and left my windows sparkling clean no streaks, no mess, just perfect. Highly recommended.
                </p>
                <div className="pt-4 border-t">
                  <p className="font-semibold">Diliana Klintcharova</p>
                  <p className="text-sm text-muted-foreground">2 Weeks ago</p>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-10"
                style={{
                  backgroundImage: "url('/commercial-client-testimonial.jpg')",
                }}
              />
              <CardContent className="relative p-6 space-y-4">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground italic">
                  Highly recommend First Window Cleaning! They did an outstanding job cleaning all our two story house windows, inside and out. We will definitely be using them again.
                </p>
                <div className="pt-4 border-t">
                  <p className="font-semibold">Elizabeth Chambers</p>
                  <p className="text-sm text-muted-foreground">1 Month ago</p>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-10"
                style={{
                  backgroundImage: "url('/satisfied-customer-review.jpg')",
                }}
              />
              <CardContent className="relative p-6 space-y-4">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground italic">
                 Excellent service! Always on time, delivers great quality work, and very professional. Highly recommended
                </p>
                <div className="pt-4 border-t">
                  <p className="font-semibold">Asim Mukhtar</p>
                  <p className="text-sm text-muted-foreground">2 Month ago</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Equipment & Technology Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Professional Equipment & Technology</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              We use the latest tools and techniques to deliver superior results every time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-shadow overflow-hidden">
              <div
                className="h-48 bg-cover bg-center relative"
                style={{
                  backgroundImage: "url('/Pure Water System.jpg')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle>Pure Water System</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Advanced filtration system removes minerals for streak-free, spot-free results.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow overflow-hidden">
              <div
                className="h-48 bg-cover bg-center relative"
                style={{
                  backgroundImage: "url('/Professional Squeegees.jpg')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle>Professional Squeegees</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  High-quality rubber blades and precision tools for perfect edge-to-edge cleaning.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow overflow-hidden">
              <div
                className="h-48 bg-cover bg-center relative"
                style={{
                  backgroundImage: "url('/Safety Equipment.jpg')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle>Safety Equipment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Professional-grade safety harnesses and equipment for high-rise window cleaning.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Process */}
      {/* <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Our Professional Process</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              From initial assessment to final inspection, we follow a proven 4-step process for perfect results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="relative over">
                <div
                  className="w-24 h-24 p-2 bg-cover bg-center rounded-full mx-auto border-4 border-black/40 overflow-hidden">
                    <img src="/eye-test.png" alt=""  className="w-18 h-18 object-cover"/>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
              </div>
              <h3 className="text-lg font-semibold">Assessment</h3>
              <p className="text-muted-foreground text-sm">
                We inspect your windows and provide a detailed quote with no hidden costs.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="relative">
                <div
                  className="w-24 h-24 bg-cover bg-center rounded-full mx-auto border-4 border-primary/20"
                  style={{
                    backgroundImage: "url('/process-step-2-preparation.jpg')",
                  }}
                />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
              </div>
              <h3 className="text-lg font-semibold">Preparation</h3>
              <p className="text-muted-foreground text-sm">
                We protect your property and set up our professional equipment safely.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="relative">
                <div
                  className="w-24 h-24 bg-cover bg-center rounded-full mx-auto border-4 border-primary/20"
                  style={{
                    backgroundImage: "url('/process-step-3-cleaning.jpg')",
                  }}
                />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </div>
              </div>
              <h3 className="text-lg font-semibold">Deep Cleaning</h3>
              <p className="text-muted-foreground text-sm">
                Using eco-friendly products, we clean every surface to perfection.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="relative">
                <div
                  className="w-24 h-24 bg-cover bg-center rounded-full mx-auto border-4 border-primary/20"
                  style={{
                    backgroundImage: "url('/process-step-4-inspection.jpg')",
                  }}
                />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  4
                </div>
              </div>
              <h3 className="text-lg font-semibold">Final Inspection</h3>
              <p className="text-muted-foreground text-sm">
                We conduct a thorough quality check to ensure your complete satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Service Areas */}
      <section className="py-20 bg-white/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Serving All of Auckland</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Professional window cleaning services across Auckland's diverse neighborhoods and business districts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <Card className="group hover:shadow-lg transition-shadow overflow-hidden">
              <div
                className="h-32 bg-cover bg-center relative"
                style={{
                  backgroundImage: "url('/auckland-cbd-skyline.jpg')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-4">
                  <h3 className="text-white font-semibold">Auckland CBD</h3>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  High-rise offices, retail spaces, and commercial buildings in the heart of the city.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow overflow-hidden">
              <div
                className="h-32 bg-cover bg-center relative"
                style={{
                  backgroundImage: "url('/north-shore-residential.jpg')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-4">
                  <h3 className="text-white font-semibold">North Shore</h3>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  Premium residential homes and waterfront properties with stunning harbor views.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow overflow-hidden">
              <div
                className="h-32 bg-cover bg-center relative"
                style={{
                  backgroundImage: "url('/west-auckland-suburbs.jpg')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-4">
                  <h3 className="text-white font-semibold">West Auckland</h3>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  Family homes and growing business districts in Auckland's expanding western suburbs.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button size="lg" asChild>
              <Link href="/service-areas">View All Service Areas</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Before & After Gallery */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Our Work</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Professional window cleaning services across Auckland
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="overflow-hidden">
              <div className="h-96 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/commercial-office-building-windows.jpg')",
                }}
              />
              <CardContent className="p-6">
                <h3 className="font-semibold text-xl mb-2">Commercial Office Building</h3>
                <p className="text-muted-foreground">
                  Professional cleaning services that enhance your business's appearance and create a positive impression.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="h-96 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/residential-home-window-cleaning.jpg')",
                }}
              />
              <CardContent className="p-6">
                <h3 className="font-semibold text-xl mb-2">Residential Homes</h3>
                <p className="text-muted-foreground">
                  Streak-free windows that let natural light flood into your beautiful home.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button size="lg" asChild>
              <Link href="/our-work">View Our Gallery</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('/cta-crystal-clear-windows.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary/60" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ready for a crystal-clear view?</h2>
          <p className="text-xl opacity-90 text-pretty">
            Get your free quote today and experience the difference professional window cleaning makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/book-now">Book Now</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              asChild
            >
              <Link href="/contact">Get a Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
