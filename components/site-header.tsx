"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { Menu, Palette, TrendingUp, FileText, Star, HelpCircle, X } from "lucide-react"
import Image from "next/image"
import { usePathname } from "next/navigation"

export function SiteHeader() {
  const pathname = usePathname()

  const links = [
    { href: "/landing-page-design", label: "Landing Page", icon: Palette },
    { href: "/ongoing-cro", label: "Ongoing CRO", icon: TrendingUp },
    {
      href: pathname === "/landing-page-design" ? "#case-studies" : "/#features",
      label: "Case Studies",
      icon: FileText,
    },
    {
      href: pathname === "/landing-page-design" ? "#reviews" : "/#reviews",
      label: "Reviews",
      icon: Star,
    },
    {
      href: pathname === "/landing-page-design" ? "#faq" : "/#faq",
      label: "FAQ",
      icon: HelpCircle,
    },
  ]

  return (
    <header className="sticky top-0 z-50 p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex h-16 items-center justify-between px-8 liquid-glass-header rounded-lg">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-6 h-6 flex items-center justify-center">
              <Image
                src="/cromize-logo-white.svg"
                alt="Cromize CRO Agency logo - conversion rate optimization for Shopify stores"
                width={24}
                height={24}
                className="w-full h-full"
              />
            </div>
            <span className="text-xl font-heading text-white tracking-wider">
              <span className="font-bold text-white">CRO</span>
              <span className="font-normal">MIZE</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-white/90 md:flex font-body">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="hover:text-[#FCB218] transition-colors font-normal whitespace-nowrap tracking-wide"
                style={{ letterSpacing: "0.025em" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex">
            <Button
              asChild
              className="cromize-button font-button rounded-lg
                         hover:shadow-lg hover:scale-[1.02]
                         transition-all duration-200"
            >
              <a href="/call">Book a Call</a>
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-white/20 bg-black/60 text-white hover:bg-black/80 rounded-lg"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-black/95 backdrop-blur-xl border-white/20 p-0 w-64 flex flex-col rounded-l-lg"
              >
                <div className="flex items-center justify-between px-4 py-4 border-b border-white/20">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <Image
                        src="/cromize-logo-white.svg"
                        alt="Cromize CRO Agency logo"
                        width={24}
                        height={24}
                        className="w-full h-full"
                      />
                    </div>
                    <span className="text-lg font-heading text-white tracking-wider">
                      <span className="font-bold text-white">CRO</span>
                      <span className="font-normal">MIZE</span>
                    </span>
                  </div>
                  <SheetClose asChild>
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-white/20 bg-black/60 text-white hover:bg-black/80 rounded-lg"
                    >
                      <X className="h-5 w-5" />
                      <span className="sr-only">Close menu</span>
                    </Button>
                  </SheetClose>
                </div>

                <nav className="flex flex-col gap-1 mt-2 text-white/90 font-body">
                  {links.map((l) => (
                    <SheetClose asChild key={l.href}>
                      <Link
                        href={l.href}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-white/10 hover:text-[#FCB218] transition-colors"
                        style={{ letterSpacing: "0.02em" }}
                      >
                        <span className="inline-flex items-center justify-center w-5 h-5 text-white/70">
                          <l.icon className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-normal">{l.label}</span>
                      </Link>
                    </SheetClose>
                  ))}
                </nav>

                <div className="mt-auto border-t border-white/20 p-4 space-y-4">
                  <Button
                    asChild
                    className="w-full cromize-button font-button rounded-lg
                               hover:shadow-lg hover:scale-[1.02]
                               transition-all duration-200"
                  >
                    <a href="/call">Book a Call</a>
                  </Button>

                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-[#FCB218] text-[#FCB218]" />
                        ))}
                      </div>
                      <span className="text-xs text-white/80 font-body">4.9/5</span>
                    </div>
                    <p className="text-xs text-white/70 font-body leading-relaxed">
                      "Cromize increased our conversion rate by 47% in just 3 months. Incredible results!"
                    </p>
                    <p className="text-xs text-[#FCB218] mt-1 font-body">— Sarah K., Shopify Store Owner</p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
