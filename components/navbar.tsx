"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getCurrentUser, logout } from "@/lib/mock-db"

export function Navbar() {
  const user = getCurrentUser()
  const pathname = usePathname()
  const router = useRouter()

  const active = (href: string) =>
    pathname?.startsWith(href) ? "font-medium underline underline-offset-4" : "text-foreground/80"

  return (
    <header className="sticky top-0 z-40 border-b bg-card/80 supports-[backdrop-filter]:bg-card/60 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link
          href="/"
          className="h-display text-4xl md:text-6xl text-primary tracking-tight"
          aria-label="Catalyst Home"
        >
          Catalyst<span className="text-accent">.</span>
        </Link>
        <nav className="flex items-center gap-4">
          {!user && (
            <>
              <Link href="/about" className="text-sm hover:underline">
                About
              </Link>
              <Link href="/contact" className="text-sm hover:underline">
                Contact
              </Link>
              <Link href="/auth/login">
                <Button variant="ghost" size="sm">
                  Log in
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button size="sm">Sign up</Button>
              </Link>
            </>
          )}
          {user?.role === "job-seeker" && (
            <>
              <Link href="/jobseeker/dashboard" className={`text-sm ${active("/jobseeker/dashboard")}`}>
                Dashboard
              </Link>
              <Link href="/jobseeker/profile" className={`text-sm ${active("/jobseeker/profile")}`}>
                Profile
              </Link>
              <Link href="/jobseeker/search" className={`text-sm ${active("/jobseeker/search")}`}>
                Search Jobs
              </Link>
              <Link href="/jobseeker/skills-feed" className={`text-sm ${active("/jobseeker/skills-feed")}`}>
                Skills
              </Link>
              <Link href="/jobseeker/posts" className={`text-sm ${active("/jobseeker/posts")}`}>
                Posts
              </Link>
              <Link href="/jobseeker/achievements" className={`text-sm ${active("/jobseeker/achievements")}`}>
                Achievements
              </Link>
              <Link href="/jobseeker/messages" className={`text-sm ${active("/jobseeker/messages")}`}>
                Messages
              </Link>
              <Link href="/jobseeker/interviews" className={`text-sm ${active("/jobseeker/interviews")}`}>
                Interviews
              </Link>
              <Link href="/about" className="text-sm">
                About
              </Link>
              <Link href="/contact" className="text-sm">
                Contact
              </Link>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  logout()
                  router.push("/")
                }}
              >
                Logout
              </Button>
            </>
          )}
          {user?.role === "recruiter" && (
            <>
              <Link href="/recruiter/dashboard" className={`text-sm ${active("/recruiter/dashboard")}`}>
                Dashboard
              </Link>
              <Link href="/recruiter/messages" className={`text-sm ${active("/recruiter/messages")}`}>
                Applicants
              </Link>
              <Link href="/recruiter/interviews" className={`text-sm ${active("/recruiter/interviews")}`}>
                Interviews
              </Link>
              <Link href="/recruiter/job-postings" className={`text-sm ${active("/recruiter/job-postings")}`}>
                Job Postings
              </Link>
              <Link href="/about" className="text-sm">
                About
              </Link>
              <Link href="/contact" className="text-sm">
                Contact
              </Link>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  logout()
                  router.push("/")
                }}
              >
                Logout
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
