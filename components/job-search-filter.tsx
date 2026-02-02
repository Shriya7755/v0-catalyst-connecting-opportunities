"use client"

import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

export type JobFilters = {
  search: string
  location: string
  jobType: {
    fullTime: boolean
    partTime: boolean
  }
  workLocation: {
    remote: boolean
    onSite: boolean
  }
}

interface JobSearchFilterProps {
  isOpen: boolean
  onClose: () => void
  filters: JobFilters
  onFiltersChange: (filters: JobFilters) => void
}

export function JobSearchFilter({ isOpen, onClose, filters, onFiltersChange }: JobSearchFilterProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const [localFilters, setLocalFilters] = useState(filters)

  useEffect(() => {
    setLocalFilters(filters)
  }, [filters])

  // Close when clicking outside
  useEffect(() => {
    if (!isOpen) return

    function handleClickOutside(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isOpen, onClose])

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return

    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose()
      }
    }

    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [isOpen, onClose])

  const handleApply = () => {
    onFiltersChange(localFilters)
    onClose()
  }

  const handleReset = () => {
    const reset: JobFilters = {
      search: "",
      location: "",
      jobType: { fullTime: false, partTime: false },
      workLocation: { remote: false, onSite: false },
    }
    setLocalFilters(reset)
    onFiltersChange(reset)
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 transition-opacity duration-200"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Filter Panel */}
      <div
        ref={panelRef}
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-background border-l shadow-lg z-50 transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-4 border-b bg-background/95 backdrop-blur">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-accent/20 rounded-md transition-colors"
            aria-label="Close filters"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto h-[calc(100vh-120px)] p-4 space-y-6">
          {/* Search Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Job Title</label>
            <input
              type="text"
              placeholder="Search by title..."
              value={localFilters.search}
              onChange={(e) => setLocalFilters({ ...localFilters, search: e.target.value })}
              className="w-full px-3 py-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Location Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Location</label>
            <input
              type="text"
              placeholder="Search by location..."
              value={localFilters.location}
              onChange={(e) => setLocalFilters({ ...localFilters, location: e.target.value })}
              className="w-full px-3 py-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Job Type Filter */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Job Type</h3>
            <label className="flex items-center gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded-md transition-colors">
              <input
                type="checkbox"
                checked={localFilters.jobType.fullTime}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    jobType: { ...localFilters.jobType, fullTime: e.target.checked },
                  })
                }
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-2 focus:ring-primary/50 cursor-pointer"
              />
              <span className="text-sm">Full-time</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded-md transition-colors">
              <input
                type="checkbox"
                checked={localFilters.jobType.partTime}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    jobType: { ...localFilters.jobType, partTime: e.target.checked },
                  })
                }
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-2 focus:ring-primary/50 cursor-pointer"
              />
              <span className="text-sm">Part-time</span>
            </label>
          </div>

          {/* Work Location Filter */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Work Location</h3>
            <label className="flex items-center gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded-md transition-colors">
              <input
                type="checkbox"
                checked={localFilters.workLocation.remote}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    workLocation: { ...localFilters.workLocation, remote: e.target.checked },
                  })
                }
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-2 focus:ring-primary/50 cursor-pointer"
              />
              <span className="text-sm">Remote (Online)</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded-md transition-colors">
              <input
                type="checkbox"
                checked={localFilters.workLocation.onSite}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    workLocation: { ...localFilters.workLocation, onSite: e.target.checked },
                  })
                }
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-2 focus:ring-primary/50 cursor-pointer"
              />
              <span className="text-sm">On-site (Offline)</span>
            </label>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 flex gap-2 p-4 border-t bg-background/95 backdrop-blur">
          <Button variant="outline" className="flex-1 bg-transparent" onClick={handleReset}>
            Reset
          </Button>
          <Button className="flex-1" onClick={handleApply}>
            Apply Filters
          </Button>
        </div>
      </div>
    </>
  )
}
