"use client"
import Link from "next/link"
import ScrollReveal from "@/components/scroll-reveal"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { getCurrentUser } from "@/lib/mock-db"

export default function HomePage() {
  const [rolePath, setRolePath] = useState<string | null>(null)

  useEffect(() => {
    const user = getCurrentUser()
    if (user?.role === "job-seeker") setRolePath("/jobseeker/dashboard")
    else if (user?.role === "recruiter") setRolePath("/recruiter/dashboard")
    else setRolePath(null)
  }, [])

  return (
    <main className="min-h-dvh">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden border-b bg-transparent">
        <div className="absolute inset-0 bg-grid bg-grid-fade pointer-events-none" aria-hidden />
        <div className="mx-auto max-w-6xl px-4 py-16 grid gap-10 md:grid-cols-2 items-center">
          <ScrollReveal className="space-y-6">
            <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
              Catalyst — Connecting potential to opportunities
            </span>
            <h1 className="h-display text-5xl md:text-7xl text-primary">Catalyst</h1>
            <p className="text-muted-foreground leading-relaxed">
              Hire smarter. Apply faster. A two-sided platform for Job Seekers and Recruiters. Build standout profiles,
              post compelling roles, match with precision, and coordinate interviews — all in one place.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={rolePath ?? "/auth/signup"}>
                <Button className="bg-primary text-primary-foreground hover:opacity-90">
                  {rolePath ? "Go to dashboard" : "Get started"}
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline">Learn more</Button>
              </Link>
            </div>
          </ScrollReveal>

          <div className="relative">
            <ScrollReveal delay={150}>
              <div className="grid gap-4">
                <div className="rounded-lg border bg-card p-5 shadow-sm animate-float-y">
                  <div className="h-display text-xl">Live activity</div>
                  <p className="text-sm text-muted-foreground mt-1">Profiles, applications and interviews</p>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                    <div>
                      <div className="text-2xl font-semibold">1.2k</div>
                      <div className="text-xs opacity-70">Profiles</div>
                    </div>
                    <div>
                      <div className="text-2xl font-semibold">5.3k</div>
                      <div className="text-xs opacity-70">Applications</div>
                    </div>
                    <div>
                      <div className="text-2xl font-semibold">940</div>
                      <div className="text-xs opacity-70">Interviews</div>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div
                    className="rounded-lg border p-4 shadow-sm"
                    style={{ background: "color-mix(in oklch, var(--color-primary) 10%, var(--color-card))" }}
                  >
                    <div className="text-sm">Match score</div>
                    <div className="mt-2 h-2 rounded-full bg-background">
                      <div
                        className="h-2 rounded-full"
                        style={{ width: "72%", background: "hsl(var(--color-primary))" }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">Example score based on profile vs. role</p>
                  </div>
                  <div
                    className="rounded-lg border p-4 shadow-sm"
                    style={{ background: "color-mix(in oklch, var(--color-accent) 10%, var(--color-card))" }}
                  >
                    <div className="text-sm">Response rate</div>
                    <div className="mt-2 h-2 rounded-full bg-background">
                      <div
                        className="h-2 rounded-full"
                        style={{ width: "58%", background: "hsl(var(--color-accent))" }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">Illustrative to show platform activity</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* TRUST MARQUEE */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="text-center text-sm text-muted-foreground mb-4">Trusted-style experience</div>
          <div className="overflow-hidden">
            <div className="marquee">
              <span className="opacity-70">Match Score</span>
              <span className="opacity-70">One-click Apply</span>
              <span className="opacity-70">Saved Searches</span>
              <span className="opacity-70">Company Pages</span>
              <span className="opacity-70">Recruiter Insights</span>
              <span className="opacity-70">Interview Scheduler</span>
              <span className="opacity-70">Role-based Dashboards</span>
              <span className="opacity-70">Smart Messaging</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-6xl px-4 py-14 grid gap-10">
        <ScrollReveal>
          <h2 className="text-2xl md:text-3xl font-semibold text-balance">Features that stand out</h2>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          <ScrollReveal className="rounded-lg border bg-card p-5">
            <div className="size-6 rounded-full bg-primary/15" aria-hidden />
            <h3 className="mt-3 font-medium">Smart Match Score</h3>
            <p className="text-sm text-muted-foreground">
              See how closely a candidate aligns with a job posting or a job aligns with your profile.
            </p>
          </ScrollReveal>
          <ScrollReveal className="rounded-lg border bg-card p-5" delay={100}>
            <div className="size-6 rounded-full bg-accent/30" aria-hidden />
            <h3 className="mt-3 font-medium">One‑click Apply</h3>
            <p className="text-sm text-muted-foreground">
              Apply instantly using your profile and resume. Track statuses and responses in Messages.
            </p>
          </ScrollReveal>
          <ScrollReveal className="rounded-lg border bg-card p-5" delay={200}>
            <div className="size-6 rounded-full bg-primary/15" aria-hidden />
            <h3 className="mt-3 font-medium">Saved Searches & Alerts</h3>
            <p className="text-sm text-muted-foreground">
              Save frequent searches and get notified when matching roles are posted.
            </p>
          </ScrollReveal>
          <ScrollReveal className="rounded-lg border bg-card p-5" delay={300}>
            <div className="size-6 rounded-full bg-accent/30" aria-hidden />
            <h3 className="mt-3 font-medium">Company Pages</h3>
            <p className="text-sm text-muted-foreground">
              Rich employer profiles with roles, culture, and benefits — helpful for job seekers to evaluate fit.
            </p>
          </ScrollReveal>
          <ScrollReveal className="rounded-lg border bg-card p-5" delay={400}>
            <div className="size-6 rounded-full bg-primary/15" aria-hidden />
            <h3 className="mt-3 font-medium">Recruiter Insights</h3>
            <p className="text-sm text-muted-foreground">
              See pipeline health, applicant sources, and interview funnel at a glance in your dashboard.
            </p>
          </ScrollReveal>
          <ScrollReveal className="rounded-lg border bg-card p-5" delay={500}>
            <div className="size-6 rounded-full bg-accent/30" aria-hidden />
            <h3 className="mt-3 font-medium">Scheduling & Messaging</h3>
            <p className="text-sm text-muted-foreground">
              Coordinate interviews and communicate context without leaving the app.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <ScrollReveal>
          <h2 className="text-2xl md:text-3xl font-semibold">How it works</h2>
        </ScrollReveal>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <ScrollReveal className="rounded-lg border bg-card p-5">
            <div className="text-sm text-muted-foreground">Step 1</div>
            <div className="font-medium mt-1">Choose your role</div>
            <p className="text-sm text-muted-foreground mt-2">
              Sign up as Job Seeker or Recruiter. We tailor your tools accordingly.
            </p>
          </ScrollReveal>
          <ScrollReveal className="rounded-lg border bg-card p-5" delay={100}>
            <div className="text-sm text-muted-foreground">Step 2</div>
            <div className="font-medium mt-1">Complete profile</div>
            <p className="text-sm text-muted-foreground mt-2">
              Provide the crucial details companies need — or define your company and open roles.
            </p>
          </ScrollReveal>
          <ScrollReveal className="rounded-lg border bg-card p-5" delay={200}>
            <div className="text-sm text-muted-foreground">Step 3</div>
            <div className="font-medium mt-1">Match, message, schedule</div>
            <p className="text-sm text-muted-foreground mt-2">
              Search and apply, or evaluate applicants — then coordinate interviews seamlessly.
            </p>
          </ScrollReveal>
        </div>
        <div className="mt-8">
          <Link href="/auth/signup">
            <Button>Start now</Button>
          </Link>
        </div>
      </section>

      {/* TRENDING ROLES */}
      <section className="mx-auto max-w-6xl px-4 pb-10">
        <ScrollReveal>
          <h2 className="h-display text-2xl md:text-3xl">Trending roles</h2>
        </ScrollReveal>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { title: "Backend Engineer", company: "Nova Systems", location: "Remote", tags: ["Node.js", "PostgreSQL"] },
            { title: "Product Manager", company: "Catalyst Labs", location: "Bengaluru", tags: ["Agile", "Roadmaps"] },
            { title: "QA Lead", company: "BlueRiver", location: "Hyderabad", tags: ["Cypress", "Automation"] },
          ].map((j, i) => (
            <ScrollReveal key={i} delay={i * 70} className="rounded-lg border bg-card p-5">
              <div className="flex items-center justify-between">
                <div className="font-medium">{j.title}</div>
                <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs">Hot</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">{`${j.company} • ${j.location}`}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {j.tags.map((t) => (
                  <span key={t} className="text-xs rounded-full bg-secondary px-2 py-0.5">
                    {t}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  )
}
