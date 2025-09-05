import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, MapPin, CheckCircle, Leaf, Wrench, ArrowRight, Phone, Mail } from "lucide-react"

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-primary/10 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">
            Professional Window Cleaning <span className="text-primary">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            From homes and apartments to retail fronts and offices, we deliver spotless, streak-free results with
            premium tools and eco-friendly products.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Our Core Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Professional window cleaning solutions tailored to your specific needs across Auckland.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Residential Window Cleaning */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Users className="h-7 w-7 text-primary" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="text-2xl">Residential Window Cleaning</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Make every room brighter. We clean glass inside/out, detail edges, wipe frames, and leave tracks tidy.
                  Optional: screens, mirrors, balustrades, skylights.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Interior & Exterior cleaning</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Frames & sills detailed</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Tracks & light vacuum</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Screens & mirrors</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Skylights & balustrades</span>
                  </div>
                </div>
                <Button asChild className="w-full">
                  <Link href="/services/residential">Book Your Home Clean</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Commercial Window Cleaning */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <MapPin className="h-7 w-7 text-primary" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="text-2xl">Commercial Window Cleaning</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  First impressions matter. We keep storefronts, offices, and multi-site portfolios shining with
                  flexible schedules (before/after hours) and clear H&S documentation.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Shops & cafés</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Offices & showrooms</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Multi-level exteriors</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Flexible scheduling</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Maintenance plans available</span>
                  </div>
                </div>
                <Button asChild className="w-full">
                  <Link href="/services/commercial">Request Business Quote</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Post-Construction Window Cleaning */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Wrench className="h-7 w-7 text-primary" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="text-2xl">Post-Construction Cleaning</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Builders' dust, paint specks, silicone — removed safely without scratching. Ideal for new builds,
                  renovations, and handovers.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Razor-safe technique</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Adhesive & painters' tape removal</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Final-clean standards</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>New builds & renovations</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Handover ready</span>
                  </div>
                </div>
                <Button asChild className="w-full">
                  <Link href="/services/post-construction">Book Post-Build Clean</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Gutter Cleaning */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Leaf className="h-7 w-7 text-primary" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="text-2xl">Gutter Cleaning</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Prevent leaks and costly damage. We unblock and fully clear gutters and downpipes, tidy the roofline,
                  and dispose of debris responsibly.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Complete debris removal</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Downpipe unblocking</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Thorough rinsing</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Roof leaf-sweep</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Responsible disposal</span>
                  </div>
                </div>
                <Button asChild className="w-full">
                  <Link href="/services/gutter-cleaning">Get Gutter Quote</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Coming Soon Service */}
          <div className="max-w-2xl mx-auto">
            <Card className="border-2 border-dashed border-muted-foreground/20">
              <CardHeader className="text-center pb-4">
                <div className="w-14 h-14 bg-muted/50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Wrench className="h-7 w-7 text-muted-foreground" />
                </div>
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <CardTitle className="text-2xl">Building Wash</CardTitle>
                  <Badge variant="secondary">Coming Soon</Badge>
                </div>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Soft wash for exteriors to gently remove grime, algae, and salt air residue — perfect partner to
                  window cleaning. Join the waitlist for priority booking.
                </p>
                <Button variant="outline" disabled className="w-full bg-transparent">
                  Join Waitlist
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Our Professional Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Every job follows our proven 4-step process to ensure consistent, high-quality results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold">Assess</h3>
              <p className="text-muted-foreground">Quick site check & comprehensive safety plan development.</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold">Protect</h3>
              <p className="text-muted-foreground">Drop cloths & corner guards to protect your property.</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold">Detail</h3>
              <p className="text-muted-foreground">Professional squeegee technique, edges & frames cleaning.</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                4
              </div>
              <h3 className="text-xl font-semibold">Shine</h3>
              <p className="text-muted-foreground">Quality check & before/after photos for your records.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ready to Get Started?</h2>
          <p className="text-xl opacity-90 text-pretty">
            Choose the service that's right for you, or contact us for a custom quote tailored to your needs.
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
