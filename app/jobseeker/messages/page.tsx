"use client"

import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { getCurrentUser, listApplicationsForJobSeeker } from "@/lib/mock-db"

export default function JobSeekerMessages() {
  const user = getCurrentUser()
  const apps = user ? listApplicationsForJobSeeker(user.id) : []

  return (
    <>
      <Navbar />
      <RoleGuard role="job-seeker" requireProfileComplete>
        <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
          <h1 className="text-2xl font-semibold text-balance">Messages & Applications</h1>
          <ul className="grid gap-4">
            {apps.map((a) => (
              <li key={a.id} className="rounded-lg border p-4 bg-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{a.job.title}</p>
                    <p className="text-sm text-muted-foreground">{a.job.location}</p>
                  </div>
                  <p className="text-sm">
                    Status: <span className="font-medium">{a.status}</span>
                  </p>
                </div>
                {a.messages?.length ? (
                  <div className="mt-3">
                    <p className="text-sm font-medium mb-1">Latest message</p>
                    <p className="text-sm text-muted-foreground">{a.messages[a.messages.length - 1].text}</p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground mt-3">No messages yet.</p>
                )}
              </li>
            ))}
            {!apps.length && <p className="text-muted-foreground">No applications yet.</p>}
          </ul>
        </main>
      </RoleGuard>
    </>
  )
}
