"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, Mail, MessageSquare, Phone, Star } from "lucide-react"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    monthlyRevenue: "",
    currentCR: "",
    message: "",
    service: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "ccb8995e-4a7c-4f83-acaa-6cc1ab534337",
          ...formData,
          subject: `New CRO Inquiry from ${formData.name} - ${formData.service}`,
        }),
      })

      if (response.ok) {
        setIsSubmitted(true)
        setFormData({
          name: "",
          email: "",
          company: "",
          website: "",
          monthlyRevenue: "",
          currentCR: "",
          message: "",
          service: "",
        })
      } else {
        throw new Error("Form submission failed")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("There was an error submitting your form. Please try again or contact us directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (isSubmitted) {
    return (
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="mb-8">
            <CheckCircle2 className="w-16 h-16 text-[#fcb218] mx-auto mb-4" />
            <h1 className="text-4xl font-heading font-bold text-white mb-4">Thank You!</h1>
            <p className="text-lg text-white/80 font-body leading-relaxed">
              We've received your inquiry and will get back to you within 24 hours with a personalized CRO strategy for
              your store.
            </p>
          </div>
          <div className="glass-border rounded-lg p-6 bg-white/5">
            <h3 className="text-xl font-heading text-white mb-3">What happens next?</h3>
            <ul className="text-left space-y-2 text-white/80 font-body">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#fcb218] mt-1 flex-shrink-0" />
                <span>We'll review your store and current performance</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#fcb218] mt-1 flex-shrink-0" />
                <span>Prepare a custom CRO strategy and audit</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#fcb218] mt-1 flex-shrink-0" />
                <span>Schedule a call to discuss your optimization opportunities</span>
              </li>
            </ul>
          </div>
          <div className="mt-8">
            <Button asChild className="cromize-button font-button px-8 py-3">
              <a href="/">Back to Home</a>
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <div className="mx-auto mb-6 inline-flex items-center px-4 py-2 text-sm font-body font-medium tracking-wide bg-transparent border-2 border-[#fcb218] text-[#fcb218] rounded-sm">
            Free CRO Audit Included
          </div>
          <h1 className="text-4xl font-heading font-bold text-white mb-4 sm:text-5xl">
            Get Your Free CRO Consultation
          </h1>
          <p className="text-lg text-white/80 font-body max-w-3xl mx-auto leading-relaxed">
            Ready to boost your conversions? Get a personalized CRO strategy and free audit for your Shopify store.
            We'll show you exactly how to increase your conversion rates by 30-50%.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-2xl font-heading text-white">Tell Us About Your Store</CardTitle>
                <p className="text-white/70 font-body">
                  The more details you provide, the better we can tailor our CRO strategy for your business.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-white font-body">
                        Name *
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-white font-body">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-white font-body">
                        Company/Brand Name
                      </Label>
                      <Input
                        id="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleInputChange("company", e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                        placeholder="Your company name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="website" className="text-white font-body">
                        Website URL
                      </Label>
                      <Input
                        id="website"
                        type="url"
                        value={formData.website}
                        onChange={(e) => handleInputChange("website", e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                        placeholder="https://yourstore.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-white font-body">
                      Service Interest *
                    </Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) => handleInputChange("service", value)}
                      required
                    >
                      <SelectTrigger className="bg-white/10 border-white/20 text-white [&>span]:text-white [&>svg]:text-white">
                        <SelectValue placeholder="Select the service you're interested in" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ongoing-cro">Ongoing CRO Optimization</SelectItem>
                        <SelectItem value="landing-pages">Custom Landing Pages</SelectItem>
                        <SelectItem value="cro-audit">CRO Audit Only</SelectItem>
                        <SelectItem value="consultation">Strategy Consultation</SelectItem>
                        <SelectItem value="other">Other/Not Sure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="monthlyRevenue" className="text-white font-body">
                        Monthly Revenue
                      </Label>
                      <Select
                        value={formData.monthlyRevenue}
                        onValueChange={(value) => handleInputChange("monthlyRevenue", value)}
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white [&>span]:text-white [&>svg]:text-white">
                          <SelectValue placeholder="Select your monthly revenue range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-10k">Under $10k</SelectItem>
                          <SelectItem value="10k-50k">$10k - $50k</SelectItem>
                          <SelectItem value="50k-100k">$50k - $100k</SelectItem>
                          <SelectItem value="100k-500k">$100k - $500k</SelectItem>
                          <SelectItem value="500k-1m">$500k - $1M</SelectItem>
                          <SelectItem value="over-1m">Over $1M</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currentCR" className="text-white font-body">
                        Current Conversion Rate
                      </Label>
                      <Select
                        value={formData.currentCR}
                        onValueChange={(value) => handleInputChange("currentCR", value)}
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white [&>span]:text-white [&>svg]:text-white">
                          <SelectValue placeholder="Select your current conversion rate" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-1">Under 1%</SelectItem>
                          <SelectItem value="1-2">1% - 2%</SelectItem>
                          <SelectItem value="2-3">2% - 3%</SelectItem>
                          <SelectItem value="3-5">3% - 5%</SelectItem>
                          <SelectItem value="over-5">Over 5%</SelectItem>
                          <SelectItem value="not-sure">Not sure</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-white font-body">
                      Tell us about your goals
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50 min-h-[120px]"
                      placeholder="What are your main conversion challenges? What results are you hoping to achieve? Any specific questions about CRO?"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="cromize-button font-button w-full py-3 text-lg"
                  >
                    {isSubmitting ? "Submitting..." : "Let's talk about my project"}
                  </Button>

                  <p className="text-xs text-white/60 font-body text-center">
                    By submitting this form, you agree to receive marketing communications from Cromize. We respect your
                    privacy and will never share your information.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info & Social Proof */}
          <div className="space-y-6">
            <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-xl font-heading text-white">Get In Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-[#fcb218]" />
                  <div>
                    <p className="text-white font-body font-semibold">WhatsApp</p>
                    <a
                      href="https://wa.me/919718922022"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/70 hover:text-[#fcb218] transition-colors font-body"
                    >
                      +91 97189 22022
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#fcb218]" />
                  <div>
                    <p className="text-white font-body font-semibold">Email</p>
                    <a
                      href="mailto:sam@cromize.com"
                      className="text-white/70 hover:text-[#fcb218] transition-colors font-body"
                    >
                      sam@cromize.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#fcb218]" />
                  <div>
                    <p className="text-white font-body font-semibold">Response Time</p>
                    <p className="text-white/70 font-body">Within 24 hours</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-xl font-heading text-white">Why Choose Cromize?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#fcb218] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-body font-semibold">130+ Successful Projects</p>
                    <p className="text-white/70 text-sm font-body">Proven track record with ecommerce brands</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#fcb218] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-body font-semibold">47% Average Increase</p>
                    <p className="text-white/70 text-sm font-body">In conversion rates for our clients</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#fcb218] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-body font-semibold">Shopify Experts</p>
                    <p className="text-white/70 text-sm font-body">Specialized in ecommerce optimization</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#fcb218] text-[#fcb218]" />
                  ))}
                  <span className="text-white font-body font-semibold ml-2">4.9/5</span>
                </div>
                <blockquote className="text-white/90 font-body text-sm leading-relaxed mb-3">
                  "Cromize increased our conversion rate from 2.1% to 3.8% in just 6 weeks. The ROI was incredible - we
                  made back our investment in the first month."
                </blockquote>
                <div className="text-white/70 font-body text-xs">
                  <div className="font-semibold text-white">Sarah Chen</div>
                  <div>CMO, FitLife Supplements</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
