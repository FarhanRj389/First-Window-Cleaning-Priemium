import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Phone, Mail, HelpCircle, Clock, Shield, Droplets, Leaf, DollarSign } from "lucide-react"

const faqCategories = [
  {
    title: "Service & Scheduling",
    icon: Clock,
    faqs: [
      {
        question: "How often should I clean my windows?",
        answer:
          "Every 3–6 months for most homes; monthly or quarterly for street-front businesses. Auckland's climate and your property's exposure to dust, salt air, and tree coverage will influence the ideal frequency. We can recommend a schedule during your initial consultation.",
      },
      {
        question: "Do you work in light rain?",
        answer:
          "Yes, drizzle is fine for window cleaning as we use purified water systems. However, heavy rain or high winds will be rescheduled for safety reasons. We monitor weather conditions and will contact you if conditions aren't suitable.",
      },
      {
        question: "What time do you typically arrive?",
        answer:
          "We work Monday to Saturday, 8:00 AM to 6:00 PM. We'll provide a time window when booking and send a courtesy text 30 minutes before arrival. For commercial clients, we offer before/after hours service to minimize disruption.",
      },
      {
        question: "Do I need to be home during the service?",
        answer:
          "Not necessarily. Many clients leave us to work while they're out. We just need access to the property and any specific instructions. For interior cleaning, someone does need to be present to let us in.",
      },
    ],
  },
  {
    title: "Insurance & Safety",
    icon: Shield,
    faqs: [
      {
        question: "Are you insured?",
        answer:
          "Yes — we carry comprehensive public liability insurance and all team members are covered by ACC. We're fully compliant with health and safety regulations and provide detailed RAMS documentation for commercial sites.",
      },
      {
        question: "What safety measures do you take?",
        answer:
          "We follow strict safety protocols including site-specific safety plans, proper ladder stabilization, fall prevention equipment, and electrical awareness. Our team is trained in working at heights and we never compromise on safety.",
      },
      {
        question: "What if something gets damaged?",
        answer:
          "While extremely rare due to our careful approach, our comprehensive insurance covers any accidental damage. We'll assess, report, and arrange repairs or replacement through our insurance provider at no cost to you.",
      },
    ],
  },
  {
    title: "Service Details",
    icon: Droplets,
    faqs: [
      {
        question: "What about frames, tracks & screens?",
        answer:
          "Frames and sills are included in our standard service. Tracks are cleaned and lightly vacuumed. Screens and mirrors are available as add-ons or included in our premium packages. We'll discuss what's included when providing your quote.",
      },
      {
        question: "Do you clean inside and outside?",
        answer:
          "Yes, we offer both interior and exterior cleaning. Many clients choose our 'Inside & Out' package for the complete service. Exterior-only cleaning is also available for regular maintenance between full services.",
      },
      {
        question: "What about high or hard-to-reach windows?",
        answer:
          "We're equipped for multi-story properties with professional-grade ladders, poles, and safety equipment. For very high commercial buildings, we can arrange specialized access equipment. Safety is always our priority.",
      },
      {
        question: "Can you remove construction residue?",
        answer:
          "Absolutely. Our post-construction service uses razor-safe techniques to remove paint specks, silicone, adhesive residue, and construction dust without damaging the glass. This is perfect for new builds, renovations, and handovers.",
      },
    ],
  },
  {
    title: "Environmental & Health",
    icon: Leaf,
    faqs: [
      {
        question: "Will chemicals harm my garden or pets?",
        answer:
          "We use eco-friendly, biodegradable solutions that are safe for your family, pets, and garden. Our cleaning products break down naturally and we rinse thoroughly to ensure no residue remains.",
      },
      {
        question: "What cleaning products do you use?",
        answer:
          "We use professional-grade, environmentally safe cleaning solutions combined with purified water systems. Our products are specifically designed for streak-free results while being gentle on your property and the environment.",
      },
      {
        question: "Do you use a lot of water?",
        answer:
          "We use water-efficient methods including purified water systems that require less rinsing. Our techniques minimize water usage while maximizing results, making our service environmentally responsible.",
      },
    ],
  },
  {
    title: "Pricing & Payment",
    icon: DollarSign,
    faqs: [
      {
        question: "How do you calculate pricing?",
        answer:
          "Pricing depends on property size, number of windows, accessibility, and services required. We provide transparent quotes with no hidden fees. Most residential properties range from $XXX-$XXX, with commercial quotes customized to your needs.",
      },
      {
        question: "Do you offer discounts for regular service?",
        answer:
          "Yes! Our maintenance plans offer 5-15% discounts depending on frequency. Monthly clients receive the best rates, plus priority booking and emergency call-out inclusion.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept cash, bank transfer, and all major credit cards. Payment is due upon completion of service. For regular maintenance clients, we can arrange monthly invoicing.",
      },
      {
        question: "Is there a minimum charge?",
        answer:
          "We have a minimum service charge to cover travel and setup costs. This will be clearly stated in your quote. Most standard residential properties exceed this minimum.",
      },
    ],
  },
]

