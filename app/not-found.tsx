import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Home, ArrowLeft, Mail, Phone, Search, FileText, Users, Zap } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center px-4">
      <div className="container mx-auto max-w-4xl text-center">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="mb-8">
            <h1 className="text-8xl font-heading font-bold text-[#fcb218] mb-4 sm:text-9xl">404</h1>
            <h2 className="text-3xl font-heading font-bold text-white mb-4 sm:text-4xl">Page Not Found</h2>
            <p className="text-lg text-white/80 font-body max-w-2xl mx-auto leading-relaxed">
              Oops! The page you're looking for seems to have wandered off. Don't worry, even the best conversion rates
              can't prevent a 404 sometimes.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild className="cromize-button font-button px-6 py-3">
              <Link href="/">
                <Home className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 font-button px-6 py-3 bg-transparent"
            >
              <Link href="/contact">
                <Mail className="w-4 h-4 mr-2" />
                Contact Us
              </Link>
            </Button>
          </div>
        </div>

        {/* Important Pages Grid */}
        <div className="mb-12">
          <h3 className="text-2xl font-heading font-bold text-white mb-8">Popular Pages</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#fcb218]/20 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#fcb218]/30 transition-colors">
                  <Zap className="w-6 h-6 text-[#fcb218]" />
                </div>
                <h4 className="text-lg font-heading font-semibold text-white mb-2">Ongoing CRO</h4>
                <p className="text-white/70 font-body text-sm mb-4">Continuous optimization for your Shopify store</p>
                <Button asChild variant="ghost" className="text-[#fcb218] hover:bg-[#fcb218]/10 font-button">
                  <Link href="/ongoing-cro">
                    Learn More
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#fcb218]/20 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#fcb218]/30 transition-colors">
                  <FileText className="w-6 h-6 text-[#fcb218]" />
                </div>
                <h4 className="text-lg font-heading font-semibold text-white mb-2">Landing Pages</h4>
                <p className="text-white/70 font-body text-sm mb-4">High-converting custom landing pages</p>
                <Button asChild variant="ghost" className="text-[#fcb218] hover:bg-[#fcb218]/10 font-button">
                  <Link href="/landing-page-design">
                    Learn More
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#fcb218]/20 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#fcb218]/30 transition-colors">
                  <Users className="w-6 h-6 text-[#fcb218]" />
                </div>
                <h4 className="text-lg font-heading font-semibold text-white mb-2">About Us</h4>
                <p className="text-white/70 font-body text-sm mb-4">Learn about our CRO expertise and approach</p>
                <Button asChild variant="ghost" className="text-[#fcb218] hover:bg-[#fcb218]/10 font-button">
                  <Link href="/about">
                    Learn More
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#fcb218]/20 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#fcb218]/30 transition-colors">
                  <Search className="w-6 h-6 text-[#fcb218]" />
                </div>
                <h4 className="text-lg font-heading font-semibold text-white mb-2">FAQ</h4>
                <p className="text-white/70 font-body text-sm mb-4">Common questions about CRO and our services</p>
                <Button asChild variant="ghost" className="text-[#fcb218] hover:bg-[#fcb218]/10 font-button">
                  <Link href="/faq">
                    Learn More
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#fcb218]/20 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#fcb218]/30 transition-colors">
                  <Mail className="w-6 h-6 text-[#fcb218]" />
                </div>
                <h4 className="text-lg font-heading font-semibold text-white mb-2">Contact</h4>
                <p className="text-white/70 font-body text-sm mb-4">Get your free CRO consultation today</p>
                <Button asChild variant="ghost" className="text-[#fcb218] hover:bg-[#fcb218]/10 font-button">
                  <Link href="/contact">
                    Learn More
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#fcb218]/20 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#fcb218]/30 transition-colors">
                  <FileText className="w-6 h-6 text-[#fcb218]" />
                </div>
                <h4 className="text-lg font-heading font-semibold text-white mb-2">Privacy Policy</h4>
                <p className="text-white/70 font-body text-sm mb-4">How we protect and handle your data</p>
                <Button asChild variant="ghost" className="text-[#fcb218] hover:bg-[#fcb218]/10 font-button">
                  <Link href="/privacy-policy">
                    Learn More
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact CTA */}
        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-heading font-bold text-white mb-4">
              Still Can't Find What You're Looking For?
            </h3>
            <p className="text-white/80 font-body mb-6 max-w-2xl mx-auto">
              Our CRO experts are here to help. Get in touch and we'll guide you to the right solution for your
              conversion optimization needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="cromize-button font-button px-6 py-3">
                <Link href="/contact">
                  <Mail className="w-4 h-4 mr-2" />
                  Get Free Consultation
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 font-button px-6 py-3 bg-transparent"
              >
                <a href="https://wa.me/919718922022" target="_blank" rel="noopener noreferrer">
                  <Phone className="w-4 h-4 mr-2" />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
