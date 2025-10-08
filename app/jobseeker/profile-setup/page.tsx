"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { completeJobSeekerProfile, getCurrentUser } from "@/lib/mock-db"

export default function JobSeekerProfileSetup() {
  const router = useRouter()
  const user = getCurrentUser()
  const [form, setForm] = useState({
    fullName: "",
    education: "",
    profession: "",
    interests: "",
    skills: "",
    location: "",
  })

  return (
    <>
      <Navbar />
      <RoleGuard role="job-seeker">
        <main className="mx-auto max-w-3xl px-4 py-8">
          <h1 className="text-2xl font-semibold mb-6 text-balance">Complete your profile</h1>
          <form
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              if (!user) return
              completeJobSeekerProfile(user.id, form)
              router.push("/jobseeker/dashboard")
            }}
          >
            {[
              { label: "Full name", key: "fullName" },
              { label: "Education", key: "education" },
              { label: "Profession", key: "profession" },
              { label: "Interests", key: "interests" },
              { label: "Skills", key: "skills" },
              { label: "Location", key: "location" },
            ].map((f) => (
              <label key={f.key} className="grid gap-1">
                <span className="text-sm">{f.label}</span>
                <input
                  required
                  className="h-9 rounded-md border px-3 bg-background"
                  value={(form as any)[f.key]}
                  onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                />
              </label>
            ))}
            <Button type="submit">Save profile</Button>
          </form>
        </main>
      </RoleGuard>
    </>
  )
}
