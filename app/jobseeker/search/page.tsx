"use client"

import { useMemo, useState } from "react"
import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { Button } from "@/components/ui/button"
import { applyToJob, getCurrentUser, listJobPostings } from "@/lib/mock-db"

export default function JobSearchPage() {
  const [q, setQ] = useState("")
  const [loc, setLoc] = useState("")
  const jobs = listJobPostings()
  const user = getCurrentUser()

  const filtered = useMemo(() => {
    return jobs.filter(
      (j) => j.title.toLowerCase().includes(q.toLowerCase()) && j.location.toLowerCase().includes(loc.toLowerCase()),
    )
  }, [jobs, q, loc])

  return (
    <>
      <Navbar />
      <RoleGuard role="job-seeker" requireProfileComplete>
        <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
          <h1 className="text-2xl font-semibold text-balance">Search Jobs</h1>
          <div className="grid md:grid-cols-3 gap-3">
            <input
              placeholder="Search by title"
              className="h-9 rounded-md border px-3 bg-background"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <input
              placeholder="Location"
              className="h-9 rounded-md border px-3 bg-background"
              value={loc}
              onChange={(e) => setLoc(e.target.value)}
            />
          </div>
          <ul className="grid gap-4">
            {filtered.map((j) => (
              <li key={j.id} className="rounded-lg border p-4 bg-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{j.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {j.location} • {j.companyName}
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      if (!user) return
                      applyToJob({ jobId: j.id, jobSeekerUserId: user.id })
                      alert("Applied!")
                    }}
                  >
                    Apply
                  </Button>
                </div>
                <p className="text-sm mt-3">{j.description}</p>
                {j.requirements?.length ? (
                  <p className="text-sm text-muted-foreground mt-2">Requirements: {j.requirements.join(", ")}</p>
                ) : null}
              </li>
            ))}
            {!filtered.length && <p className="text-muted-foreground">No results. Try adjusting your search.</p>}
          </ul>
        </main>
      </RoleGuard>
    </>
  )
}
