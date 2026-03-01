"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/layout/Container"
import { Logo } from "@/components/brand/Logo"
import { useLanguage } from "@/lib/i18n"
import { content } from "@/content/site"

export function HeroSection() {
  const { language } = useLanguage()
  const t = content[language].hero

  return (
    <section className="relative overflow-hidden py-24 md:py-32 section-spacing">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute -top-[20%] -left-[10%] h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute top-[40%] right-[10%] h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-900/10" />

      <Container className="relative z-10 grid items-center gap-8 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start gap-6"
        >
            <div className="inline-flex items-center rounded-full border bg-muted px-3 py-1 text-sm font-medium">
                <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                {t.statusOriginal}
            </div>
            
            <h1 className="text-4xl font-extrabold tracking-tight leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
                {t.title}
            </h1>
            
            <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl leading-relaxed">
            {t.subtitle}
            </p>

            <div className="flex flex-wrap gap-4">
            <Button size="lg" asChild className="h-12 px-8 text-base shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all duration-300">
                <Link href="/contact">{t.ctaSecondary}</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="h-12 px-8 text-base">
                <Link href="/projects">{t.ctaPrimary}</Link>
            </Button>
            </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative">
             <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent blur-2xl rounded-full" />
             <div className="relative flex items-center justify-center p-12 bg-background/50 backdrop-blur-sm border rounded-3xl shadow-2xl">
                <Logo size={180} variant="mark" className="text-foreground" />
             </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
