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
} from "@/lib/mock-db"
import { Trash2, Plus, Award, Briefcase } from "lucide-react"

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

  const handleProfileSave = () => {
    if (!user) return
    updateJobSeekerProfile(user.id, profileForm)
    alert("Profile updated!")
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

  return (
    <>
      <Navbar />
      <RoleGuard role="job-seeker" requireProfileComplete={false}>
        <main className="mx-auto max-w-4xl px-4 py-8 space-y-8">
          <h1 className="h-display text-3xl text-balance">Edit Profile</h1>

          {/* Basic Information */}
          <section className="rounded-lg border p-6 bg-card space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Briefcase className="w-5 h-5" />
              Basic Information
            </h2>
            <div className="grid gap-4">
              {[
                { label: "Full name", key: "fullName" },
                { label: "Education", key: "education" },
                { label: "Profession", key: "profession" },
                { label: "Interests", key: "interests" },
                { label: "Location", key: "location" },
              ].map((f) => (
                <label key={f.key} className="grid gap-1">
                  <span className="text-sm font-medium">{f.label}</span>
                  <input
                    className="h-10 rounded-md border px-3 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    value={(profileForm as any)[f.key]}
                    onChange={(e) => setProfileForm((p) => ({ ...p, [f.key]: e.target.value }))}
                  />
                </label>
              ))}
            </div>
            <Button onClick={handleProfileSave} className="w-full">
              Save Profile
            </Button>
          </section>

          {/* Certificates */}
          <section className="rounded-lg border p-6 bg-card space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Award className="w-5 h-5" />
                Certificates & Credentials
              </h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowCertForm(!showCertForm)}
                className="gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Certificate
              </Button>
            </div>

            {showCertForm && (
              <div className="p-4 rounded-lg bg-accent/5 border border-accent/20 space-y-3">
                <input
                  placeholder="Certificate title (e.g., AWS Solutions Architect)"
                  className="w-full h-9 rounded-md border px-3 bg-background text-foreground"
                  value={certForm.title}
                  onChange={(e) => setCertForm((p) => ({ ...p, title: e.target.value }))}
                />
                <input
                  placeholder="Issuing organization"
                  className="w-full h-9 rounded-md border px-3 bg-background text-foreground"
                  value={certForm.issuer}
                  onChange={(e) => setCertForm((p) => ({ ...p, issuer: e.target.value }))}
                />
                <input
                  placeholder="Credential URL (optional)"
                  className="w-full h-9 rounded-md border px-3 bg-background text-foreground"
                  value={certForm.credentialUrl}
                  onChange={(e) => setCertForm((p) => ({ ...p, credentialUrl: e.target.value }))}
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleAddCertificate}>
                    Add
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setShowCertForm(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {certificates.length === 0 ? (
                <p className="text-sm text-muted-foreground">No certificates added yet.</p>
              ) : (
                certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex items-start justify-between p-3 rounded-lg bg-accent/5 border border-accent/20"
                  >
                    <div className="flex-1">
                      <p className="font-medium">{cert.title}</p>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      {cert.credentialUrl && (
                        <a href={cert.credentialUrl} className="text-xs text-primary hover:underline mt-1 block">
                          View credential
                        </a>
                      )}
                    </div>
                    <button
                      onClick={() => handleRemoveCertificate(cert.id)}
                      className="p-2 hover:bg-destructive/10 rounded-md transition"
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Skills */}
          <section className="rounded-lg border p-6 bg-card space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Skills
              </h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowSkillForm(!showSkillForm)}
                className="gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Skill
              </Button>
            </div>

            {showSkillForm && (
              <div className="p-4 rounded-lg bg-accent/5 border border-accent/20 space-y-3">
                <input
                  placeholder="Skill name (e.g., React, Python, Leadership)"
                  className="w-full h-9 rounded-md border px-3 bg-background text-foreground"
                  value={skillForm.name}
                  onChange={(e) => setSkillForm((p) => ({ ...p, name: e.target.value }))}
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleAddSkill}>
                    Add
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setShowSkillForm(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {skills.length === 0 ? (
                <p className="text-sm text-muted-foreground w-full">No skills added yet.</p>
              ) : (
                skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 border border-primary/20"
                  >
                    <span className="font-medium text-sm">{skill.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {skill.endorsements > 0 && `+${skill.endorsements}`}
                    </span>
                    <button
                      onClick={() => handleRemoveSkill(skill.id)}
                      className="p-1 hover:bg-destructive/10 rounded transition"
                    >
                      <Trash2 className="w-3 h-3 text-destructive" />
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
