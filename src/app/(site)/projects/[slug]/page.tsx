import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ExternalLink,  CheckCircle2 } from "lucide-react"
import { Container } from "@/components/layout/Container"
import { projects } from "@/content/projects"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

interface ProjectPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ProjectPage({ params }: Readonly<ProjectPageProps>) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    notFound()
  }

  return (
    <article className="min-h-screen pb-24">
      {/* Header */}
      <section className="bg-muted/10 border-b">
        <Container className="py-16 md:py-24">
          <Link 
            href="/projects" 
            className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Link>
          
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-12 items-start">
             <div className="lg:col-span-2 space-y-6">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
                    {project.title}
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    {project.summary}
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                     {project.links.demo && (
                        <Button size="lg" asChild>
                            <Link href={project.links.demo} target="_blank" rel="noreferrer">
                                <ExternalLink className="mr-2 h-4 w-4" />
                                Live Demo
                            </Link>
                        </Button>
                    )}
                    {project.links.github && (
                        <Button variant="outline" size="lg" asChild>
                            <Link href={project.links.github} target="_blank" rel="noreferrer">
                                <svg className="mr-2 h-4 w-4 inline" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                                View Code
                            </Link>
                        </Button>
                    )}
                </div>
             </div>
             
             <div className="rounded-xl border bg-card p-6 shadow-sm space-y-6 lg:mt-0">
                <div>
                    <h3 className="font-semibold mb-2">My Role</h3>
                    <p className="text-muted-foreground">{project.role}</p>
                </div>
                <Separator />
                <div>
                     <h3 className="font-semibold mb-2">Timeline</h3>
                     <p className="text-muted-foreground">{project.period}</p>
                </div>
                <Separator />
                <div>
                     <h3 className="font-semibold mb-3">Tech Stack</h3>
                     <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                            <Badge key={tech} variant="secondary">
                                {tech}
                            </Badge>
                        ))}
                     </div>
                </div>
             </div>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16 mt-16">
         {/* Left Column (Content) */}
         <div className="lg:col-span-8 space-y-16">
            {/* Main Image */}
            <div className="rounded-xl overflow-hidden border shadow-lg bg-muted aspect-video relative group">
                <Image 
                    src={project.screenshots[0]} 
                    alt={project.title}
                    fill
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight">The Problem</h2>
                <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {project.problem}
                </p>
            </div>

            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight">The Solution</h2>
                <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {project.solution}
                </p>
            </div>

            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight">Key Results</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                    {project.results.map((result) => (
                        <div key={result} className="flex gap-4 p-4 rounded-lg bg-muted/30 border">
                            <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                            <p className="text-muted-foreground">{result}</p>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Gallery Grid */}
            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight">Gallery</h2>
                <div className="grid gap-4 md:grid-cols-2">
                     {project.screenshots.map((shot, i) => (
                        <div key={shot} className="rounded-lg overflow-hidden border shadow-sm hover:shadow-md transition-shadow cursor-pointer aspect-video bg-muted relative">
                            <Image 
                                src={shot} 
                                alt={`${project.title} screenshot ${i + 1}`}
                                fill
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    ))}
                </div>
            </div>
         </div>
         
         {/* Sidebar for extra metadata or navigation could go here if needed, 
             for now the top section covers metadata well. 
             If empty, we can make the main content centered or spanning full width. 
             Currently 8 cols, let's leave 4 cols empty for whitespace or future use. 
         */}
      </Container>
    </article>
  )
}
