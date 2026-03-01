"use client"

import { motion } from "framer-motion"
import { Container } from "@/components/layout/Container"

const technologies = [
  { name: "Next.js", icon: "N" },
  { name: "React", icon: "R" },
  { name: "Tailwind CSS", icon: "T" },
  { name: "Node.js", icon: "N" },
  { name: "NestJS", icon: "N" },
  { name: "Go", icon: "G" },
  { name: "PostgreSQL", icon: "P" },
  { name: "Elasticsearch", icon: "E" },
  { name: "Docker", icon: "D" },
  { name: "CI/CD", icon: "C" },
]

export function TechStackSection() {
  return (
    <section className="bg-muted/5 py-12 md:py-24 section-spacing border-t">
      <Container className="space-y-8">
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <h2 className="text-3xl font-bold tracking-tight text-center md:text-4xl text-primary font-mono mb-8 opacity-80 decoration-wavy underline decoration-primary/20 decoration-2 underline-offset-4">Tech Stack & Tools</h2>
        </motion.div>
        
        <div className="mx-auto grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="group flex flex-col items-center justify-center rounded-lg border bg-background p-4 text-center shadow-sm transition-colors hover:border-primary/50 hover:bg-muted/50"
            >
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                 {tech.icon}
              </div>
              <span className="text-sm font-medium">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
