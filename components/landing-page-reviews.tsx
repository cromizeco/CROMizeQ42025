"use client"

import { Star } from "lucide-react"
import Image from "next/image"

interface Review {
  name: string
  role: string
  company: string
  content: string
  rating: number
  image: string
}

const landingPageReviews: Review[] = [
  {
    name: "Jessica Martinez",
    role: "Marketing Director",
    company: "BeautyBloom Co",
    content:
      "Cromize's landing page design increased our product launch conversions by 67%. The strategic approach to copywriting and layout made all the difference in our campaign performance.",
    rating: 5,
    image: "/professional-marketing-director-woman-landing-page.jpg",
  },
  {
    name: "Ryan Thompson",
    role: "E-commerce Manager",
    company: "FitGear Athletics",
    content:
      "The custom landing page they built for our new product line generated 3x more leads than our previous template-based pages. The mobile optimization was particularly impressive.",
    rating: 5,
    image: "/professional-ecommerce-manager-man-landing-page-op.jpg",
  },
  {
    name: "Amanda Chen",
    role: "Growth Lead",
    company: "TechStyle Apparel",
    content:
      "Working with Cromize on our landing page was seamless. They delivered a conversion-focused design in 6 days that immediately improved our ad-to-purchase rate by 45%.",
    rating: 5,
    image: "/professional-growth-lead-woman-landing-page-conver.jpg",
  },
  {
    name: "Carlos Rodriguez",
    role: "Founder",
    company: "GreenLife Supplements",
    content:
      "The psychology-driven approach to our landing page design resulted in a 58% increase in conversion rate. Every element was strategically placed to guide visitors toward purchase.",
    rating: 5,
    image: "/hispanic-male-founder-supplements-landing-page-psy.jpg",
  },
  {
    name: "Sophie Williams",
    role: "Digital Marketing Manager",
    company: "LuxHome Decor",
    content:
      "Cromize transformed our product launch strategy with a landing page that perfectly captured our brand while driving serious results. Our ROAS improved by 2.3x within the first month.",
    rating: 5,
    image: "/professional-digital-marketing-manager-woman-landi.jpg",
  },
  {
    name: "Michael Park",
    role: "CEO",
    company: "ActiveWear Pro",
    content:
      "The custom landing page design exceeded our expectations. The persuasive copywriting and conversion-optimized layout helped us achieve our highest-converting campaign to date.",
    rating: 5,
    image: "/asian-male-ceo-activewear-landing-page-conversion-.jpg",
  },
]

export function LandingPageReviews() {
  return (
    <section className="py-24 px-4" id="reviews">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            Landing Pages That Drive Real Results
          </h2>
          <p className="font-body text-xl text-white/70 max-w-2xl mx-auto leading-relaxed tracking-wide">
            See how custom landing page design transformed these businesses
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {landingPageReviews.map((review, index) => (
            <div
              key={index}
              className="glass-border rounded-lg p-8 hover:glass-border-enhanced transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < review.rating ? "fill-[#FCB218] text-[#FCB218]" : "text-white/20"}`}
                  />
                ))}
              </div>

              <blockquote className="font-body text-white/90 mb-6 leading-relaxed tracking-wide">
                "{review.content}"
              </blockquote>

              <div className="flex items-center gap-4">
                <Image
                  src={review.image || "/placeholder.svg"}
                  alt={`${review.name} - ${review.role} who achieved landing page conversion success with Cromize`}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <div className="font-heading font-semibold text-white tracking-wide">{review.name}</div>
                  <div className="font-body text-sm text-white/60 tracking-wide">
                    {review.role} at {review.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
