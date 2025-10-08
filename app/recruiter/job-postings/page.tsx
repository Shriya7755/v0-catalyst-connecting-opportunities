"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { Button } from "@/components/ui/button"
import {
  createJobPosting,
  getCurrentUser,
  listApplicationsForRecruiter,
  listJobPostingsByRecruiter,
  updateApplicationStatus,
} from "@/lib/mock-db"

export default function RecruiterJobPostings() {
  const user = getCurrentUser()
  const postings = user ? listJobPostingsByRecruiter(user.id) : []
  const apps = user ? listApplicationsForRecruiter(user.id) : []

  const [form, setForm] = useState({
    title: "",
    location: "",
    description: "",
    requirements: "",
  })

  return (
    <>
      <Navbar />
      <RoleGuard role="recruiter" requireProfileComplete>
        <main className="mx-auto max-w-6xl px-4 py-8 grid gap-8">
          <section className="grid gap-4">
            <h1 className="text-2xl font-semibold text-balance">Job Postings</h1>
            <form
              className="grid md:grid-cols-2 gap-3"
              onSubmit={(e) => {
                e.preventDefault()
                if (!user) return
                createJobPosting({
                  recruiterUserId: user.id,
                  companyName: user.profile?.companyName || "Company",
                  title: form.title,
                  location: form.location,
                  description: form.description,
                  requirements: form.requirements
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
                setForm({ title: "", location: "", description: "", requirements: "" })
                alert("Job posted!")
              }}
            >
              <input
                required
                placeholder="Job title"
                className="h-9 rounded-md border px-3 bg-background"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              />
              <input
                required
                placeholder="Location"
                className="h-9 rounded-md border px-3 bg-background"
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
              />
              <textarea
                required
                placeholder="Description"
                className="min-h-24 rounded-md border p-3 bg-background md:col-span-2"
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              />
              <input
                placeholder="Requirements (comma separated)"
                className="h-9 rounded-md border px-3 bg-background md:col-span-2"
                value={form.requirements}
                onChange={(e) => setForm((p) => ({ ...p, requirements: e.target.value }))}
              />
              <div className="md:col-span-2">
                <Button type="submit">Add job</Button>
              </div>
            </form>
          </section>

          <section className="grid gap-4">
            <h2 className="text-xl font-medium">Your postings</h2>
            <ul className="grid gap-3">
              {postings.map((j) => (
                <li key={j.id} className="rounded-lg border p-4 bg-card">
                  <p className="font-medium">{j.title}</p>
                  <p className="text-sm text-muted-foreground">{j.location}</p>
                  <p className="text-sm mt-2">{j.description}</p>
                  <p className="text-sm text-muted-foreground mt-2">Applicants:</p>
                  <ul className="mt-2 grid gap-2">
                    {apps
                      .filter((a) => a.job.id === j.id)
                      .map((a) => (
                        <li key={a.id} className="rounded-md border p-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">{a.candidate.fullName}</p>
                              <p className="text-xs text-muted-foreground">
                                {a.candidate.profession} • {a.candidate.education}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <select
                                className="h-9 rounded-md border px-2 bg-background text-sm"
                                value={a.status}
                                onChange={(e) => updateApplicationStatus(a.id, e.target.value as any)}
                              >
                                <option value="applied">Applied</option>
                                <option value="replied">Replied</option>
                                <option value="interview_scheduled">Interview scheduled</option>
                                <option value="rejected">Rejected</option>
                              </select>
                              <ScheduleButton applicationId={a.id} />
                            </div>
                          </div>
                        </li>
                      ))}
                    {!apps.filter((a) => a.job.id === j.id).length && (
                      <p className="text-sm text-muted-foreground">No applicants yet.</p>
                    )}
                  </ul>
                </li>
              ))}
              {!postings.length && <p className="text-muted-foreground">No postings yet.</p>}
            </ul>
          </section>
        </main>
      </RoleGuard>
    </>
  )
}

function ScheduleButton({ applicationId }: { applicationId: string }) {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [link, setLink] = useState("")

  return (
    <div className="relative">
      {!open ? (
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          Schedule
        </Button>
      ) : (
        <div className="absolute right-0 z-10 mt-2 w-72 rounded-lg border bg-card p-3 shadow">
          <div className="grid gap-2">
            <input
              placeholder="YYYY-MM-DD"
              className="h-9 rounded-md border px-3 bg-background"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <input
              placeholder="HH:MM"
              className="h-9 rounded-md border px-3 bg-background"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
            <input
              placeholder="Meeting link (optional)"
              className="h-9 rounded-md border px-3 bg-background"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  // Schedule via mock DB
                  import("@/lib/mock-db").then((mod) => {
                    mod.scheduleInterview(applicationId, { date, time, link })
                  })
                  setOpen(false)
                  alert("Interview scheduled")
                }}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
