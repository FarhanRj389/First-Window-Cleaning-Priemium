"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-sm text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6">
          <a href="tel:0224012900" className="hover:underline font-medium">
            022 401 2900
          </a>
          <span className="hidden sm:inline">•</span>
          <span>Free onsite quote in Auckland</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
            <img src="/logo.png" alt="Logo" className="w-10 h-10"/>
              <div className="text-2xl font-bold text-primary">First Window Cleaning</div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors">
                  <span>Services</span>
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem asChild>
                    <Link href="/services/residential">Residential</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/services/commercial">Commercial</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/services/post-construction">Post-Construction</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/services/gutter-cleaning">Gutter Cleaning</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled>Building Wash - Coming Soon</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link href="/our-work" className="text-foreground hover:text-primary transition-colors">
                Our Work
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/faqs" className="text-foreground hover:text-primary transition-colors">
                FAQs
              </Link>
              <Link href="/service-areas" className="text-foreground hover:text-primary transition-colors">
                Service Areas
              </Link>
              <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Button asChild>
                <Link href="/book-now">Book Now</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button className="lg:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden py-4 border-t border-border">
              <nav className="flex flex-col space-y-4">
                <Link href="/" className="text-foreground hover:text-primary transition-colors">
                  Home
                </Link>
                <div className="pl-4 space-y-2">
                  <div className="font-medium text-muted-foreground">Services</div>
                  <Link
                    href="/services/residential"
                    className="block text-foreground hover:text-primary transition-colors"
                  >
                    Residential
                  </Link>
                  <Link
                    href="/services/commercial"
                    className="block text-foreground hover:text-primary transition-colors"
                  >
                    Commercial
                  </Link>
                  <Link
                    href="/services/post-construction"
                    className="block text-foreground hover:text-primary transition-colors"
                  >
                    Post-Construction
                  </Link>
                  <Link
                    href="/services/gutter-cleaning"
                    className="block text-foreground hover:text-primary transition-colors"
                  >
                    Gutter Cleaning
                  </Link>
                  <span className="block text-muted-foreground">Building Wash - Coming Soon</span>
                </div>
                <Link href="/our-work" className="text-foreground hover:text-primary transition-colors">
                  Our Work
                </Link>
                <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                  About
                </Link>
                <Link href="/faqs" className="text-foreground hover:text-primary transition-colors">
                  FAQs
                </Link>
                <Link href="/service-areas" className="text-foreground hover:text-primary transition-colors">
                  Service Areas
                </Link>
                <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
                <Button asChild className="w-fit">
                  <Link href="/book-now">Book Now</Link>
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  )
}
