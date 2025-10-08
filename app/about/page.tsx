"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { Metric } from "@/components/metrics"

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 space-y-12">
      <ScrollReveal>
        <h1 className="h-display text-3xl md:text-4xl text-balance">{"About Catalyst"}</h1>
      </ScrollReveal>

      <ScrollReveal className="grid gap-6 md:grid-cols-2 items-start">
        <div className="space-y-4">
          <p className="leading-relaxed text-muted-foreground">
            In today’s market, hiring and job‑seeking are often slow and fragmented. Catalyst connects potential to
            opportunity with a clear, role‑based experience for Job Seekers and Recruiters.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            We focus on three things: high‑signal profiles, transparent pipelines, and effortless scheduling. The
            result: less friction and better matches.
          </p>
        </div>
        <div className="rounded-lg border bg-card p-0 md:ml-10 overflow-hidden">
          <div className="bg-grid bg-grid-fade h-56 md:h-full" aria-hidden />
        </div>
      </ScrollReveal>

      <section className="grid gap-6 md:grid-cols-3">
        <Metric label="Profiles completed" value={1280} />
        <Metric label="Applications sent" value={5300} />
        <Metric label="Interviews scheduled" value={940} />
      </section>

      <section className="grid gap-8">
        <ScrollReveal>
          <h2 className="h-display text-2xl font-semibold">{"Our approach"}</h2>
        </ScrollReveal>
        <div className="grid gap-6 md:grid-cols-3">
          <ScrollReveal className="rounded-lg border bg-card p-5">
            <div className="font-medium">Clarity</div>
            <p className="text-sm text-muted-foreground mt-2">Profiles and postings highlight exactly what matters.</p>
          </ScrollReveal>
          <ScrollReveal className="rounded-lg border bg-card p-5" delay={100}>
            <div className="font-medium">Speed</div>
            <p className="text-sm text-muted-foreground mt-2">One‑click apply and streamlined messaging.</p>
          </ScrollReveal>
          <ScrollReveal className="rounded-lg border bg-card p-5" delay={200}>
            <div className="font-medium">Fairness</div>
            <p className="text-sm text-muted-foreground mt-2">Consistent, structured evaluation for every candidate.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="grid gap-6">
        <ScrollReveal>
          <h2 className="h-display text-2xl font-semibold">{"Milestones"}</h2>
        </ScrollReveal>
        <div className="relative pl-6">
          <div className="absolute left-2 top-0 bottom-0 w-px bg-border" aria-hidden />
          <ScrollReveal as="div" className="relative">
            <div className="absolute -left-1 top-2 size-2 rounded-full bg-primary" aria-hidden />
            <div className="rounded-md border bg-card p-4">
              <div className="text-sm text-muted-foreground">Phase 1</div>
              <div className="font-medium">Role‑based MVP</div>
            </div>
          </ScrollReveal>
          <ScrollReveal as="div" className="relative mt-4" delay={100}>
            <div className="absolute -left-1 top-2 size-2 rounded-full bg-accent" aria-hidden />
            <div className="rounded-md border bg-card p-4">
              <div className="text-sm text-muted-foreground">Phase 2</div>
              <div className="font-medium">Scheduling + Insights</div>
            </div>
          </ScrollReveal>
          <ScrollReveal as="div" className="relative mt-4" delay={200}>
            <div className="absolute -left-1 top-2 size-2 rounded-full bg-primary" aria-hidden />
            <div className="rounded-md border bg-card p-4">
              <div className="text-sm text-muted-foreground">Phase 3</div>
              <div className="font-medium">Smart matching</div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
