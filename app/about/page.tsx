import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Users, Shield, Leaf, Star, Award, Heart } from "lucide-react"

export default function AboutPage() {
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
            <span className="text-foreground">About</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-20"
          style={{
            backgroundImage: "url('/about-hero-background.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/20" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-balance">
              About <span className="text-primary">First Window Cleaning</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-2xl mx-auto">
              At First Window Cleaning, we believe clean windows don't just look good — they change how a space feels.
              Our Auckland team brings precision, care, and a friendly attitude to every job.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">Who We Are</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  At First Window Cleaning, we believe clean windows don't just look good — they change how a space
                  feels. Our Auckland team brings precision, care, and a friendly attitude to every job.
                </p>
                <p>
                  Founded on the principle that every property deserves the luxury of crystal-clear views, we've built
                  our reputation on delivering exceptional results with a personal touch. Whether it's a family home in
                  Ponsonby or a commercial building in the CBD, we approach every project with the same commitment to
                  excellence.
                </p>
                <p>
                  Our team understands that inviting someone into your space is about trust. That's why we've made
                  reliability, professionalism, and respect the cornerstones of our service.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <Card className="text-center p-6 relative overflow-hidden group">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                    style={{
                      backgroundImage: "url('/experience-badge.jpg')",
                    }}
                  />
                  <div className="relative">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">10+ Years</h3>
                    <p className="text-sm text-muted-foreground">Experience</p>
                  </div>
                </Card>
                <Card className="text-center p-6 relative overflow-hidden group">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                    style={{
                      backgroundImage: "url('/happy-customers.jpg')",
                    }}
                  />
                  <div className="relative">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">1000+</h3>
                    <p className="text-sm text-muted-foreground">Happy Customers</p>
                  </div>
                </Card>
              </div>
              <div className="space-y-4 mt-8">
                <Card className="text-center p-6 relative overflow-hidden group">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                    style={{
                      backgroundImage: "url('/five-star-service.jpg')",
                    }}
                  />
                  <div className="relative">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Star className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">5-Star</h3>
                    <p className="text-sm text-muted-foreground">Rated Service</p>
                  </div>
                </Card>
                <Card className="text-center p-6 relative overflow-hidden group">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                    style={{
                      backgroundImage: "url('/fully-insured.jpg')",
                    }}
                  />
                  <div className="relative">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">Fully</h3>
                    <p className="text-sm text-muted-foreground">Insured</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">What Sets Us Apart</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our commitment to excellence goes beyond just cleaning windows — it's about delivering an experience that
              exceeds expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/trained-professionals.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Trained & Insured Professionals</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our team is fully trained in the latest techniques and safety protocols, with comprehensive insurance
                  coverage for complete peace of mind.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/eco-friendly-products.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Eco-Friendly Products & Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We use biodegradable, environmentally safe cleaning products that are gentle on your property and the
                  planet.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/customer-service.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Customer-First Service Culture</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Every interaction is guided by respect, reliability, and a genuine desire to exceed your expectations.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/competitive-pricing.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Clear, Competitive Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Transparent quotes with no hidden fees or surprise charges. You'll know exactly what you're paying
                  for.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/auckland-local-knowledge.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Local Knowledge of Auckland</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We understand Auckland's unique weather patterns and building types, tailoring our approach
                  accordingly.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/quality-guarantee.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Quality Guarantee</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We stand behind our work with a satisfaction guarantee and will return to address any concerns at no
                  extra cost.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Our Vision</h2>
          <div className="relative bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 lg:p-12 overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-5"
              style={{
                backgroundImage: "url('/vision-background.jpg')",
              }}
            />
            <div className="relative">
              <blockquote className="text-2xl lg:text-3xl font-medium text-balance leading-relaxed">
                "To be Auckland's first choice for luxury window care — delivering lasting shine and five-star service,
                every time."
              </blockquote>
              <div className="mt-8 space-y-4 text-lg text-muted-foreground">
                <p>
                  We envision a future where every Auckland property owner has access to premium window cleaning
                  services that enhance both the beauty and value of their investment.
                </p>
                <p>
                  Through continuous improvement, environmental responsibility, and unwavering commitment to customer
                  satisfaction, we're building lasting relationships that span generations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSR & Sustainability */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Our Commitment to Sustainability</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              We believe in protecting the environment while delivering exceptional service to our community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4 relative group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-lg"
                style={{
                  backgroundImage: "url('/water-wise-methods.jpg')",
                }}
              />
              <div className="relative">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Leaf className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Water-Wise Methods</h3>
                <p className="text-muted-foreground text-sm">
                  Efficient techniques that minimize water usage while maximizing results.
                </p>
              </div>
            </div>

            <div className="text-center space-y-4 relative group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-lg"
                style={{
                  backgroundImage: "url('/safe-detergents.jpg')",
                }}
              />
              <div className="relative">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Safe Detergents</h3>
                <p className="text-muted-foreground text-sm">
                  Biodegradable cleaning products that are safe for your family and pets.
                </p>
              </div>
            </div>

            <div className="text-center space-y-4 relative group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-lg"
                style={{
                  backgroundImage: "url('/recycling-program.jpg')",
                }}
              />
              <div className="relative">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Recycling Program</h3>
                <p className="text-muted-foreground text-sm">
                  Comprehensive recycling of bottles and packaging materials.
                </p>
              </div>
            </div>

            <div className="text-center space-y-4 relative group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-lg"
                style={{
                  backgroundImage: "url('/community-focus.jpg')",
                }}
              />
              <div className="relative">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Community Focus</h3>
                <p className="text-muted-foreground text-sm">
                  Supporting local Auckland businesses and community initiatives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ready to Experience the Difference?</h2>
          <p className="text-xl opacity-90 text-pretty">
            Join hundreds of satisfied Auckland customers who trust First Window Cleaning for their premium window care
            needs.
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
    </div>
  )
}
