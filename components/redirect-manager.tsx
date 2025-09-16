"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Trash2, Plus, ExternalLink } from "lucide-react"

interface Redirect {
  id: string
  source: string
  destination: string
  permanent: boolean
  description?: string
}

const initialRedirects: Redirect[] = [
  {
    id: "1",
    source: "/pages/free-design",
    destination: "/",
    permanent: true,
    description: "Legacy free design page to homepage",
  },
  {
    id: "2",
    source: "/products/audit",
    destination: "/landing-page-design",
    permanent: true,
    description: "Legacy audit product to landing page design",
  },
  {
    id: "3",
    source: "/products/landing",
    destination: "/landing-page-design",
    permanent: true,
    description: "Legacy landing product to landing page design",
  },
  {
    id: "4",
    source: "/#faqs",
    destination: "/#faq",
    permanent: true,
    description: "FAQ section anchor redirect",
  },
  {
    id: "5",
    source: "/policies/refund-policy",
    destination: "/refund-policy",
    permanent: true,
    description: "Legacy refund policy URL",
  },
  {
    id: "6",
    source: "/policies/privacy-policy",
    destination: "/privacy-policy",
    permanent: true,
    description: "Legacy privacy policy URL",
  },
  {
    id: "7",
    source: "/policies/terms-of-service",
    destination: "/terms-of-service",
    permanent: true,
    description: "Legacy terms of service URL",
  },
  {
    id: "8",
    source: "/free-audit",
    destination: "/contact",
    permanent: true,
    description: "Free audit requests to contact page",
  },
]

export function RedirectManager() {
  const [redirects, setRedirects] = useState<Redirect[]>(initialRedirects)
  const [newRedirect, setNewRedirect] = useState({
    source: "",
    destination: "",
    permanent: true,
    description: "",
  })

  const addRedirect = () => {
    if (!newRedirect.source || !newRedirect.destination) return

    const redirect: Redirect = {
      id: Date.now().toString(),
      ...newRedirect,
    }

    setRedirects([...redirects, redirect])
    setNewRedirect({
      source: "",
      destination: "",
      permanent: true,
      description: "",
    })
  }

  const removeRedirect = (id: string) => {
    setRedirects(redirects.filter((r) => r.id !== id))
  }

  const generateNextConfigCode = () => {
    const redirectsCode = redirects
      .map(
        (r) => `      {
        source: '${r.source}',
        destination: '${r.destination}',
        permanent: ${r.permanent},
      },`,
      )
      .join("\n")

    return `// Add this to your next.config.mjs redirects() function:
async redirects() {
  return [
${redirectsCode}
  ]
}`
  }

  return (
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-heading font-bold text-white mb-4">301 Redirect Manager</h1>
          <p className="text-lg text-white/80 font-body max-w-2xl mx-auto leading-relaxed">
            Manage URL redirects for SEO optimization and legacy URL handling. Changes require deployment to take
            effect.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Add New Redirect */}
          <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-xl font-heading text-white flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add New Redirect
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="source" className="text-white font-body">
                  Source URL (from)
                </Label>
                <Input
                  id="source"
                  type="text"
                  value={newRedirect.source}
                  onChange={(e) => setNewRedirect({ ...newRedirect, source: e.target.value })}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  placeholder="/old-page"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="destination" className="text-white font-body">
                  Destination URL (to)
                </Label>
                <Input
                  id="destination"
                  type="text"
                  value={newRedirect.destination}
                  onChange={(e) => setNewRedirect({ ...newRedirect, destination: e.target.value })}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  placeholder="/new-page"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-white font-body">
                  Description (optional)
                </Label>
                <Input
                  id="description"
                  type="text"
                  value={newRedirect.description}
                  onChange={(e) => setNewRedirect({ ...newRedirect, description: e.target.value })}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  placeholder="Brief description of this redirect"
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="permanent"
                  checked={newRedirect.permanent}
                  onChange={(e) => setNewRedirect({ ...newRedirect, permanent: e.target.checked })}
                  className="rounded border-white/20"
                />
                <Label htmlFor="permanent" className="text-white font-body">
                  Permanent (301) - Recommended for SEO
                </Label>
              </div>

              <Button onClick={addRedirect} className="cromize-button font-button w-full py-3">
                Add Redirect
              </Button>
            </CardContent>
          </Card>

          {/* Current Redirects */}
          <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-xl font-heading text-white">Current Redirects</CardTitle>
              <p className="text-white/70 font-body text-sm">
                {redirects.length} redirect{redirects.length !== 1 ? "s" : ""} configured
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {redirects.map((redirect) => (
                  <div key={redirect.id} className="p-3 rounded-lg bg-white/5 border border-white/10">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <code className="text-xs bg-white/10 px-2 py-1 rounded text-white/90 font-mono">
                            {redirect.source}
                          </code>
                          <span className="text-white/60">→</span>
                          <code className="text-xs bg-white/10 px-2 py-1 rounded text-white/90 font-mono">
                            {redirect.destination}
                          </code>
                        </div>
                        {redirect.description && (
                          <p className="text-xs text-white/60 font-body">{redirect.description}</p>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={`text-xs px-2 py-0.5 rounded ${
                              redirect.permanent ? "bg-green-500/20 text-green-300" : "bg-yellow-500/20 text-yellow-300"
                            }`}
                          >
                            {redirect.permanent ? "301" : "302"}
                          </span>
                        </div>
                      </div>
                      <Button
                        onClick={() => removeRedirect(redirect.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Generated Code */}
        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl mt-8">
          <CardHeader>
            <CardTitle className="text-xl font-heading text-white flex items-center gap-2">
              <ExternalLink className="w-5 h-5" />
              Generated Next.js Config
            </CardTitle>
            <p className="text-white/70 font-body text-sm">
              Copy this code to your next.config.mjs file and redeploy to activate redirects.
            </p>
          </CardHeader>
          <CardContent>
            <pre className="bg-black/50 p-4 rounded-lg overflow-x-auto text-sm text-white/90 font-mono">
              <code>{generateNextConfigCode()}</code>
            </pre>
            <Button
              onClick={() => navigator.clipboard.writeText(generateNextConfigCode())}
              className="cromize-button font-button mt-4"
            >
              Copy to Clipboard
            </Button>
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card className="liquid-glass border border-white/10 bg-white/5 backdrop-blur-xl mt-8">
          <CardHeader>
            <CardTitle className="text-xl font-heading text-white">How to Apply Redirects</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal pl-6 space-y-2 text-white/80 font-body">
              <li>Copy the generated code above</li>
              <li>
                Open your <code className="bg-white/10 px-2 py-1 rounded">next.config.mjs</code> file
              </li>
              <li>Add or update the redirects() function with the generated code</li>
              <li>Commit and deploy your changes</li>
              <li>Test the redirects to ensure they work correctly</li>
            </ol>
            <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <p className="text-yellow-200 text-sm font-body">
                <strong>Note:</strong> Redirects only take effect after deployment. Test thoroughly before going live.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
