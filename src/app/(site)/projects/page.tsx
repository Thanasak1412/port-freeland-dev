"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Container } from "@/components/layout/Container"
import { projects } from "@/content/projects"
import { ProjectCard } from "@/components/projects/ProjectCard"
import { ProjectFilters } from "@/components/projects/ProjectFilters"

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const uniqueTags = Array.from(new Set(projects.flatMap((project) => project.tags)))

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.summary.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.techStack.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesTags = selectedTags.length === 0 || project.tags.some(tag => selectedTags.includes(tag))
    
    return matchesSearch && matchesTags
  })

  return (
    <>
      <section className="bg-muted/10 border-b">
        <Container className="py-24">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                My <span className="text-primary">Projects</span>
            </h1>
            <p className="mt-6 max-w-[600px] text-lg text-muted-foreground md:text-xl">
                A curated selection of my work in software development, showcasing complex problem solving and modern stack implementations.
            </p>
        </Container>
      </section>

      <Container className="py-12 section-spacing">
        <ProjectFilters 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedTags={selectedTags}
            setSelectedTags={setSelectedTags}
            allTags={uniqueTags}
        />
        
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
            <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                    <motion.div
                        key={project.slug}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                    >
                        <ProjectCard project={project} index={index} />
                    </motion.div>
                ))}
            </AnimatePresence>
            
            {filteredProjects.length === 0 && (
                <div className="col-span-full py-12 text-center text-muted-foreground">
                    <p>No projects found matching your criteria.</p>
                </div>
            )}
        </div>
      </Container>
    </>
  )
}
