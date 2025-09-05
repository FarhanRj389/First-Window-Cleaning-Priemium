import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Clock, Phone } from "lucide-react"
import Link from "next/link"

export default function ServiceAreasPage() {
  const areas = [
    "Auckland CBD",
    "Ponsonby",
    "Parnell",
    "Newmarket",
    "Remuera",
    "Epsom",
    "Mount Eden",
    "Kingsland",
    "Grey Lynn",
    "Herne Bay",
    "Saint Marys Bay",
    "Freemans Bay",
    "Viaduct Harbour",
    "Wynyard Quarter",
    "Mission Bay",
    "Kohimarama",
    "Saint Heliers",
    "Glendowie",
    "Meadowbank",
    "Orakei",
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground py-16">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/auckland-service-areas-hero.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary/90" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Auckland Service Areas</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Professional window cleaning services across Auckland's premium suburbs and commercial districts
          </p>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Areas We Service</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We proudly serve Auckland's most prestigious neighborhoods with our premium window cleaning services
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
            {areas.map((area, index) => (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 relative overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                    style={{
                      backgroundImage: `url('/area-${(index % 5) + 1}.jpg')`,
                    }}
                  />
                  <MapPin className="h-5 w-5 text-primary mx-auto mb-2 relative z-10" />
                  <p className="font-medium relative z-10">{area}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Service Info */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Service Hours</h3>
                <p className="text-muted-foreground">
                  Monday - Saturday
                  <br />
                  8:00 AM - 6:00 PM
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <MapPin className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Coverage Area</h3>
                <p className="text-muted-foreground">
                  Central Auckland
                  <br />& Eastern Suburbs
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Free Quotes</h3>
                <p className="text-muted-foreground">
                  On-site assessment
                  <br />
                  No obligation
                </p>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Don't see your area listed?</h3>
            <p className="text-lg text-muted-foreground mb-6">
              We're expanding our service areas. Contact us to check availability in your location.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="tel:0224012900">Call 022 401 2900</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
