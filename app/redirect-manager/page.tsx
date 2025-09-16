import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"
import { RedirectManager } from "@/components/redirect-manager"

export const metadata: Metadata = {
  title: "Redirect Manager | Cromize - Manage 301 Redirects",
  description: "Manage 301 redirects for Cromize website. Add, edit, and monitor URL redirects for SEO optimization.",
  robots: "noindex, nofollow", // Don't index this admin page
}

export default function RedirectManagerPage() {
  return (
    <main className="min-h-[100dvh] text-white">
      <SiteHeader />
      <RedirectManager />
      <AppverseFooter />
    </main>
  )
}
