"use client"

import { getCurrentUser, listAchievementsByUser } from "@/lib/mock-db"
import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { Card } from "@/components/ui/card"

export default function AchievementsPage() {
  const user = getCurrentUser()
  const achievements = user ? listAchievementsByUser(user.id) : []

  const categorized = {
    certification: achievements.filter((a) => a.category === "certification"),
    skill: achievements.filter((a) => a.category === "skill"),
    milestone: achievements.filter((a) => a.category === "milestone"),
    endorsement: achievements.filter((a) => a.category === "endorsement"),
  }

  const getCategoryTitle = (cat: string) => {
    const titles: Record<string, string> = {
      certification: "Certifications",
      skill: "Skills & Expertise",
      milestone: "Milestones",
      endorsement: "Endorsements",
    }
    return titles[cat] || cat
  }

  const getCategoryColor = (cat: string) => {
    const colors: Record<string, string> = {
      certification: "border-blue-200 bg-blue-50 dark:bg-blue-950",
      skill: "border-purple-200 bg-purple-50 dark:bg-purple-950",
      milestone: "border-amber-200 bg-amber-50 dark:bg-amber-950",
      endorsement: "border-green-200 bg-green-50 dark:bg-green-950",
    }
    return colors[cat] || "border-gray-200 bg-gray-50"
  }

  return (
    <>
      <Navbar />
      <RoleGuard role="job-seeker" requireProfileComplete>
        <main className="mx-auto max-w-4xl px-4 py-8 space-y-8">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Your Achievements</h1>
            <p className="text-muted-foreground">Showcase your skills, certifications, and milestones</p>
          </div>

          {/* Overview Stats */}
          <div className="grid md:grid-cols-4 gap-3">
            <Card className="p-4 text-center bg-card">
              <p className="text-3xl font-bold text-primary">{achievements.length}</p>
              <p className="text-sm text-muted-foreground mt-1">Total Achievements</p>
            </Card>
            <Card className="p-4 text-center bg-card">
              <p className="text-3xl font-bold text-blue-600">{categorized.certification.length}</p>
              <p className="text-sm text-muted-foreground mt-1">Certifications</p>
            </Card>
            <Card className="p-4 text-center bg-card">
              <p className="text-3xl font-bold text-purple-600">{categorized.skill.length}</p>
              <p className="text-sm text-muted-foreground mt-1">Skills</p>
            </Card>
            <Card className="p-4 text-center bg-card">
              <p className="text-3xl font-bold text-green-600">{categorized.endorsement.length}</p>
              <p className="text-sm text-muted-foreground mt-1">Endorsements</p>
            </Card>
          </div>

          {/* Achievements by Category */}
          {Object.entries(categorized).map(([category, items]) => (
            items.length > 0 && (
              <div key={category}>
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  {getCategoryTitle(category)}
                  <span className="text-sm font-normal text-muted-foreground">({items.length})</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-4">
                  {items.map((achievement) => (
                    <Card
                      key={achievement.id}
                      className={`p-6 border-2 ${getCategoryColor(
                        achievement.category,
                      )} hover:shadow-lg transition-shadow animate-in fade-in slide-in-from-bottom-2`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-4xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{achievement.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">{achievement.description}</p>
                          <p className="text-xs text-muted-foreground mt-3">
                            Earned{" "}
                            {new Date(achievement.earnedAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )
          ))}

          {/* Empty State */}
          {achievements.length === 0 && (
            <div className="text-center py-16">
              <p className="text-4xl mb-4">🎯</p>
              <p className="text-muted-foreground text-lg">No achievements yet</p>
              <p className="text-muted-foreground text-sm mt-2">Complete certifications, build skills, and earn badges!</p>
            </div>
          )}

          {/* Tips Section */}
          <Card className="p-6 bg-primary/5 border border-primary/10">
            <h3 className="font-semibold mb-3">💡 Pro Tips</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Complete professional certifications to stand out</li>
              <li>• Get endorsed by colleagues for your key skills</li>
              <li>• Reach milestones like 100 connections</li>
              <li>• Share your achievements on the feed to inspire others</li>
            </ul>
          </Card>
        </main>
      </RoleGuard>
    </>
  )
}
