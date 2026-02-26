"use client"

import { useMemo, useState } from "react"
import { Heart, MessageCircle, Share2 } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { createPost, getCurrentUser, likePost, listPosts } from "@/lib/mock-db"

export default function PostsPage() {
  const [postContent, setPostContent] = useState("")
  const [posts, setPosts] = useState(listPosts())
  const user = getCurrentUser()

  const handlePostSubmit = () => {
    if (!postContent.trim() || !user) return
    const newPost = createPost({
      userId: user.id,
      userName: user.profile?.fullName || "Anonymous",
      userRole: user.role,
      content: postContent,
    })
    setPosts([newPost, ...posts])
    setPostContent("")
  }

  const handleLike = (postId: string) => {
    likePost(postId)
    setPosts(listPosts())
  }

  return (
    <>
      <Navbar />
      <RoleGuard role="job-seeker" requireProfileComplete>
        <main className="mx-auto max-w-2xl px-4 py-8 space-y-6">
          <h1 className="text-2xl font-semibold">Professional Feed</h1>

          {/* Create Post Card */}
          <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                  {user?.profile?.fullName?.charAt(0) || "U"}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{user?.profile?.fullName || "Your Name"}</p>
                  <p className="text-xs text-muted-foreground">{user?.profile?.profession || "Professional"}</p>
                </div>
              </div>

              <textarea
                placeholder="Share your thoughts, achievements, or opportunities..."
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                className="w-full h-24 rounded-lg border border-input bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              />

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setPostContent("")}
                  disabled={!postContent.trim()}
                >
                  Clear
                </Button>
                <Button onClick={handlePostSubmit} disabled={!postContent.trim()}>
                  Post
                </Button>
              </div>
            </div>
          </Card>

          {/* Posts Feed */}
          <div className="space-y-4">
            {posts.map((post) => (
              <Card
                key={post.id}
                className="p-6 bg-card hover:shadow-md transition-shadow animate-in fade-in slide-in-from-bottom-2"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-sm font-semibold text-accent">
                      {post.userName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold">{post.userName}</p>
                      <p className="text-xs text-muted-foreground">
                        {post.userRole === "job-seeker" ? "Job Seeker" : "Recruiter"}
                        {" • "}
                        {Math.floor((Date.now() - post.createdAt) / (1000 * 60 * 60)) < 24
                          ? `${Math.floor((Date.now() - post.createdAt) / (1000 * 60))}m ago`
                          : `${Math.floor((Date.now() - post.createdAt) / (1000 * 60 * 60 * 24))}d ago`}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-foreground/90 leading-relaxed mb-4">{post.content}</p>

                <div className="flex items-center gap-6 pt-4 border-t border-border/30 text-sm text-muted-foreground">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-2 hover:text-primary transition-colors"
                  >
                    <Heart className="w-4 h-4" />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-primary transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-primary transition-colors">
                    <Share2 className="w-4 h-4" />
                    <span>{post.shares}</span>
                  </button>
                </div>
              </Card>
            ))}

            {posts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No posts yet. Be the first to share!</p>
              </div>
            )}
          </div>
        </main>
      </RoleGuard>
    </>
  )
}
