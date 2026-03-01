"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

import { Container } from "@/components/layout/Container"

export function Hero() {
  return (
    <Container className="grid items-center gap-6 pb-8 pt-6 md:py-10 section-spacing">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex max-w-245 flex-col items-start gap-2"
      >
        <h1 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-4xl">
          Beautifully Designed <br className="hidden sm:inline" />
          Web Experiences.
        </h1>
        <p className="max-w-175 text-lg text-muted-foreground">
          I build accessible, pixel-perfect, performant, and delightful web experiences.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex gap-4"
      >
        <Link href="/projects">
          <Button size="lg">View Works</Button>
        </Link>
        <Link href="/contact">
          <Button variant="outline" size="lg">Contact Me</Button>
        </Link>
      </motion.div>
    </Container>
  )
}
