"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

export function LiveDemo() {
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<{rawTrends: string[], domainVariations: string[]} | null>(null)

  const runScout = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/trend-scout", {
        method: "POST",
        body: JSON.stringify({ query: "AI Agents 2026" })
      })
      const json = await res.json()
      if (json.success) setResults(json.data)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <Card className="bg-slate-900 text-white border-slate-800">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-sky-400">Trend Scout v1.0</CardTitle>
            <p className="text-slate-400 text-sm">Autonomous Domain Discovery Engine</p>
          </div>
          <Button 
            onClick={runScout} 
            disabled={loading}
            className="bg-sky-600 hover:bg-sky-500 text-white"
          >
            {loading ? "Scouting..." : "Manual Hunt"}
          </Button>
        </CardHeader>
        <CardContent>
          {results && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Top Trends Identified</h3>
                <div className="space-y-2">
                  {results.rawTrends.map((trend, i) => (
                    <div key={i} className="bg-slate-800 p-3 rounded-lg text-sm border border-slate-700">
                      {trend}
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Domain Leads (Top 20)</h3>
                <ScrollArea className="h-64 border border-slate-700 rounded-lg p-2 bg-slate-950">
                  <div className="flex flex-wrap gap-2">
                    {results.domainVariations.map((dom, i) => (
                      <Badge key={i} variant="secondary" className="bg-sky-900/30 text-sky-300 hover:bg-sky-900/50 cursor-pointer">
                        {dom}.ai
                      </Badge>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </div>
          )}
          {!results && !loading && (
            <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-xl text-slate-600">
              Agent idle. Press "Manual Hunt" to trigger a keyword crawl.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
