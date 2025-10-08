"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/mock-db"

export function RoleGuard({
  children,
  role,
  requireProfileComplete = false,
}: {
  children: React.ReactNode
  role: "job-seeker" | "recruiter"
  requireProfileComplete?: boolean
}) {
  const router = useRouter()

  useEffect(() => {
    const user = getCurrentUser()
    if (!user) {
      router.replace("/auth/login")
      return
    }
    if (user.role !== role) {
      router.replace(user.role === "job-seeker" ? "/jobseeker/dashboard" : "/recruiter/dashboard")
      return
    }
    if (requireProfileComplete && !user.profileComplete) {
      router.replace(role === "job-seeker" ? "/jobseeker/profile-setup" : "/recruiter/profile-setup")
      return
    }
  }, [router, role, requireProfileComplete])

  return <>{children}</>
}
