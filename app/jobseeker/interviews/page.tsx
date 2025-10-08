"use client"

import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { getCurrentUser, listScheduledInterviewsForJobSeeker } from "@/lib/mock-db"

export default function JobSeekerInterviews() {
  const user = getCurrentUser()
  const interviews = user ? listScheduledInterviewsForJobSeeker(user.id) : []

  return (
    <>
      <Navbar />
      <RoleGuard role="job-seeker" requireProfileComplete>
        <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
          <h1 className="text-2xl font-semibold text-balance">Interviews</h1>
          <ul className="grid gap-4">
            {interviews.map((i) => (
              <li key={i.applicationId} className="rounded-lg border p-4 bg-card">
                <p className="font-medium">{i.job.title}</p>
                <p className="text-sm text-muted-foreground">{i.job.location}</p>
                <p className="text-sm mt-2">
                  When: {i.date} at {i.time}
                </p>
                {i.link && (
                  <a href={i.link} className="text-sm underline mt-1 inline-block" target="_blank" rel="noreferrer">
                    Join link
                  </a>
                )}
              </li>
            ))}
            {!interviews.length && <p className="text-muted-foreground">No interviews scheduled.</p>}
          </ul>
        </main>
      </RoleGuard>
    </>
  )
}
