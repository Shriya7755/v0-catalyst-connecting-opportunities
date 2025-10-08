"use client"

import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { AnalyticsCharts } from "@/components/analytics-charts"
import Link from "next/link"
import {
  getCurrentUser,
  listApplicationsForRecruiter,
  listJobPostingsByRecruiter,
  listScheduledInterviewsForRecruiter,
} from "@/lib/mock-db"

export default function RecruiterDashboard() {
  const user = getCurrentUser()
  const postings = user ? listJobPostingsByRecruiter(user.id) : []
  const apps = user ? listApplicationsForRecruiter(user.id) : []
  const interviews = user ? listScheduledInterviewsForRecruiter(user.id) : []

  return (
    <>
      <Navbar />
      <RoleGuard role="recruiter" requireProfileComplete>
        <main className="mx-auto max-w-6xl px-4 py-8 grid gap-6">
          <h1 className="h-display text-2xl text-balance">{"Recruiter Dashboard"}</h1>
          <section className="grid md:grid-cols-3 gap-4">
            <div className="rounded-lg border p-4 bg-card">
              <p className="text-sm text-muted-foreground">Active postings</p>
              <p className="text-2xl font-semibold">{postings.length}</p>
            </div>
            <div className="rounded-lg border p-4 bg-card">
              <p className="text-sm text-muted-foreground">Total applicants</p>
              <p className="text-2xl font-semibold">{apps.length}</p>
            </div>
            <div className="rounded-lg border p-4 bg-card">
              <p className="text-sm text-muted-foreground">Interviews scheduled</p>
              <p className="text-2xl font-semibold">{interviews.length}</p>
            </div>
          </section>
          {(() => {
            const perJobMap: Record<string, number> = {}
            apps.forEach((a: any) => {
              const title = a.job?.title ?? "Role"
              perJobMap[title] = (perJobMap[title] || 0) + 1
            })
            const perJob = Object.entries(perJobMap).map(([title, count]) => ({ title, count }))
            const total = apps.length
            const t1 = Math.max(1, Math.ceil(total * 0.3))
            const t2 = Math.max(1, Math.ceil(total * 0.2))
            const trend = [
              { date: "W1", applications: t1 },
              { date: "W2", applications: t2 },
              { date: "W3", applications: Math.max(1, Math.ceil(total * 0.25)) },
              { date: "W4", applications: Math.max(0, total - (t1 + t2 + Math.ceil(total * 0.25))) },
            ]
            return (
              <section className="rounded-lg border p-4 bg-card grid gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-medium">Pipeline insights</h2>
                    <p className="text-sm text-muted-foreground">Weekly applicants and interest by posting.</p>
                  </div>
                  <Link href="/recruiter/analytics" className="text-sm underline">
                    Open full analytics
                  </Link>
                </div>
                <AnalyticsCharts trend={trend} perJob={perJob} />
                <div className="text-xs text-muted-foreground">
                  Example: Total applicants this month {total || 12}. Top role:{" "}
                  {perJob.sort((a, b) => b.count - a.count)[0]?.title || "Sample Role"}.
                </div>
              </section>
            )
          })()}
          <section className="rounded-lg border p-4 bg-card">
            <h2 className="font-medium">{"Company"}</h2>
            <p className="text-sm text-muted-foreground mt-2">
              {user?.profile?.companyName} • {user?.profile?.industry} • {user?.profile?.location}
            </p>
          </section>
        </main>
      </RoleGuard>
    </>
  )
}
