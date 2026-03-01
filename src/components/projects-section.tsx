"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const projects = [
  {
    title: "E-Commerce Dashboard",
    description:
      "A comprehensive dashboard for managing products, orders, and customers with real-time analytics.",
    tech: "Next.js 14, Tailwind CSS, Prisma",
  },
  {
    title: "Social Media App",
    description:
      "Full-stack social platform with real-time messaging, notifications, and media sharing capabilities.",
    tech: "React, Node.js, Socket.io",
  },
  {
    title: "Task Management Tool",
    description:
      "Collaborative task manager with drag-and-drop kanban boards and team workspaces.",
    tech: "Vue.js, Firebase, Pinia",
  },
]

import { Container } from "@/components/layout/Container"

export function ProjectsSection() {
  return (
    <Container className="section-spacing">
      <div className="flex flex-col items-center gap-4 text-center mb-10">
        <h2 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-4xl">
          Featured Projects
        </h2>
        <p className="max-w-175 text-lg text-muted-foreground">
          Here are a few projects I&apos;ve worked on recently. {/* &apos; = ' */}
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="h-full flex flex-col justify-between hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.tech}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {project.description}
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View Project
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </Container>
  )
}
