"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { signup, setCurrentUserId } from "@/lib/mock-db"
import AuthShell from "@/components/auth/auth-shell"

export default function SignUpPage() {
  const router = useRouter()
  const [role, setRole] = useState<"job-seeker" | "recruiter">("job-seeker")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [show, setShow] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const rippleRef = useRef<HTMLSpanElement>(null)

  function doRipple(e: React.MouseEvent<HTMLButtonElement>) {
    const span = rippleRef.current
    if (!span) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    span.style.left = `${x}px`
    span.style.top = `${y}px`
    span.classList.remove("ripple--run")
    void span.offsetWidth
    span.classList.add("ripple--run")
  }

  const strength = useMemo(() => {
    let s = 0
    if (password.length >= 6) s++
    if (/[A-Z]/.test(password)) s++
    if (/\d/.test(password)) s++
    if (/[^A-Za-z0-9]/.test(password)) s++
    return s // 0..4
  }, [password])

  return (
    <AuthShell
      title="Create your Catalyst account"
      subtitle="Choose your role, then complete your profile to get personalized matches."
    >
      <form
        className="grid gap-5"
        onSubmit={(e) => {
          e.preventDefault()
          setError(null)
          const user = signup({ email, password, role })
          if (!user) {
            setError("Account already exists. Try logging in instead.")
            return
          }
          setCurrentUserId(user.id)
          router.push(role === "job-seeker" ? "/jobseeker/profile-setup" : "/recruiter/profile-setup")
        }}
      >
        {/* Role segmented control */}
        <fieldset className="grid gap-2">
          <legend className="text-sm text-[color:var(--text-muted)]">Select role</legend>
          <div className="relative grid grid-cols-2 rounded-lg border border-[color:var(--card-border)] bg-white p-1">
            <div
              className={`absolute inset-y-1 w-1/2 rounded-md bg-[color:var(--brand-blue)]/10 transition-transform duration-300 ${role === "recruiter" ? "translate-x-full" : "translate-x-0"}`}
              aria-hidden
            />
            <button
              type="button"
              className={`z-10 rounded-md py-2 text-sm transition ${role === "job-seeker" ? "text-[color:var(--brand-ink)]" : "text-[color:var(--text-muted)]"}`}
              onClick={() => setRole("job-seeker")}
            >
              Job Seeker
            </button>
            <button
              type="button"
              className={`z-10 rounded-md py-2 text-sm transition ${role === "recruiter" ? "text-[color:var(--brand-ink)]" : "text-[color:var(--text-muted)]"}`}
              onClick={() => setRole("recruiter")}
            >
              Recruiter
            </button>
          </div>
        </fieldset>

        <div className="grid gap-1.5">
          <label htmlFor="email" className="text-sm text-[color:var(--text-muted)]">
            Email
          </label>
          <input
            id="email"
            required
            type="email"
            placeholder="you@company.com"
            className="h-11 rounded-lg border border-[color:var(--input-border)] bg-white px-3 outline-none transition shadow-sm hover:shadow focus:border-[color:var(--brand-blue)] focus:ring-2 focus:ring-[color:var(--brand-blue)]/25"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="password" className="text-sm text-[color:var(--text-muted)]">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              required
              type={show ? "text" : "password"}
              placeholder="Min 6 characters"
              className="h-11 w-full rounded-lg border border-[color:var(--input-border)] bg-white px-3 pr-10 outline-none transition shadow-sm hover:shadow focus:border-[color:var(--brand-blue)] focus:ring-2 focus:ring-[color:var(--brand-blue)]/25"
              value={password}
              minLength={6}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              aria-label={show ? "Hide password" : "Show password"}
              onClick={() => setShow((s) => !s)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs px-2 py-1 rounded bg-[color:var(--brand-blue)]/10 text-[color:var(--brand-ink)] hover:bg-[color:var(--brand-blue)]/20 transition"
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>

          {/* Strength meter */}
          <div
            className="mt-1 grid grid-cols-4 gap-1"
            aria-label="Password strength"
            role="meter"
            aria-valuemin={0}
            aria-valuemax={4}
            aria-valuenow={strength}
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded ${i < strength ? "bg-[color:var(--brand-blue)]" : "bg-[color:var(--card-border)]"}`}
              />
            ))}
          </div>
          <p className="text-xs text-[color:var(--text-muted)]">
            {strength <= 1 ? "Weak" : strength === 2 ? "Okay" : strength === 3 ? "Good" : "Strong"} password
          </p>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <Button
          type="submit"
          className="relative overflow-hidden rounded-lg bg-[color:var(--brand-blue)] hover:bg-[color:var(--brand-blue)]/90 text-white h-11"
          onClick={doRipple}
        >
          Create account
          <span ref={rippleRef} className="ripple" />
        </Button>

        <p className="text-sm text-[color:var(--text-muted)]">
          Already have an account?{" "}
          <a href="/auth/login" className="underline">
            Log in
          </a>
        </p>
      </form>

      <style jsx>{`
        .ripple{
          position:absolute;
          transform: translate(-50%, -50%);
          width: 10px; height: 10px;
          border-radius: 999px;
          background: rgba(255,255,255,.6);
          pointer-events:none;
          opacity: 0;
        }
        .ripple--run{
          animation: ripple .6s ease-out;
        }
        @keyframes ripple{
          from{ opacity:.6; width:0; height:0 }
          to{ opacity:0; width:260px; height:260px }
        }
      `}</style>
    </AuthShell>
  )
}
