"use client"

import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { getCurrentUser, listScheduledInterviewsForRecruiter } from "@/lib/mock-db"

export default function RecruiterInterviews() {
  const user = getCurrentUser()
  const interviews = user ? listScheduledInterviewsForRecruiter(user.id) : []

  return (
    <>
      <Navbar />
      <RoleGuard role="recruiter" requireProfileComplete>
        <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
          <h1 className="text-2xl font-semibold text-balance">Interviews</h1>
          <ul className="grid gap-4">
            {interviews.map((i) => (
              <li key={i.applicationId} className="rounded-lg border p-4 bg-card">
                <p className="font-medium">{i.job.title}</p>
                <p className="text-sm text-muted-foreground">{i.candidate.fullName}</p>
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
