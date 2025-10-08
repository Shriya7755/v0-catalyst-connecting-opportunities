"use client"

import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { getCurrentUser, listApplicationsForRecruiter, addMessageToApplication } from "@/lib/mock-db"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function RecruiterMessages() {
  const user = getCurrentUser()
  const apps = user ? listApplicationsForRecruiter(user.id) : []

  return (
    <>
      <Navbar />
      <RoleGuard role="recruiter" requireProfileComplete>
        <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
          <h1 className="text-2xl font-semibold text-balance">Applicants & Messages</h1>
          <ul className="grid gap-4">
            {apps.map((a) => (
              <li key={a.id} className="rounded-lg border p-4 bg-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{a.candidate.fullName}</p>
                    <p className="text-sm text-muted-foreground">
                      {a.job.title} • {a.job.location}
                    </p>
                  </div>
                  <p className="text-sm">
                    Status: <span className="font-medium">{a.status}</span>
                  </p>
                </div>
                <div className="mt-3 grid gap-2">
                  {a.messages?.length ? (
                    <p className="text-sm text-muted-foreground">Latest: {a.messages[a.messages.length - 1].text}</p>
                  ) : (
                    <p className="text-sm text-muted-foreground">No messages yet.</p>
                  )}
                  <ReplyBox applicationId={a.id} />
                </div>
              </li>
            ))}
            {!apps.length && <p className="text-muted-foreground">No applicants yet.</p>}
          </ul>
        </main>
      </RoleGuard>
    </>
  )
}

function ReplyBox({ applicationId }: { applicationId: string }) {
  const [msg, setMsg] = useState("")
  return (
    <form
      className="flex items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault()
        if (!msg.trim()) return
        addMessageToApplication(applicationId, { from: "recruiter", text: msg.trim() })
        setMsg("")
        alert("Message sent")
      }}
    >
      <input
        placeholder="Write a message…"
        className="h-9 flex-1 rounded-md border px-3 bg-background"
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
      />
      <Button type="submit" size="sm">
        Send
      </Button>
    </form>
  )
}
