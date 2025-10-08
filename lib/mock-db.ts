type Role = "job-seeker" | "recruiter"

export type User = {
  id: string
  email: string
  password: string
  role: Role
  profileComplete: boolean
  profile?: any
}

export type JobPosting = {
  id: string
  recruiterUserId: string
  companyName: string
  title: string
  location: string
  description: string
  requirements: string[]
  createdAt: number
}

export type Application = {
  id: string
  jobId: string
  jobSeekerUserId: string
  status: "applied" | "replied" | "interview_scheduled" | "rejected"
  messages: { from: "recruiter" | "candidate"; text: string; at: number }[]
  interview?: { date: string; time: string; link?: string }
  createdAt: number
}

const k = {
  users: "catalyst_users",
  currentUserId: "catalyst_current_user_id",
  jobs: "catalyst_job_postings",
  applications: "catalyst_applications",
}

function uid() {
  return Math.random().toString(36).slice(2, 10)
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return
  localStorage.setItem(key, JSON.stringify(value))
}

// Auth

export function signup({ email, password, role }: { email: string; password: string; role: Role }): User | null {
  const users = read<User[]>(k.users, [])
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) return null
  const user: User = { id: uid(), email, password, role, profileComplete: false }
  write(k.users, [...users, user])
  return user
}

export function login({ email, password }: { email: string; password: string }): User | null {
  const users = read<User[]>(k.users, [])
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
  return user || null
}

export function setCurrentUserId(id: string) {
  write(k.currentUserId, id)
}

export function getCurrentUser(): (User & { profile?: any }) | null {
  const id = read<string | null>(k.currentUserId, null)
  if (!id) return null
  const users = read<User[]>(k.users, [])
  return users.find((u) => u.id === id) || null
}

export function logout() {
  write(k.currentUserId, "")
}

// Profiles

export function completeJobSeekerProfile(
  userId: string,
  profile: {
    fullName: string
    education: string
    profession: string
    interests: string
    skills: string
    location: string
  },
) {
  const users = read<User[]>(k.users, [])
  const idx = users.findIndex((u) => u.id === userId)
  if (idx === -1) return
  users[idx] = { ...users[idx], profile, profileComplete: true }
  write(k.users, users)
}

export function completeRecruiterProfile(
  userId: string,
  profile: {
    fullName: string
    companyName: string
    industry: string
    companySize: string
    website: string
    location: string
  },
) {
  const users = read<User[]>(k.users, [])
  const idx = users.findIndex((u) => u.id === userId)
  if (idx === -1) return
  users[idx] = { ...users[idx], profile, profileComplete: true }
  write(k.users, users)
}

// Jobs

export function createJobPosting(input: {
  recruiterUserId: string
  companyName: string
  title: string
  location: string
  description: string
  requirements: string[]
}) {
  const jobs = read<JobPosting[]>(k.jobs, [])
  const job: JobPosting = {
    id: uid(),
    recruiterUserId: input.recruiterUserId,
    companyName: input.companyName,
    title: input.title,
    location: input.location,
    description: input.description,
    requirements: input.requirements,
    createdAt: Date.now(),
  }
  write(k.jobs, [job, ...jobs])
  return job
}

export function listJobPostings(): JobPosting[] {
  return read<JobPosting[]>(k.jobs, [])
}

export function listJobPostingsByRecruiter(recruiterUserId: string): JobPosting[] {
  return listJobPostings().filter((j) => j.recruiterUserId === recruiterUserId)
}

// Applications

export function applyToJob({ jobId, jobSeekerUserId }: { jobId: string; jobSeekerUserId: string }) {
  const apps = read<Application[]>(k.applications, [])
  const exists = apps.find((a) => a.jobId === jobId && a.jobSeekerUserId === jobSeekerUserId)
  if (exists) return exists
  const application: Application = {
    id: uid(),
    jobId,
    jobSeekerUserId,
    status: "applied",
    messages: [],
    createdAt: Date.now(),
  }
  write(k.applications, [application, ...apps])
  return application
}

