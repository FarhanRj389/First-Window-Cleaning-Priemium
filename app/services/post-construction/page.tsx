import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Wrench, Shield, Clock, AlertTriangle } from "lucide-react"

export default function PostConstructionPage() {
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
            <span className="text-foreground">Post-Construction Cleaning</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 to-primary/10 py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-20"
          style={{
            backgroundImage: "url('/post-construction-hero-background.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
              <Wrench className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-balance">
              Post-Construction <span className="text-primary">Window Cleaning</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-2xl mx-auto">
              Builders' dust, paint specks, silicone — removed safely without scratching. Ideal for new builds,
              renovations, and handovers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">Book Post-Build Clean</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="tel:0224012900">Call 022 401 2900</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What We Remove */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">What We Safely Remove</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Specialized techniques and tools to remove construction residue without damaging your new windows.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/construction-dust-debris.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Construction Dust & Debris</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Fine dust particles and debris that accumulate during construction work.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/paint-specks-overspray.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Wrench className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Paint Specks & Overspray</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Paint drops and overspray removed using razor-safe techniques.</p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/silicone-sealant-residue.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Silicone & Sealant Residue</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Careful removal of silicone smears and sealant residue from glass surfaces.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/adhesive-tape-marks.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Adhesive & Tape Marks</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Safe removal of painters' tape residue and adhesive marks.</p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/concrete-mortar-splashes.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Concrete & Mortar Splashes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Specialized removal of concrete splashes and mortar without scratching.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: "url('/protective-film-stickers.jpg')",
                }}
              />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Wrench className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Protective Film & Stickers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Complete removal of protective films and manufacturer stickers.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Our Specialized Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              A careful, methodical approach to ensure your new windows are pristine without any damage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center flex-shrink-0 text-lg font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Site Assessment</h3>
                  <p className="text-muted-foreground">
                    Thorough inspection to identify all types of construction residue and plan the safest removal
                    approach.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center flex-shrink-0 text-lg font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Razor-Safe Technique</h3>
                  <p className="text-muted-foreground">
                    Professional razor blade technique to remove stubborn residue without scratching or damaging glass.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center flex-shrink-0 text-lg font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Deep Clean & Polish</h3>
                  <p className="text-muted-foreground">
                    Complete cleaning and polishing to final-clean standards, ready for handover or occupancy.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center flex-shrink-0 text-lg font-bold">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Quality Inspection</h3>
                  <p className="text-muted-foreground">
                    Final inspection and before/after documentation to ensure handover-ready standards.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-5"
                style={{
                  backgroundImage: "url('/post-construction-process.jpg')",
                }}
              />
              <div className="relative">
                <h3 className="text-2xl font-bold mb-6 text-center">Perfect for:</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>New home builds</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>Home renovations</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>Commercial fit-outs</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>Property handovers</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span>Window replacements</span>
                  </div>
                </div>
                <div className="mt-8 space-y-3">
                  <Button size="lg" className="w-full" asChild>
                    <Link href="/contact">Get Quote</Link>
                  </Button>
                  <Button size="lg" variant="outline" className="w-full bg-transparent" asChild>
                    <a href="tel:0224012900">Call Now</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Why Choose Our Post-Construction Service</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Damage-Free Guarantee</h3>
              <p className="text-muted-foreground">
                Professional techniques ensure no scratches or damage to your new windows.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Handover Ready</h3>
              <p className="text-muted-foreground">
                Final-clean standards perfect for property handovers and new occupancy.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Wrench className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Specialized Equipment</h3>
              <p className="text-muted-foreground">
                Professional-grade tools and techniques for safe construction residue removal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ready for Handover?</h2>
          <p className="text-xl opacity-90 text-pretty">
            Get your construction project ready for handover with our specialized post-construction window cleaning
            service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Book Post-Build Clean</Link>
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
