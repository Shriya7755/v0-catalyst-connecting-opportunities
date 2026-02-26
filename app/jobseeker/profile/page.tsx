"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import {
  getCurrentUser,
  updateJobSeekerProfile,
  listCertificatesByUser,
  listSkillsByUser,
  addCertificate,
  addSkill,
  deleteCertificate,
  deleteSkill,
  endorseSkill,
} from "@/lib/mock-db"
import { Trash2, Plus, Award, Briefcase, MapPin, Zap, ThumbsUp, BookOpen } from "lucide-react"

export default function JobSeekerProfilePage() {
  const user = getCurrentUser()
  const [profileForm, setProfileForm] = useState({
    fullName: user?.profile?.fullName || "",
    education: user?.profile?.education || "",
    profession: user?.profile?.profession || "",
    interests: user?.profile?.interests || "",
    location: user?.profile?.location || "",
  })

  const [certForm, setCertForm] = useState({ title: "", issuer: "", credentialUrl: "" })
  const [skillForm, setSkillForm] = useState({ name: "" })
  const [certificates, setCertificates] = useState(user ? listCertificatesByUser(user.id) : [])
  const [skills, setSkills] = useState(user ? listSkillsByUser(user.id) : [])
  const [showCertForm, setShowCertForm] = useState(false)
  const [showSkillForm, setShowSkillForm] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const handleProfileSave = () => {
    if (!user) return
    updateJobSeekerProfile(user.id, profileForm)
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const handleAddCertificate = () => {
    if (!user || !certForm.title || !certForm.issuer) return
    addCertificate({
      userId: user.id,
      title: certForm.title,
      issuer: certForm.issuer,
      credentialUrl: certForm.credentialUrl || undefined,
    })
    setCertificates(user ? listCertificatesByUser(user.id) : [])
    setCertForm({ title: "", issuer: "", credentialUrl: "" })
    setShowCertForm(false)
  }

  const handleAddSkill = () => {
    if (!user || !skillForm.name) return
    addSkill({ userId: user.id, name: skillForm.name })
    setSkills(user ? listSkillsByUser(user.id) : [])
    setSkillForm({ name: "" })
    setShowSkillForm(false)
  }

  const handleRemoveCertificate = (certId: string) => {
    deleteCertificate(certId)
    setCertificates(certificates.filter((c) => c.id !== certId))
  }

  const handleRemoveSkill = (skillId: string) => {
    deleteSkill(skillId)
    setSkills(skills.filter((s) => s.id !== skillId))
  }

  const handleEndorseSkill = (skillId: string) => {
    endorseSkill(skillId)
    setSkills(user ? listSkillsByUser(user.id) : [])
  }

  const totalEndorsements = skills.reduce((sum, s) => sum + s.endorsements, 0)

  return (
    <>
      <Navbar />
      <RoleGuard role="job-seeker" requireProfileComplete={false}>
        <main className="mx-auto max-w-5xl px-4 py-8 space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="h-display text-4xl font-bold text-balance">Your Profile</h1>
            <p className="text-muted-foreground">Build your professional identity and showcase your expertise</p>
          </div>

          {/* Success notification */}
          {saveSuccess && (
            <div className="animate-in fade-in slide-in-from-top-2 p-4 rounded-lg bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
              Profile updated successfully!
            </div>
          )}

          {/* Basic Information Card */}
          <section className="rounded-xl border p-8 bg-card space-y-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold">Professional Information</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { label: "Full Name", key: "fullName", icon: null },
                { label: "Current Profession", key: "profession", icon: Briefcase },
                { label: "Education", key: "education", icon: BookOpen },
                { label: "Location", key: "location", icon: MapPin },
                { label: "Career Interests", key: "interests", icon: Zap, span: true },
              ].map((f) => (
                <label key={f.key} className={`grid gap-2 ${f.span ? "md:col-span-2" : ""}`}>
                  <span className="text-sm font-semibold flex items-center gap-2">
                    {f.icon && <f.icon className="w-4 h-4 text-primary" />}
                    {f.label}
                  </span>
                  <input
                    placeholder={`Enter your ${f.label.toLowerCase()}`}
                    className="h-11 rounded-lg border px-4 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                    value={(profileForm as any)[f.key]}
                    onChange={(e) => setProfileForm((p) => ({ ...p, [f.key]: e.target.value }))}
                  />
                </label>
              ))}
            </div>

            <Button onClick={handleProfileSave} className="w-full h-11 text-base font-semibold">
              Save Profile
            </Button>
          </section>

          {/* Skills Section */}
          <section className="rounded-xl border p-8 bg-card space-y-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Zap className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold">Skills & Expertise</h2>
                  <p className="text-sm text-muted-foreground">
                    {skills.length} skills · {totalEndorsements} endorsements
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                onClick={() => setShowSkillForm(!showSkillForm)}
                className="gap-2 h-10"
              >
                <Plus className="w-4 h-4" />
                Add Skill
              </Button>
            </div>

            {showSkillForm && (
              <div className="p-4 rounded-lg bg-accent/5 border border-accent/30 space-y-3 animate-in fade-in slide-in-from-top-1">
                <input
                  placeholder="e.g., React, Python, Product Management, Leadership"
                  className="w-full h-10 rounded-lg border px-3 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                  value={skillForm.name}
                  onChange={(e) => setSkillForm((p) => ({ ...p, name: e.target.value }))}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") handleAddSkill()
                  }}
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleAddSkill} className="flex-1">
                    Add Skill
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setShowSkillForm(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {skills.length === 0 ? (
                <div className="p-8 rounded-lg bg-muted/30 border border-dashed border-muted-foreground/30 text-center">
                  <p className="text-muted-foreground">No skills added yet. Start building your expertise!</p>
                </div>
              ) : (
                <div className="grid gap-3">
                  {skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 hover:border-primary/40 transition group"
                    >
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{skill.name}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                          <ThumbsUp className="w-3 h-3" />
                          {skill.endorsements} endorsement{skill.endorsements !== 1 ? "s" : ""}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEndorseSkill(skill.id)}
                          className="gap-1"
                        >
                          <ThumbsUp className="w-3 h-3" />
                          Endorse
                        </Button>
                        <button
                          onClick={() => handleRemoveSkill(skill.id)}
                          className="p-2 hover:bg-destructive/10 rounded-lg transition opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Certificates Section */}
          <section className="rounded-xl border p-8 bg-card space-y-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold">Certificates & Credentials</h2>
                  <p className="text-sm text-muted-foreground">{certificates.length} certificate{certificates.length !== 1 ? "s" : ""}</p>
                </div>
              </div>
              <Button
                size="sm"
                onClick={() => setShowCertForm(!showCertForm)}
                className="gap-2 h-10"
              >
                <Plus className="w-4 h-4" />
                Add Certificate
              </Button>
            </div>

            {showCertForm && (
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/30 space-y-3 animate-in fade-in slide-in-from-top-1">
                <input
                  placeholder="Certificate title (e.g., AWS Solutions Architect)"
                  className="w-full h-10 rounded-lg border px-3 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={certForm.title}
                  onChange={(e) => setCertForm((p) => ({ ...p, title: e.target.value }))}
                />
                <input
                  placeholder="Issuing organization (e.g., Amazon Web Services)"
                  className="w-full h-10 rounded-lg border px-3 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={certForm.issuer}
                  onChange={(e) => setCertForm((p) => ({ ...p, issuer: e.target.value }))}
                />
                <input
                  placeholder="Credential URL (optional)"
                  className="w-full h-10 rounded-lg border px-3 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={certForm.credentialUrl}
                  onChange={(e) => setCertForm((p) => ({ ...p, credentialUrl: e.target.value }))}
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleAddCertificate} className="flex-1">
                    Add Certificate
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setShowCertForm(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {certificates.length === 0 ? (
                <div className="p-8 rounded-lg bg-muted/30 border border-dashed border-muted-foreground/30 text-center">
                  <p className="text-muted-foreground">No certificates added yet. Showcase your credentials!</p>
                </div>
              ) : (
                certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex items-start justify-between p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent border border-primary/20 hover:border-primary/40 transition group"
                  >
                    <div className="flex-1 space-y-1">
                      <p className="font-semibold text-foreground">{cert.title}</p>
                      <p className="text-sm text-muted-foreground">Issued by {cert.issuer}</p>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary hover:underline inline-block mt-2"
                        >
                          View credential →
                        </a>
                      )}
                    </div>
                    <button
                      onClick={() => handleRemoveCertificate(cert.id)}
                      className="p-2 hover:bg-destructive/10 rounded-lg transition opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        </main>
      </RoleGuard>
    </>
  )
}