export function addMessageToApplication(applicationId: string, msg: { from: "recruiter" | "candidate"; text: string }) {
  const apps = read<Application[]>(k.applications, [])
  const idx = apps.findIndex((a) => a.id === applicationId)
  if (idx === -1) return
  apps[idx].messages.push({ ...msg, at: Date.now() })
  write(k.applications, apps)
}

export function updateApplicationStatus(applicationId: string, status: Application["status"]) {
  const apps = read<Application[]>(k.applications, [])
  const idx = apps.findIndex((a) => a.id === applicationId)
  if (idx === -1) return
  apps[idx].status = status
  write(k.applications, apps)
}

export function scheduleInterview(applicationId: string, d: { date: string; time: string; link?: string }) {
  const apps = read<Application[]>(k.applications, [])
  const idx = apps.findIndex((a) => a.id === applicationId)
  if (idx === -1) return
  apps[idx].interview = { date: d.date, time: d.time, link: d.link }
  apps[idx].status = "interview_scheduled"
  write(k.applications, apps)
}

// Projections (view models)

export function listApplicationsForJobSeeker(jobSeekerUserId: string) {
  const apps = read<Application[]>(k.applications, [])
  const jobs = listJobPostings()
  return apps
    .filter((a) => a.jobSeekerUserId === jobSeekerUserId)
    .map((a) => ({
      ...a,
      job: jobs.find((j) => j.id === a.jobId)!,
    }))
}

export function listApplicationsForRecruiter(recruiterUserId: string) {
  const apps = read<Application[]>(k.applications, [])
  const jobs = listJobPostingsByRecruiter(recruiterUserId)
  const users = read<User[]>(k.users, [])
  return apps
    .filter((a) => jobs.some((j) => j.id === a.jobId))
    .map((a) => {
      const job = jobs.find((j) => j.id === a.jobId)!
      const candidate = users.find((u) => u.id === a.jobSeekerUserId)?.profile || { fullName: "Candidate" }
      return { ...a, job, candidate }
    })
}

export function listScheduledInterviewsForJobSeeker(jobSeekerUserId: string) {
  return listApplicationsForJobSeeker(jobSeekerUserId)
    .filter((a) => a.interview)
    .map((a) => ({ applicationId: a.id, job: a.job, ...a.interview! }))
}

export function listScheduledInterviewsForRecruiter(recruiterUserId: string) {
  return listApplicationsForRecruiter(recruiterUserId)
    .filter((a) => a.interview)
    .map((a) => ({ applicationId: a.id, job: a.job, candidate: a.candidate, ...a.interview! }))
}

// Seed data
function ensureSeedData() {
  if (typeof window === "undefined") return
  try {
    if (localStorage.getItem("catalyst_seed_v1")) return
    const jobs = read<JobPosting[]>(k.jobs, [])
    if (jobs.length === 0) {
      const now = Date.now()
      const sample: JobPosting[] = [
        {
          id: uid(),
          recruiterUserId: "seed-rec-1",
          companyName: "Catalyst Labs",
          title: "Product Manager",
          location: "Bengaluru",
          description: "Own roadmap and delivery across cross‑functional squads.",
          requirements: ["Backlog", "Stakeholder mgmt", "Data"],
          createdAt: now - 1000 * 60 * 60 * 24 * 6,
        },
        {
          id: uid(),
          recruiterUserId: "seed-rec-2",
          companyName: "Nova Systems",
          title: "Backend Engineer",
          location: "Remote",
          description: "APIs at scale with Node.js and PostgreSQL.",
          requirements: ["Node.js", "SQL", "Testing"],
          createdAt: now - 1000 * 60 * 60 * 24 * 10,
        },
        {
          id: uid(),
          recruiterUserId: "seed-rec-3",
          companyName: "BlueRiver",
          title: "QA Lead",
          location: "Hyderabad",
          description: "Lead automation strategy and reliability culture.",
          requirements: ["Cypress", "CI/CD", "Leadership"],
          createdAt: now - 1000 * 60 * 60 * 24 * 14,
        },
      ]
      write(k.jobs, sample)
    }
    localStorage.setItem("catalyst_seed_v1", "1")
  } catch {}
}
ensureSeedData()