export default function FAQsPage() {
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
            <span className="text-foreground">FAQs</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 bg-cover bg-center bg-no-repeat">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
          style={{
            backgroundImage: "url('/faqs-hero-background.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto">
              <HelpCircle className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-balance text-white">
              Frequently Asked <span className="text-blue-200">Questions</span>
            </h1>
            <p className="text-xl text-white/90 text-pretty leading-relaxed max-w-2xl mx-auto">
              Everything you need to know about our window cleaning services. Can't find what you're looking for? Give
              us a call.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {faqCategories.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <div className="flex items-center space-x-3 mb-8">
                  <div
                    className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center relative overflow-hidden group"
                    style={{
                      backgroundImage: `url('/faq-category-${categoryIndex + 1}.jpg')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div className="absolute inset-0 bg-primary/80 group-hover:bg-primary/70 transition-colors" />
                    <category.icon className="h-6 w-6 text-white relative z-10" />
                  </div>
                  <h2 className="text-2xl font-bold">{category.title}</h2>
                </div>

                <Accordion type="single" collapsible className="space-y-4">
                  {category.faqs.map((faq, faqIndex) => (
                    <AccordionItem
                      key={faqIndex}
                      value={`${categoryIndex}-${faqIndex}`}
                      className="border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left hover:no-underline py-6">
                        <span className="font-semibold">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="pb-6 text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Our friendly team is here to help. Get in touch for personalized answers about your specific window
                cleaning needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <a href="tel:0224012900">
                    <Phone className="h-4 w-4 mr-2" />
                    Call 022 401 2900
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Message
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Popular Topics</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Quick answers to our most commonly asked questions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Service Frequency</h3>
                <p className="text-sm text-muted-foreground">
                  Most homes: every 3-6 months. Businesses: monthly or quarterly depending on location and foot traffic.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Insurance & Safety</h3>
                <p className="text-sm text-muted-foreground">
                  Fully insured with comprehensive public liability. All safety protocols followed for your peace of
                  mind.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Eco-Friendly</h3>
                <p className="text-sm text-muted-foreground">
                  Safe, biodegradable products that won't harm your family, pets, or garden. Environmentally responsible
                  service.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Droplets className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Weather Conditions</h3>
                <p className="text-sm text-muted-foreground">
                  Light rain is fine for cleaning. Heavy rain or high winds will be rescheduled for safety and quality.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Transparent Pricing</h3>
                <p className="text-sm text-muted-foreground">
                  Clear quotes with no hidden fees. Maintenance plans available with discounted rates for regular
                  service.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <HelpCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Service Guarantee</h3>
                <p className="text-sm text-muted-foreground">
                  100% satisfaction guarantee. We'll return to address any concerns at no extra cost to you.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Ready to Get Started?</h2>
          <p className="text-xl opacity-90 text-pretty">
            Have all your questions answered? Get your free quote today and experience Auckland's premier window
            cleaning service.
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
                <Link href="/faqs" className="block text-primary font-medium">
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
