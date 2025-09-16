import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const redirectMap: Record<string, string> = {
  // Blog redirects
  "/blog": "/",
  "/blogs/news": "/",
  "/blog/conversion-rate-optimization-cro-hack-for-ecommerce-brand": "/",
  "/blog/mastering-ecommerce-cro-tips-and-tricks-ecommerce": "/",
  "/blogs/news/conversion-rate-optimization-cro-hack-for-ecommerce-brand": "/",

  // Product/Service redirects
  "/products/audit": "/landing-page-design",
  "/products/landing": "/landing-page-design",
  "/collections/all/products/audit": "/landing-page-design",
  "/collections/all/products/landing": "/landing-page-design",
  "/collections/vendors/products/audit": "/landing-page-design",
  "/pages/free-design": "/landing-page-design",
  "/pages/try-free-audit": "/landing-page-design",

  // Page redirects
  "/pages/about-us": "/About",
  "/pages/contact-us": "/contact",
  "/pages/book-a-call": "/contact",
  "/pages/refund-policy": "/refund-policy",
  "/pages/terms-of-service": "/terms-of-service",
  "/pages/thank-you": "/contact",

  // Collection and archive redirects
  "/collections": "/",
  "/collections/all": "/",
  "/collections/vendors": "/",
  "/archive": "/",

  // Tag and category redirects
  "/blog/tag/conversion-rate-optimization": "/",
  "/blog/tag/cro": "/",
  "/blog/tag/cro-agency": "/",
  "/blogs/news/tagged/conversion-rate-optimization": "/",
  "/blogs/news/tagged/conversion-rate-optimization-for-ecommerce": "/",
  "/tag/conversion-rate-optimization": "/",

  // Feed and newsletter redirects
  "/feed.xml": "/sitemap.xml",
  "/newsletter": "/contact",

  // Misc redirects
  "/badges": "/",
  "/b": "/",
  "/cdn": "/",
  "/wpm": "/",
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (redirectMap[pathname]) {
    const redirectUrl = new URL(redirectMap[pathname], request.url)
    return NextResponse.redirect(redirectUrl, 301)
  }

  // Handle dynamic slug redirects
  if (pathname.startsWith("/tag/") && pathname !== "/tag/conversion-rate-optimization") {
    return NextResponse.redirect(new URL("/", request.url), 301)
  }

  // Handle atom feeds
  if (pathname.endsWith(".atom")) {
    return NextResponse.redirect(new URL("/sitemap.xml", request.url), 301)
  }

  // Only check admin routes, not the login page
  if (
    request.nextUrl.pathname === "/admin" ||
    (request.nextUrl.pathname.startsWith("/admin/") && !request.nextUrl.pathname.startsWith("/admin/login"))
  ) {
    // Check for admin session cookie
    const adminSession = request.cookies.get("admin-session")

    if (!adminSession || adminSession.value !== "authenticated") {
      // Redirect to login if not authenticated
      return NextResponse.redirect(new URL("/admin/login", request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
