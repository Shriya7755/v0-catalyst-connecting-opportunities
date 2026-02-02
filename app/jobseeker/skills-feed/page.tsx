"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { getCurrentUser, listSkillsByUser, endorseSkill, addSkill, createPost } from "@/lib/mock-db"
import { ThumbsUp, Share2, Plus } from "lucide-react"

export default function SkillsFeedPage() {
  const user = getCurrentUser()
  const [skills, setSkills] = useState(user ? listSkillsByUser(user.id) : [])
  const [newSkill, setNewSkill] = useState("")
  const [shareMessage, setShareMessage] = useState("")
  const [selectedSkillToShare, setSelectedSkillToShare] = useState<string | null>(null)

  const handleAddSkill = () => {
    if (!user || !newSkill.trim()) return
    addSkill({ userId: user.id, name: newSkill })
    setSkills(user ? listSkillsByUser(user.id) : [])
    setNewSkill("")
  }

  const handleEndorseSkill = (skillId: string) => {
    endorseSkill(skillId)
    setSkills(user ? listSkillsByUser(user.id) : [])
  }

  const handleShareSkill = () => {
    if (!user || !selectedSkillToShare) return
    const skill = skills.find((s) => s.id === selectedSkillToShare)
    if (!skill) return

    const message = shareMessage || `Just added ${skill.name} to my skill set!`
    createPost({
      userId: user.id,
      userName: user.profile?.fullName || "User",
      userRole: "job-seeker",
      content: message,
    })

    setShareMessage("")
    setSelectedSkillToShare(null)
    alert("Shared to your feed!")
  }

  return (
    <>
      <Navbar />
      <RoleGuard role="job-seeker" requireProfileComplete>
        <main className="mx-auto max-w-4xl px-4 py-8 space-y-6">
          <h1 className="h-display text-3xl text-balance">Skills & Endorsements</h1>

          {/* Add Skill Section */}
          <section className="rounded-lg border p-6 bg-card space-y-4">
            <h2 className="text-lg font-semibold">Add a New Skill</h2>
            <p className="text-sm text-muted-foreground">
              Showcase your expertise and let others endorse your skills.
            </p>
            <div className="flex gap-2">
              <input
                placeholder="Enter a skill (e.g., React, Project Management, Python)"
                className="flex-1 h-10 rounded-md border px-3 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddSkill()}
              />
              <Button onClick={handleAddSkill} className="gap-2">
                <Plus className="w-4 h-4" />
                Add
              </Button>
            </div>
          </section>

          {/* Your Skills */}
          <section className="rounded-lg border p-6 bg-card space-y-4">
            <h2 className="text-lg font-semibold">Your Skills ({skills.length})</h2>
            {skills.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No skills added yet. Start by adding a skill above!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-accent/5 border border-accent/20 hover:border-accent/40 transition"
                  >
                    <div className="flex-1">
                      <p className="font-semibold">{skill.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {skill.endorsements} {skill.endorsements === 1 ? "endorsement" : "endorsements"}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEndorseSkill(skill.id)}
                        className="gap-2"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        Endorse
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedSkillToShare(skill.id)}
                        className="gap-2"
                      >
                        <Share2 className="w-4 h-4" />
                        Share
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Share to Feed Modal */}
          {selectedSkillToShare && (
            <section className="rounded-lg border p-6 bg-card space-y-4 ring-2 ring-primary/50">
              <h2 className="text-lg font-semibold">Share to Your Feed</h2>
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Share "{skills.find((s) => s.id === selectedSkillToShare)?.name}" with your network
                </p>
                <textarea
                  placeholder="Add a message (optional)..."
                  className="w-full h-24 rounded-md border px-3 py-2 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={shareMessage}
                  onChange={(e) => setShareMessage(e.target.value)}
                />
                <div className="flex gap-2">
                  <Button onClick={handleShareSkill} className="flex-1">
                    Share Now
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedSkillToShare(null)} className="flex-1">
                    Cancel
                  </Button>
                </div>
              </div>
            </section>
          )}

          {/* Tips */}
          <section className="rounded-lg border p-6 bg-accent/5 border-accent/20 space-y-3">
            <h3 className="font-semibold">Tips for showcasing skills:</h3>
            <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
              <li>Add skills that match job descriptions you're interested in</li>
              <li>Share your new skills with your network to get endorsements</li>
              <li>Focus on skills that differentiate you in your field</li>
              <li>Regularly update your skill set as you learn new technologies</li>
            </ul>
          </section>
        </main>
      </RoleGuard>
    </>
  )
}
