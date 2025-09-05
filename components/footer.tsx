import Link from "next/link"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4">First Window Cleaning</h3>
            <p className="text-slate-300 mb-4">
              Auckland's premier window cleaning service. Professional, reliable, and eco-friendly.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <a href="tel:0224012900" className="hover:text-blue-400 transition-colors">
                  022 401 2900
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@firstwindowcleaning.co.nz" className="hover:text-blue-400 transition-colors">
                  info@firstwindowcleaning.co.nz
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span className="text-slate-300">Auckland, New Zealand</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span className="text-slate-300">Mon-Sat 8:00-6:00</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services/residential" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Residential Cleaning
                </Link>
              </li>
              <li>
                <Link href="/services/commercial" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Commercial Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/services/post-construction"
                  className="text-slate-300 hover:text-blue-400 transition-colors"
                >
                  Post-Construction
                </Link>
              </li>
              <li>
                <Link href="/services/gutter-cleaning" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Gutter Cleaning
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-slate-300 hover:text-blue-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/our-work" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/service-areas" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="text-slate-300 hover:text-blue-400 transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Started */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Get Started</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/book-now" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Book Now
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Get Free Quote
                </Link>
              </li>
              <li>
                <a href="tel:0224012900" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Call for Quote
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">© 2024 First Window Cleaning. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
