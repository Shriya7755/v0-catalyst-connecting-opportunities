"use client"

import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { getCurrentUser, listApplicationsForJobSeeker, listScheduledInterviewsForJobSeeker } from "@/lib/mock-db"
import { AnalyticsCharts } from "@/components/analytics-charts"

export default function JobSeekerDashboard() {
  const user = getCurrentUser()
  const apps = user ? listApplicationsForJobSeeker(user.id) : []
  const interviews = user ? listScheduledInterviewsForJobSeeker(user.id) : []

  return (
    <>
      <Navbar />
      <RoleGuard role="job-seeker" requireProfileComplete>
        <main className="mx-auto max-w-6xl px-4 py-8 grid gap-6">
          <h1 className="h-display text-2xl text-balance">Dashboard</h1>
          <section className="grid md:grid-cols-3 gap-4">
            <div className="rounded-lg border p-4 bg-card">
              <p className="text-sm text-muted-foreground">Applications</p>
              <p className="text-2xl font-semibold">{apps.length}</p>
            </div>
            <div className="rounded-lg border p-4 bg-card">
              <p className="text-sm text-muted-foreground">Interviews scheduled</p>
              <p className="text-2xl font-semibold">{interviews.length}</p>
            </div>
            <div className="rounded-lg border p-4 bg-card">
              <p className="text-sm text-muted-foreground">Welcome</p>
              <p className="text-2xl font-semibold">{user?.profile?.fullName || "Job Seeker"}</p>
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
            const t1 = Math.max(1, Math.ceil(total * 0.25))
            const t2 = Math.max(1, Math.ceil(total * 0.2))
            const t3 = Math.max(1, Math.ceil(total * 0.3))
            const trend = [
              { date: "W1", applications: t1 },
              { date: "W2", applications: t2 },
              { date: "W3", applications: t3 },
              { date: "W4", applications: Math.max(0, total - (t1 + t2 + t3)) },
            ]
            return (
              <section className="rounded-lg border p-4 bg-card grid gap-4">
                <div>
                  <h2 className="font-medium">Your activity at a glance</h2>
                  <p className="text-sm text-muted-foreground">
                    Trends and interest by role, based on your applications.
                  </p>
                </div>
                <AnalyticsCharts trend={trend} perJob={perJob} />
                <div className="text-xs text-muted-foreground">
                  Example: You applied to {total || 4} roles this month. Most applied role:{" "}
                  {perJob.sort((a, b) => b.count - a.count)[0]?.title || "Sample Role"}.
                </div>
              </section>
            )
          })()}
          <section className="rounded-lg border p-4 bg-card">
            <div className="flex items-center justify-between">
              <h2 className="font-medium">Quick actions</h2>
              <Link href="/jobseeker/search" className="text-sm underline">
                Search jobs
              </Link>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Find openings that match your profession and interests.
            </p>
          </section>
        </main>
      </RoleGuard>
    </>
  )
}
