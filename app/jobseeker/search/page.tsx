"use client"

import { useMemo, useState } from "react"
import { Filter } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { RoleGuard } from "@/components/role-guard"
import { Button } from "@/components/ui/button"
import { JobSearchFilter, type JobFilters } from "@/components/job-search-filter"
import { applyToJob, getCurrentUser, listJobPostings } from "@/lib/mock-db"

export default function JobSearchPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filters, setFilters] = useState<JobFilters>({
    search: "",
    location: "",
    jobType: { fullTime: false, partTime: false },
    workLocation: { remote: false, onSite: false },
  })

  const jobs = listJobPostings()
  const user = getCurrentUser()

  const filtered = useMemo(() => {
    let result = jobs

    // Filter by search (title)
    if (filters.search) {
      result = result.filter((j) => j.title.toLowerCase().includes(filters.search.toLowerCase()))
    }

    // Filter by location
    if (filters.location) {
      result = result.filter((j) => j.location.toLowerCase().includes(filters.location.toLowerCase()))
    }

    // Filter by job type
    const hasJobTypeFilter = filters.jobType.fullTime || filters.jobType.partTime
    if (hasJobTypeFilter) {
      result = result.filter((j) => {
        // For this demo, we infer job type from job title
        const isFullTime = filters.jobType.fullTime && j.title.toLowerCase().includes("engineer")
        const isPartTime = filters.jobType.partTime && j.title.toLowerCase().includes("lead")
        return isFullTime || isPartTime
      })
    }

    // Filter by work location
    const hasWorkLocationFilter = filters.workLocation.remote || filters.workLocation.onSite
    if (hasWorkLocationFilter) {
      result = result.filter((j) => {
        const isRemote = filters.workLocation.remote && j.location.toLowerCase() === "remote"
        const isOnSite = filters.workLocation.onSite && j.location.toLowerCase() !== "remote"
        return isRemote || isOnSite
      })
    }

    return result
  }, [jobs, filters])

  const activeFiltersCount = [
    filters.search ? 1 : 0,
    filters.location ? 1 : 0,
    filters.jobType.fullTime || filters.jobType.partTime ? 1 : 0,
    filters.workLocation.remote || filters.workLocation.onSite ? 1 : 0,
  ].filter(Boolean).length

  return (
    <>
      <Navbar />
      <RoleGuard role="job-seeker" requireProfileComplete>
        <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-balance">Search Jobs</h1>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsFilterOpen(true)}
              className="gap-2 relative"
            >
              <Filter className="w-4 h-4" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
          </div>

          {/* Active filters display */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2 items-center">
              {filters.search && (
                <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm flex items-center gap-2">
                  Title: {filters.search}
                  <button
                    onClick={() => setFilters({ ...filters, search: "" })}
                    className="hover:text-primary font-semibold"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.location && (
                <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm flex items-center gap-2">
                  Location: {filters.location}
                  <button
                    onClick={() => setFilters({ ...filters, location: "" })}
                    className="hover:text-primary font-semibold"
                  >
                    ×
                  </button>
                </span>
              )}
              {(filters.jobType.fullTime || filters.jobType.partTime) && (
                <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm flex items-center gap-2">
                  Type:{" "}
                  {[filters.jobType.fullTime && "FT", filters.jobType.partTime && "PT"]
                    .filter(Boolean)
                    .join(", ")}
                  <button
                    onClick={() => setFilters({ ...filters, jobType: { fullTime: false, partTime: false } })}
                    className="hover:text-primary font-semibold"
                  >
                    ×
                  </button>
                </span>
              )}
              {(filters.workLocation.remote || filters.workLocation.onSite) && (
                <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm flex items-center gap-2">
                  Location:{" "}
                  {[filters.workLocation.remote && "Remote", filters.workLocation.onSite && "On-site"]
                    .filter(Boolean)
                    .join(", ")}
                  <button
                    onClick={() => setFilters({ ...filters, workLocation: { remote: false, onSite: false } })}
                    className="hover:text-primary font-semibold"
                  >
                    ×
                  </button>
                </span>
              )}
              <button
                onClick={() =>
                  setFilters({
                    search: "",
                    location: "",
                    jobType: { fullTime: false, partTime: false },
                    workLocation: { remote: false, onSite: false },
                  })
                }
                className="ml-auto text-sm text-primary hover:underline"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Job Listings */}
          <ul className="grid gap-4">
            {filtered.map((j) => (
              <li
                key={j.id}
                className="rounded-lg border p-4 bg-card hover:shadow-md transition-shadow duration-200 animate-in fade-in slide-in-from-bottom-2"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="font-semibold text-lg">{j.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {j.location} • {j.companyName}
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      if (!user) return
                      applyToJob({ jobId: j.id, jobSeekerUserId: user.id })
                      alert("Applied successfully!")
                    }}
                    className="shrink-0"
                  >
                    Apply
                  </Button>
                </div>
                <p className="text-sm mt-3 text-foreground/90">{j.description}</p>
                {j.requirements?.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {j.requirements.map((req, i) => (
                      <span key={i} className="px-2 py-1 bg-accent/10 text-accent-foreground text-xs rounded-md">
                        {req}
                      </span>
                    ))}
                  </div>
                ) : null}
              </li>
            ))}
            {!filtered.length && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No jobs found</p>
                <p className="text-muted-foreground text-sm mt-1">Try adjusting your filters or search criteria</p>
              </div>
            )}
          </ul>
        </main>
      </RoleGuard>

      {/* Filter Drawer */}
      <JobSearchFilter isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} filters={filters} onFiltersChange={setFilters} />
    </>
  )
}
