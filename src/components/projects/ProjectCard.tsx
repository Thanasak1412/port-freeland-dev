"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Project } from "@/content/projects"

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: Readonly<ProjectCardProps>) {
  return (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
    >
        <Card className="flex flex-col h-full overflow-hidden hover:shadow-xl transition-all duration-300">
            <div className="relative aspect-video overflow-hidden bg-muted group">
                <Image 
                    src={project.screenshots[0]} 
                    alt={project.title} 
                    fill
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-[2px]">
                    <Button variant="secondary" size="sm" asChild>
                        <Link href={`/projects/${project.slug}`}>View Case Study</Link>
                    </Button>
                    {project.links.demo && (
                        <Button variant="outline" size="icon" asChild className="h-9 w-9 bg-background/20 hover:bg-background/40 border-white/20 text-white">
                            <Link href={project.links.demo} target="_blank" rel="noreferrer">
                                <ExternalLink className="h-4 w-4" />
                                <span className="sr-only">Live Demo</span>
                            </Link>
                        </Button>
                    )}
                </div>
            </div>
            <CardHeader>
                <div className="flex justify-between items-start gap-2">
                    <CardTitle className="text-xl line-clamp-1">{project.title}</CardTitle>
                    <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">{project.period}</span>
                </div>
                <CardDescription className="line-clamp-2 min-h-[40px]">{project.summary}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs font-normal">
                            {tech}
                        </Badge>
                    ))}
                    {project.techStack.length > 3 && (
                        <Badge variant="secondary" className="text-xs font-normal">
                            +{project.techStack.length - 3} more
                        </Badge>
                    )}
                </div>
            </CardContent>
            <CardFooter className="pt-0 justify-between items-center text-sm text-muted-foreground border-t bg-muted/5 p-4">
                <span>{project.role}</span>
                 {project.links.github ? (
                    <Link href={project.links.github} target="_blank" className="hover:text-foreground transition-colors">
                        <Github className="h-4 w-4" />
                    </Link>
                ) : (
                    <span className="opacity-50 text-xs">Internal Project</span>
                )}
            </CardFooter>
        </Card>
    </motion.div>
  )
}
