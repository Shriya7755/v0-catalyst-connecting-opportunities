"use client"

import { useState } from "react"
import ScrollReveal from "@/components/scroll-reveal"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 grid gap-10">
      <ScrollReveal>
        <h1 className="h-display text-3xl md:text-4xl text-balance">{"Contact Us"}</h1>
      </ScrollReveal>

      <div className="grid gap-8 md:grid-cols-5">
        <ScrollReveal className="md:col-span-3 rounded-lg border bg-card p-6">
          {!sent ? (
            <form
              className="grid gap-4"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <label className="grid gap-1">
                <span className="text-sm">Your name</span>
                <input required className="h-10 rounded-md border px-3 bg-background" />
              </label>
              <label className="grid gap-1">
                <span className="text-sm">Email</span>
                <input required type="email" className="h-10 rounded-md border px-3 bg-background" />
              </label>
              <label className="grid gap-1">
                <span className="text-sm">Topic</span>
                <select className="h-10 rounded-md border px-3 bg-background">
                  <option>General</option>
                  <option>Support</option>
                  <option>Hiring</option>
                  <option>Feedback</option>
                </select>
              </label>
              <label className="grid gap-1">
                <span className="text-sm">Message</span>
                <textarea required className="min-h-32 rounded-md border p-3 bg-background" />
              </label>
              <Button type="submit">Send message</Button>
            </form>
          ) : (
            <div className="rounded-md border p-4 bg-card">
              <p>Thanks! We&apos;ll be in touch shortly.</p>
            </div>
          )}
        </ScrollReveal>

        <div className="md:col-span-2 grid gap-4">
          <ScrollReveal className="rounded-lg border bg-card p-5">
            <div className="font-medium">Support</div>
            <p className="text-sm text-muted-foreground">support@catalyst.example</p>
          </ScrollReveal>
          <ScrollReveal className="rounded-lg border bg-card p-5" delay={100}>
            <div className="font-medium">Address</div>
            <p className="text-sm text-muted-foreground">123 Opportunity Ave, Suite 100</p>
          </ScrollReveal>
          <ScrollReveal className="rounded-lg border bg-card p-0 overflow-hidden" delay={200}>
            {/* map placeholder */}
            <img src="/map-placeholder.png" alt="Map placeholder" className="w-full h-auto" />
          </ScrollReveal>
        </div>
      </div>

      <section className="grid gap-4">
        <ScrollReveal>
          <h2 className="text-2xl font-semibold">FAQ</h2>
        </ScrollReveal>
        <div className="grid gap-3">
          <ScrollReveal className="rounded-md border bg-card p-4">
            <div className="font-medium">How fast can we get started?</div>
            <p className="text-sm text-muted-foreground mt-1">
              Sign up, choose your role, and complete your profile — you can be productive in minutes.
            </p>
          </ScrollReveal>
          <ScrollReveal className="rounded-md border bg-card p-4" delay={100}>
            <div className="font-medium">Is there a cost?</div>
            <p className="text-sm text-muted-foreground mt-1">
              You can explore the prototype freely. Pricing tiers can be added later.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
