import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Building, Clock, Shield, Users, FileText } from "lucide-react"

export default function CommercialPage() {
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
            <span className="text-foreground">Commercial Window Cleaning</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section
        className="relative py-20 bg-cover bg-center bg-no-repeat "
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), url('/modern-office-building-with-clean-windows-commerci.jpg')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 backdrop-blur-sm  py-4">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto">
              <Building className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white">
              Commercial Window <span className="text-primary">Cleaning</span>
            </h1>
            <p className="text-xl text-muted-foreground text-white leading-relaxed max-w-2xl mx-auto">
              First impressions matter. We keep storefronts, offices, and multi-site portfolios shining with flexible
              schedules and clear H&S documentation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">Request Business Quote</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white hover:border-primary text-black hover:bg-transparent hover:text-primary"
                asChild
              >
                <a href="tel:0224012900">Call 022 401 2900</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Commercial Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Professional window cleaning solutions for businesses of all sizes across Auckland.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center shadow-[2px_2px_8px_1px_rgba(17,28,120,1)]">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Building className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Shops & Cafés</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Storefront window cleaning to attract customers and maintain professional appearance.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-[2px_2px_8px_1px_rgba(17,28,120,1)]">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Offices</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Regular office window cleaning to create a bright, professional work environment.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-[2px_2px_8px_1px_rgba(17,28,120,1)]">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Showrooms</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Pristine window cleaning for showrooms to showcase products in the best light.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-[2px_2px_8px_1px_rgba(17,28,120,1)]">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Building className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Multi-Level Exteriors</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Specialized equipment and safety protocols for high-rise and multi-story buildings.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-[2px_2px_8px_1px_rgba(17,28,120,1)]">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Flexible Scheduling</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Before/after hours service to minimize disruption to your business operations.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-[2px_2px_8px_1px_rgba(17,28,120,1)]">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Maintenance Plans</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Regular scheduled cleaning with discounted rates and priority booking.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Maintenance Plans */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Business Maintenance Plans</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Keep your business looking professional year-round with our scheduled maintenance programs.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-xl">Monthly Care</CardTitle>
                <p className="text-muted-foreground">Perfect for high-traffic locations</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Monthly scheduled cleaning</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Priority booking</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">15% discount on services</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Emergency call-outs included</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-lg font-bold">Custom Pricing</p>
                  <p className="text-sm text-muted-foreground">Based on your needs</p>
                </div>
              </CardContent>
            </Card>

            <Card className="relative border-primary/50 shadow-lg">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">Most Popular</Badge>
              <CardHeader>
                <CardTitle className="text-xl">Quarterly Care</CardTitle>
                <p className="text-muted-foreground">Ideal for most businesses</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Quarterly scheduled cleaning</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Seasonal deep clean</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">10% discount on services</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Flexible rescheduling</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-lg font-bold">Custom Pricing</p>
                  <p className="text-sm text-muted-foreground">Tailored to your business</p>
                </div>
              </CardContent>
            </Card>

            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-xl">Bi-Annual Care</CardTitle>
                <p className="text-muted-foreground">Cost-effective maintenance</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Twice yearly cleaning</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Spring & autumn service</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">5% discount on services</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">Advance scheduling</span>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-lg font-bold">Custom Pricing</p>
                  <p className="text-sm text-muted-foreground">Budget-friendly option</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground mb-4">
              All maintenance plans include comprehensive H&S documentation and flexible scheduling options.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">Discuss Your Business Needs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us for Commercial */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Why Businesses Choose Us</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Complete H&S Documentation</h3>
                  <p className="text-muted-foreground">
                    Full health and safety compliance with detailed RAMS documentation for all commercial sites.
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
                    Before/after hours service to minimize disruption to your business operations and customers.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Fully Insured & Certified</h3>
                  <p className="text-muted-foreground">
                    Comprehensive public liability insurance and certified safety training for all team members.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Multi-Site Management</h3>
                  <p className="text-muted-foreground">
                    Coordinated service across multiple locations with consistent quality and reporting.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Ready to Partner?</h3>
              <div className="space-y-4">
                <Button size="lg" className="w-full" asChild>
                  <Link href="/contact">Request Business Quote</Link>
                </Button>
                <Button size="lg" variant="outline" className="w-full bg-transparent" asChild>
                  <a href="tel:0224012900">Call 022 401 2900</a>
                </Button>
                <p className="text-sm text-muted-foreground text-center">
                  Free site assessment • Custom maintenance plans • Priority service
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
