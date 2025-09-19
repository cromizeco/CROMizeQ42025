"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

interface CalendlyWidgetProps {
  url: string
  height?: number
}

export function CalendlyWidget({ url, height = 800 }: CalendlyWidgetProps) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load Calendly script
    const script = document.createElement("script")
    script.src = "https://assets.calendly.com/assets/external/widget.js"
    script.async = true

    script.onload = () => {
      // Give a small delay to ensure Calendly initializes
      setTimeout(() => {
        setIsLoading(false)
      }, 1500)
    }

    document.head.appendChild(script)

    return () => {
      // Cleanup script if component unmounts
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])

  return (
    <div className="relative">
      {/* Loading Animation */}
      {isLoading && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center bg-gray-50/5 backdrop-blur-sm rounded-lg"
          style={{ height: `${height}px` }}
        >
          <div className="text-center">
            {/* Cromize Logo with Pulse Animation */}
            <div className="mb-6 animate-pulse">
              <Image
                src="/cromize-logo.svg"
                alt="Cromize"
                width={120}
                height={24}
                className="h-6 w-auto mx-auto opacity-80"
              />
            </div>

            {/* Loading Spinner */}
            <div className="relative">
              <div className="w-8 h-8 border-2 border-gray-300/30 border-t-gray-200 rounded-full animate-spin mx-auto"></div>
            </div>

            {/* Loading Text */}
            <p className="text-gray-300 text-sm mt-4 font-medium">Loading calendar...</p>
          </div>
        </div>
      )}

      {/* Calendly Widget */}
      <div
        className={`calendly-inline-widget bg-transparent transition-opacity duration-500 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
        data-url={url}
        style={{
          minWidth: "320px",
          height: `${height}px`,
          border: "none",
          borderRadius: "8px",
          overflow: "hidden",
          background: "transparent",
        }}
      />
    </div>
  )
}
