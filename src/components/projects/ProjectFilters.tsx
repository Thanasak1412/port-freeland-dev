"use client"

import { Input } from "@/components/ui/input"
import {  badgeVariants } from "@/components/ui/badge"
import { Search, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProjectFiltersProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
  selectedTags: string[]
  setSelectedTags: (tags: string[]) => void
  allTags: string[]
}

export function ProjectFilters({
  searchQuery,
  setSearchQuery,
  selectedTags,
  setSelectedTags,
  allTags,
}: Readonly<ProjectFiltersProps>) {
  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
        setSelectedTags(selectedTags.filter((t) => t !== tag))
    } else {
        setSelectedTags([...selectedTags, tag])
    }
  }
        
  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search projects..."
          className="pl-9 h-12"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
  {searchQuery && (
      <button 
          onClick={() => setSearchQuery("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          aria-label="Clear search"
      >
          <X className="h-4 w-4" />
          <span className="sr-only">Clear search</span>
      </button>
  )}
</div>
<fieldset>
  <legend className="sr-only">Filter projects by technology</legend>
  {allTags.map((tag) => {
    const isSelected = selectedTags.includes(tag)
    return (
      <button
        key={tag}
        onClick={() => toggleTag(tag)}
        className={cn(
          badgeVariants({ variant: isSelected ? "default" : "outline" }),
          "cursor-pointer text-sm py-1.5 px-3 transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        )}
        aria-pressed={isSelected}
      >
        {tag}
      </button>
    )
  })}
  {selectedTags.length > 0 && (
    <button
      onClick={() => setSelectedTags([])}
      className="text-xs text-muted-foreground hover:text-foreground ml-2 underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
    >
      Clear filters
    </button>
  )}
</fieldset>
    </div>
  )
}
