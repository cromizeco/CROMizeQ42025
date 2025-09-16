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

interface ReviewsProps {
  reviews?: Review[]
  title?: string
  subtitle?: string
}

const defaultReviews: Review[] = [
  {
    name: "Sarah Chen",
    role: "Marketing Director",
    company: "EcoStyle Boutique",
    content:
      "Cromize increased our Shopify store conversions by 43% in just 6 weeks. Their A/B testing approach is methodical and the results speak for themselves.",
    rating: 5,
    image: "/professional-woman-marketing-director.jpg",
  },
  {
    name: "Marcus Rodriguez",
    role: "Founder",
    company: "TechGear Pro",
    content:
      "The landing page redesign from Cromize transformed our product launches. We're seeing 2x more sign-ups and much better engagement across all campaigns.",
    rating: 5,
    image: "/hispanic-male-founder-tech-entrepreneur.jpg",
  },
  {
    name: "Emily Watson",
    role: "E-commerce Manager",
    company: "FitLife Supplements",
    content:
      "Their ongoing CRO service is incredible. Monthly optimizations keep improving our metrics, and the detailed reporting helps us understand our customers better.",
    rating: 5,
    image: "/professional-woman-ecommerce-manager.jpg",
  },
  {
    name: "David Kim",
    role: "CEO",
    company: "Urban Threads",
    content:
      "Cromize's CRO audit revealed conversion killers we never noticed. Implementing their recommendations boosted our revenue by 38% in the first quarter.",
    rating: 5,
    image: "/asian-male-ceo-fashion-business.jpg",
  },
  {
    name: "Lisa Thompson",
    role: "Growth Lead",
    company: "HomeDecor Plus",
    content:
      "Working with Cromize feels like having an extension of our team. Their data-driven approach to optimization has consistently delivered measurable results.",
    rating: 5,
    image: "/professional-woman-growth-marketing-lead.jpg",
  },
  {
    name: "Michael Chen",
    role: "E-commerce Director",
    company: "SportsTech Gear",
    content:
      "The ROI from Cromize's CRO work has been exceptional. Our conversion rates improved by 52% and customer lifetime value increased significantly within 3 months.",
    rating: 5,
    image: "/professional-man-ecommerce-director.jpg",
  },
]

export function Reviews({
  reviews = defaultReviews,
  title = "What Our Clients Say",
  subtitle = "Real results from real ecommerce businesses",
}: ReviewsProps) {
  return (
    <section className="py-24 px-4" id="reviews">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            {title}
          </h2>
          <p className="font-body text-xl text-white/70 max-w-2xl mx-auto leading-relaxed tracking-wide">{subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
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
                  src={review.image || "/placeholder.svg?height=48&width=48&query=professional person"}
                  alt={review.name}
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
