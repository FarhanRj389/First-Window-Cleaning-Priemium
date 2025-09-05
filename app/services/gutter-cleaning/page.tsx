import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Droplets, Shield, Clock, AlertTriangle, Leaf } from "lucide-react"

export default function GutterCleaningPage() {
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
            <span className="text-foreground">Gutter Cleaning</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('/gutter-cleaning-hero-background.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 to-black/40" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto">
              <Droplets className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-balance text-white">
              Professional <span className="text-blue-400">Gutter Cleaning</span>
            </h1>
            <p className="text-xl text-white/90 text-pretty leading-relaxed max-w-2xl mx-auto">
              Prevent leaks and costly damage. We unblock and fully clear gutters and downpipes, tidy the roofline, and
              dispose of debris responsibly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">Get Gutter Quote</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
                asChild
              >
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
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Complete Gutter Service</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our comprehensive gutter cleaning service protects your property from water damage and maintains proper
              drainage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/debris-removal-service.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Complete Debris Removal</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Thorough removal of leaves, twigs, moss, and accumulated debris from all gutters.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/downpipe-unblocking-service.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Droplets className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Downpipe Unblocking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Professional unblocking of downpipes to ensure proper water flow and drainage.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/gutter-rinsing-service.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Thorough Rinsing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Complete system flush to test flow and remove any remaining debris or blockages.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/roof-leaf-sweep-service.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Roof Leaf-Sweep</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Clearing loose debris from roof areas to prevent future gutter blockages.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/cleanup-service.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Surroundings Cleanup</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Complete cleanup of work areas, leaving your property tidy and debris-free.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/eco-disposal-service.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Responsible Disposal</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Eco-friendly disposal of all debris and waste materials from your property.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Guide */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Gutter Cleaning Pricing</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Transparent pricing based on property size and complexity. Final quote depends on access and condition.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-xl">Single-Level Properties</CardTitle>
                <p className="text-muted-foreground">Standard residential homes</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Complete gutter cleaning</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Downpipe unblocking</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">System flush & test</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Debris disposal</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-2xl font-bold">From $XXX</p>
                  <p className="text-sm text-muted-foreground">Most residential properties</p>
                </div>
              </CardContent>
            </Card>

            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-xl">Double-Level Properties</CardTitle>
                <p className="text-muted-foreground">Two-story homes & complex rooflines</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Multi-level gutter cleaning</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Complex downpipe systems</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Safety equipment & procedures</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Extended roof sweep</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-2xl font-bold">From $XXX</p>
                  <p className="text-sm text-muted-foreground">Complex properties</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground mb-4">
              All services include safety compliance, insurance coverage, and satisfaction guarantee.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">Get Your Custom Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Gutter Cleaning Matters */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Why Regular Gutter Cleaning Matters</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Prevent Water Damage</h3>
                  <p className="text-muted-foreground">
                    Blocked gutters can cause water to overflow, damaging foundations, walls, and landscaping.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Protect Your Investment</h3>
                  <p className="text-muted-foreground">
                    Regular maintenance prevents costly repairs and extends the life of your gutter system.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Droplets className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Maintain Proper Drainage</h3>
                  <p className="text-muted-foreground">
                    Clean gutters ensure rainwater flows away from your property as designed.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Seasonal Maintenance</h3>
                  <p className="text-muted-foreground">
                    Auckland's climate requires regular cleaning, especially after autumn leaf-fall and storms.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-5"
                style={{
                  backgroundImage: "url('/gutter-maintenance-schedule.jpg')",
                }}
              />
              <div className="relative">
                <h3 className="text-2xl font-bold mb-6 text-center">Recommended Frequency</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>
                      <strong>Twice yearly:</strong> Most Auckland properties
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>
                      <strong>Quarterly:</strong> Properties with many trees
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>
                      <strong>After storms:</strong> Emergency cleaning available
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>
                      <strong>Before winter:</strong> Prepare for heavy rains
                    </span>
                  </div>
                </div>
                <div className="mt-8 space-y-3">
                  <Button size="lg" className="w-full" asChild>
                    <Link href="/contact">Schedule Service</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="w-full bg-transparent" asChild>
                    <a href="tel:0224012900">Emergency Call</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Protect Your Property Today</h2>
          <p className="text-xl opacity-90 text-pretty">
            Don't wait for water damage. Get your gutters professionally cleaned and maintained by Auckland's trusted
            experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Get Gutter Quote</Link>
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
    </div>
  )
}
