"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { completeRecruiterProfile, getCurrentUser } from "@/lib/mock-db"

export default function RecruiterProfileSetup() {
  const router = useRouter()
  const user = getCurrentUser()
  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    industry: "",
    companySize: "",
    website: "",
    location: "",
  })

  return (
    <>
      <Navbar />
      <RoleGuard role="recruiter">
        <main className="mx-auto max-w-3xl px-4 py-8">
          <h1 className="text-2xl font-semibold mb-6 text-balance">Set up company profile</h1>
          <form
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              if (!user) return
              completeRecruiterProfile(user.id, form)
              router.push("/recruiter/dashboard")
            }}
          >
            {[
              { label: "Your name", key: "fullName" },
              { label: "Company name", key: "companyName" },
              { label: "Industry", key: "industry" },
              { label: "Company size", key: "companySize" },
              { label: "Website", key: "website" },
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
            <Button type="submit">Save company profile</Button>
          </form>
        </main>
      </RoleGuard>
    </>
  )
}
