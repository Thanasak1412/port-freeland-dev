"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

import { Container } from "@/components/layout/Container"

export function CTASection() {
  return (
    <Container className="section-spacing">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="flex flex-col items-center gap-4 text-center rounded-xl bg-accent/20 p-12 border"
      >
        <h2 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-4xl">
          Let&apos;s work together {/* &apos; = ' */}
        </h2>
        <p className="max-w-[600px] text-lg text-muted-foreground">
          I&apos;m currently available for freelance projects and consulting. {/* &apos; = ' */}
        </p>
        <div className="flex gap-4">
          <Link href="/contact">
            <Button size="lg">Get in Touch</Button>
          </Link>
        </div>
      </motion.div>
    </Container>
  )
}
