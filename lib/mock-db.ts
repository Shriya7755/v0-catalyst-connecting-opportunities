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

export type Post = {
  id: string
  userId: string
  userName: string
  userRole: Role
  content: string
  likes: number
  comments: number
  shares: number
  createdAt: number
}

export type Achievement = {
  id: string
  userId: string
  title: string
  category: "certification" | "skill" | "milestone" | "endorsement"
  description: string
  icon: string
  earnedAt: number
}

export type Certificate = {
  id: string
  userId: string
  title: string
  issuer: string
  credentialUrl?: string
  uploadedAt: number
}

export type Skill = {
  id: string
  userId: string
  name: string
  endorsements: number
  addedAt: number
}

const k = {
  users: "catalyst_users",
  currentUserId: "catalyst_current_user_id",
  jobs: "catalyst_job_postings",
  applications: "catalyst_applications",
  posts: "catalyst_posts",
  achievements: "catalyst_achievements",
  certificates: "catalyst_certificates",
  skills: "catalyst_skills",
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

// Posts

export function createPost({
  userId,
  userName,
  userRole,
  content,
}: {
  userId: string
  userName: string
  userRole: Role
  content: string
}): Post {
  const posts = read<Post[]>(k.posts, [])
  const post: Post = {
    id: uid(),
    userId,
    userName,
    userRole,
    content,
    likes: 0,
    comments: 0,
    shares: 0,
    createdAt: Date.now(),
  }
  write(k.posts, [post, ...posts])
  return post
}

export function listPosts(): Post[] {
  return read<Post[]>(k.posts, [])
}

export function likePost(postId: string) {
  const posts = read<Post[]>(k.posts, [])
  const idx = posts.findIndex((p) => p.id === postId)
  if (idx !== -1) {
    posts[idx].likes += 1
    write(k.posts, posts)
  }
}

// Achievements

export function addAchievement({
  userId,
  title,
  category,
  description,
  icon,
}: {
  userId: string
  title: string
  category: "certification" | "skill" | "milestone" | "endorsement"
  description: string
  icon: string
}): Achievement {
  const achievements = read<Achievement[]>(k.achievements, [])
  const achievement: Achievement = {
    id: uid(),
    userId,
    title,
    category,
    description,
    icon,
    earnedAt: Date.now(),
  }
  write(k.achievements, [achievement, ...achievements])
  return achievement
}

export function listAchievements(): Achievement[] {
  return read<Achievement[]>(k.achievements, [])
}

export function listAchievementsByUser(userId: string): Achievement[] {
  return listAchievements().filter((a) => a.userId === userId)
}

// Certificates

export function addCertificate({
  userId,
  title,
  issuer,
  credentialUrl,
}: {
  userId: string
  title: string
  issuer: string
  credentialUrl?: string
}): Certificate {
  const certs = read<Certificate[]>(k.certificates, [])
  const certificate: Certificate = {
    id: uid(),
    userId,
    title,
    issuer,
    credentialUrl,
    uploadedAt: Date.now(),
  }
  write(k.certificates, [certificate, ...certs])
  return certificate
}

export function listCertificatesByUser(userId: string): Certificate[] {
  return read<Certificate[]>(k.certificates, []).filter((c) => c.userId === userId)
}

export function deleteCertificate(certId: string) {
  const certs = read<Certificate[]>(k.certificates, [])
  write(k.certificates, certs.filter((c) => c.id !== certId))
}

// Skills

export function addSkill({ userId, name }: { userId: string; name: string }): Skill {
  const skills = read<Skill[]>(k.skills, [])
  const existing = skills.find((s) => s.userId === userId && s.name.toLowerCase() === name.toLowerCase())
  if (existing) return existing
  const skill: Skill = {
    id: uid(),
    userId,
    name,
    endorsements: 0,
    addedAt: Date.now(),
  }
  write(k.skills, [skill, ...skills])
  return skill
}

export function listSkillsByUser(userId: string): Skill[] {
  return read<Skill[]>(k.skills, []).filter((s) => s.userId === userId)
}

export function deleteSkill(skillId: string) {
  const skills = read<Skill[]>(k.skills, [])
  write(k.skills, skills.filter((s) => s.id !== skillId))
}

export function endorseSkill(skillId: string) {
  const skills = read<Skill[]>(k.skills, [])
  const idx = skills.findIndex((s) => s.id === skillId)
  if (idx !== -1) {
    skills[idx].endorsements += 1
    write(k.skills, skills)
  }
}

// Update profile with certificates and skills

export function updateJobSeekerProfile(
  userId: string,
  profile: {
    fullName?: string
    education?: string
    profession?: string
    interests?: string
    location?: string
  },
) {
  const users = read<User[]>(k.users, [])
  const idx = users.findIndex((u) => u.id === userId)
  if (idx === -1) return
  const existing = users[idx].profile || {}
  users[idx] = { ...users[idx], profile: { ...existing, ...profile } }
  write(k.users, users)
}

// Seed data
function ensureSeedData() {
  if (typeof window === "undefined") return
  try {
    if (localStorage.getItem("catalyst_seed_v1")) return
    const jobs = read<JobPosting[]>(k.jobs, [])
    const posts = read<Post[]>(k.posts, [])
    const achievements = read<Achievement[]>(k.achievements, [])
    const now = Date.now()

    if (jobs.length === 0) {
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

    if (posts.length === 0) {
      const samplePosts: Post[] = [
        {
          id: uid(),
          userId: "seed-user-1",
          userName: "Sarah Ahmed",
          userRole: "job-seeker",
          content: "Excited to share that I just completed my AWS Solutions Architect certification! 🎉 Looking forward to applying these skills in my next role.",
          likes: 24,
          comments: 5,
          shares: 3,
          createdAt: now - 1000 * 60 * 60 * 24 * 2,
        },
        {
          id: uid(),
          userId: "seed-user-2",
          userName: "Priya Sharma",
          userRole: "job-seeker",
          content: "Just launched my new project: A real-time collaboration tool built with React and Node.js. Open to feedback and collaboration opportunities!",
          likes: 48,
          comments: 12,
          shares: 8,
          createdAt: now - 1000 * 60 * 60 * 24 * 1,
        },
        {
          id: uid(),
          userId: "seed-rec-1",
          userName: "Catalyst Labs",
          userRole: "recruiter",
          content: "We're hiring! Check out our open positions for Product Managers, Engineers, and Designers. Join our team and make an impact. 🚀",
          likes: 156,
          comments: 34,
          shares: 89,
          createdAt: now - 1000 * 60 * 60,
        },
      ]
      write(k.posts, samplePosts)
    }

    if (achievements.length === 0) {
      const sampleAchievements: Achievement[] = [
        {
          id: uid(),
          userId: "seed-user-1",
          title: "AWS Solutions Architect",
          category: "certification",
          description: "Professional-level certification in AWS cloud architecture",
          icon: "🏆",
          earnedAt: now - 1000 * 60 * 60 * 24 * 30,
        },
        {
          id: uid(),
          userId: "seed-user-1",
          title: "JavaScript Expert",
          category: "skill",
          description: "Mastered advanced JavaScript patterns and best practices",
          icon: "⭐",
          earnedAt: now - 1000 * 60 * 60 * 24 * 60,
        },
        {
          id: uid(),
          userId: "seed-user-2",
          title: "First 100 Connections",
          category: "milestone",
          description: "Reached 100 connections on Catalyst",
          icon: "🌟",
          earnedAt: now - 1000 * 60 * 60 * 24 * 15,
        },
        {
          id: uid(),
          userId: "seed-user-2",
          title: "React Specialist",
          category: "skill",
          description: "Endorsed by 5+ professionals for React expertise",
          icon: "💪",
          earnedAt: now - 1000 * 60 * 60 * 24 * 45,
        },
      ]
      write(k.achievements, sampleAchievements)
    }

    localStorage.setItem("catalyst_seed_v1", "1")
  } catch {}
}
ensureSeedData()
