"use client"

import { Card } from "@/components/ui/card"
import { AnalyticsCharts } from "@/components/analytics-charts"

export default function RecruiterAnalyticsPage() {
  const trend = [
    { date: "W1", applications: 5 },
    { date: "W2", applications: 9 },
    { date: "W3", applications: 7 },
    { date: "W4", applications: 12 },
  ]
  const perJob = [
    { title: "Backend", count: 10 },
    { title: "QA Lead", count: 4 },
    { title: "PM", count: 3 },
  ]
  const sources = [
    { name: "Search", value: 9 },
    { name: "Company Page", value: 6 },
    { name: "Referral", value: 3 },
  ]

  return (
    <main className="bg-app min-h-[calc(100vh-64px)] p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid vignette" aria-hidden />
      <div className="relative space-y-8">
        <header>
          <h1 className="h-display text-3xl md:text-4xl">Recruiter Analytics</h1>
          <p className="opacity-80 mt-2">Track pipeline performance and posting impact.</p>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-4">
            <h3 className="h-display text-xl">Open Roles</h3>
            <p className="text-3xl mt-2">7</p>
          </Card>
          <Card className="p-4">
            <h3 className="h-display text-xl">Applicants</h3>
            <p className="text-3xl mt-2">143</p>
          </Card>
          <Card className="p-4">
            <h3 className="h-display text-xl">Interviews</h3>
            <p className="text-3xl mt-2">18</p>
          </Card>
        </div>

        <AnalyticsCharts trend={trend} perJob={perJob} sources={sources} />
      </div>
    </main>
  )
}
