"use client"

import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar } from "recharts"
import { Card } from "@/components/ui/card"

type Props = {
  trend?: Array<{ date: string; applications: number }>
  perJob?: Array<{ title: string; count: number }>
}

export function AnalyticsCharts({ trend = [], perJob = [] }: Props) {
  const trendData =
    trend.length > 0
      ? trend
      : [
          { date: "W1", applications: 3 },
          { date: "W2", applications: 4 },
          { date: "W3", applications: 5 },
          { date: "W4", applications: 6 },
        ]
  const perJobData = perJob.length > 0 ? perJob : [{ title: "Sample Role", count: 8 }]

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Card className="p-4 md:col-span-2">
        <h3 id="title-trend" className="h-display text-lg mb-3">
          Applications Over Time
        </h3>
        <figure aria-labelledby="title-trend" aria-describedby="desc-trend">
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <LineChart data={trendData}>
                <CartesianGrid stroke="rgba(0,0,0,0.06)" strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="currentColor" />
                <YAxis stroke="currentColor" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="applications"
                  stroke="hsl(var(--color-primary))"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p id="desc-trend" className="mt-3 text-xs text-muted-foreground">
            Weekly application activity for the last four weeks. This helps you see if engagement is rising or slowing.
            We show example data when you’re new.
          </p>
        </figure>
      </Card>

      <Card className="p-4">
        <h3 id="title-perjob" className="h-display text-lg mb-3">
          Applicants per Job
        </h3>
        <figure aria-labelledby="title-perjob" aria-describedby="desc-perjob">
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={perJobData}>
                <CartesianGrid stroke="rgba(0,0,0,0.06)" strokeDasharray="3 3" />
                <XAxis dataKey="title" stroke="currentColor" />
                <YAxis stroke="currentColor" />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--color-accent))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p id="desc-perjob" className="mt-3 text-xs text-muted-foreground">
            Compare interest across roles. Higher bars indicate roles attracting more applications so you can prioritize
            or refine requirements.
          </p>
        </figure>
      </Card>
    </div>
  )
}
