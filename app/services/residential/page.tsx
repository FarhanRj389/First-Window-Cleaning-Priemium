import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Home, Sparkles, Shield, Clock } from "lucide-react"

export default function ResidentialPage() {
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
            <Link href="/services" className="text-muted-foreground hover:text-primary">
              Services
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">Residential Window Cleaning</span>
          </div>
        </div>
      </div>

      <section className="relative bg-gradient-to-br  from-primary/5 to-primary/10 py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-50"
          style={{
            backgroundImage: "url('/residential-home-window-cleaning.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-background/80" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm">
              <Home className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-balance">
              Residential Window <span className="text-primary">Cleaning</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-2xl mx-auto">
              Make every room brighter with our comprehensive home window cleaning service. We clean glass inside and
              out, detail edges, wipe frames, and leave tracks tidy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">Book Your Home Clean</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="tel:0224012900">Call 022 401 2900</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">What's Included</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our comprehensive residential service covers every aspect of your home's windows.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-60 transition-opacity"
                style={{
                  backgroundImage: "url('/residential-interior-exterior-cleaning.jpg')",
                }}
              />
              <div className="relative bg-background/80 backdrop-blur-sm py-6">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Interior & Exterior</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Complete cleaning of both sides of your windows for maximum brightness and clarity.
                  </p>
                </CardContent>
              </div>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-60 transition-opacity"
                style={{
                  backgroundImage: "url('/window-frames-sills-cleaning.jpg')",
                }}
              />
              <div className="relative bg-background/80 backdrop-blur-sm py-6">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Frames & Sills</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Detailed cleaning and wiping of window frames and sills to remove dirt and grime.
                  </p>
                </CardContent>
              </div>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-60 transition-opacity"
                style={{
                  backgroundImage: "url('/window-tracks-vacuum-cleaning.jpg')",
                }}
              />
              <div className="relative bg-background/80 backdrop-blur-sm py-6">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Home className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Tracks & Light Vacuum</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Window tracks cleaned and lightly vacuumed to remove debris and ensure smooth operation.
                  </p>
                </CardContent>
              </div>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-60 transition-opacity"
                style={{
                  backgroundImage: "url('/window-screens-mirrors-cleaning.jpg')",
                }}
              />
              <div className="relative bg-background/80 backdrop-blur-sm py-6">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Screens & Mirrors</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Optional cleaning of window screens and mirrors for a complete home refresh.
                  </p>
                </CardContent>
              </div>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-60 transition-opacity"
                style={{
                  backgroundImage: "url('/skylights-balustrades-cleaning.jpg')",
                }}
              />
              <div className="relative bg-background/80 backdrop-blur-sm py-6">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Skylights & Balustrades</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Specialized cleaning for skylights and glass balustrades to maximize natural light.
                  </p>
                </CardContent>
              </div>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-60 transition-opacity"
                style={{
                  backgroundImage: "url('/quality-guarantee-inspection.jpg')",
                }}
              />
              <div className="relative bg-background/80 backdrop-blur-sm py-6">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Quality Guarantee</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    100% satisfaction guarantee with before/after photos and quality inspection.
                  </p>
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-20 bg-amber-100/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Service Packages</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Choose the package that best fits your home's needs. All prices are guides - final quote depends on size,
              access & condition.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-xl">Home Sparkle</CardTitle>
                <p className="text-muted-foreground">Perfect for regular maintenance</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Exterior glass cleaning</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Frames & sills wiped</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Basic track cleaning</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-2xl font-bold">From $XXX</p>
                  <p className="text-sm text-muted-foreground">Depends on home size</p>
                </div>
              </CardContent>
            </Card>

            <Card className="relative border-primary/50 shadow-lg">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">Most Popular</Badge>
              <CardHeader>
                <CardTitle className="text-xl">Inside & Out</CardTitle>
                <p className="text-muted-foreground">Complete interior & exterior service</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Interior & exterior cleaning</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Frames, sills & tracks</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Light vacuum of tracks</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Quality inspection</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-2xl font-bold">From $XXX</p>
                  <p className="text-sm text-muted-foreground">Most comprehensive option</p>
                </div>
              </CardContent>
            </Card>

            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-xl">Showhome Finish</CardTitle>
                <p className="text-muted-foreground">Premium full-detail service</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Everything in Inside & Out</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Mirrors & screens</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Balustrades & skylights</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Before/after photos</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-2xl font-bold">From $XXX</p>
                  <p className="text-sm text-muted-foreground">Premium complete service</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground mb-4">
              All packages include eco-friendly products, fully insured service, and satisfaction guarantee.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">Get Your Custom Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us for Residential */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Why Homeowners Choose Us</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Fully Insured & Bonded</h3>
                  <p className="text-muted-foreground">
                    Complete peace of mind with comprehensive insurance coverage for your property and our team.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Home className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Respectful of Your Home</h3>
                  <p className="text-muted-foreground">
                    We treat your home with care, using drop cloths and protective measures to keep everything clean.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Flexible Scheduling</h3>
                  <p className="text-muted-foreground">
                    We work around your schedule with convenient appointment times that suit your lifestyle.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Streak-Free Guarantee</h3>
                  <p className="text-muted-foreground">
                    Professional techniques and premium tools ensure perfect, streak-free results every time.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-10"
                style={{
                  backgroundImage: "url('/residential-home-window-cleaning.jpg')",
                }}
              />
              <div className="relative">
                <h3 className="text-2xl font-bold mb-6 text-center">Ready to Book?</h3>
                <div className="space-y-4">
                  <Button size="lg" className="w-full" asChild>
                    <Link href="/contact">Get Free Quote</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="w-full bg-transparent" asChild>
                    <a href="tel:0224012900">Call 022 401 2900</a>
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    Free onsite quotes • Same-day response • Flexible scheduling
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
