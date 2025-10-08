"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { login, setCurrentUserId } from "@/lib/mock-db"
import AuthShell from "@/components/auth/auth-shell"

export default function LoginPage() {
  const router = useRouter()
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
    // force reflow
    void span.offsetWidth
    span.classList.add("ripple--run")
  }

  return (
    <AuthShell title="Log in to Catalyst" subtitle="Welcome back! Access your dashboard, messages, and interviews.">
      <form
        className="grid gap-5"
        onSubmit={(e) => {
          e.preventDefault()
          setError(null)
          const user = login({ email, password })
          if (!user) {
            setError("Invalid credentials. Try demo chips below or sign up.")
            return
          }
          setCurrentUserId(user.id)
          const path = !user.profileComplete
            ? user.role === "job-seeker"
              ? "/jobseeker/profile-setup"
              : "/recruiter/profile-setup"
            : user.role === "job-seeker"
              ? "/jobseeker/dashboard"
              : "/recruiter/dashboard"
          router.push(path)
        }}
      >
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
              placeholder="••••••••"
              className="h-11 w-full rounded-lg border border-[color:var(--input-border)] bg-white px-3 pr-10 outline-none transition shadow-sm hover:shadow focus:border-[color:var(--brand-blue)] focus:ring-2 focus:ring-[color:var(--brand-blue)]/25"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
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
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        {/* Demo chips */}
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-[color:var(--text-muted)]">Try:</span>
          <button
            type="button"
            className="chip"
            onClick={() => {
              setEmail("seeker@catalyst.dev")
              setPassword("password")
            }}
          >
            Job Seeker demo
          </button>
          <button
            type="button"
            className="chip"
            onClick={() => {
              setEmail("recruiter@catalyst.dev")
              setPassword("password")
            }}
          >
            Recruiter demo
          </button>
          <a href="/auth/signup" className="ml-auto underline">
            Create account
          </a>
        </div>

        <Button
          type="submit"
          className="relative overflow-hidden rounded-lg bg-[color:var(--brand-blue)] hover:bg-[color:var(--brand-blue)]/90 text-white h-11"
          onClick={doRipple}
        >
          Log in
          <span ref={rippleRef} className="ripple" />
        </Button>
      </form>

      <style jsx>{`
        .chip{
          border:1px solid var(--card-border);
          background: white;
          padding: 6px 10px;
          border-radius: 999px;
          transition: transform .15s ease, background .2s ease;
        }
        .chip:hover{ transform: translateY(-1px); background: color-mix(in oklch, white, var(--brand-blue) 5%) }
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
