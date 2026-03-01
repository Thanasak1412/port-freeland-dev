"use client"

import Link from "next/link"
import Image from "next/image"
import { Container } from "@/components/layout/Container"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/i18n"
import { content } from "@/content/site"

export function AboutPreviewSection() {
  const { language } = useLanguage()
  const t = content[language].about

  return (
    <section className="py-24 section-spacing bg-background">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
        <div className="space-y-6">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
                {t.title}
            </h2>
            <p className="max-w-150 text-lg text-muted-foreground leading-relaxed">
                {t.intro}
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Over 8 years of professional experience in software development.</li>
                <li>Track record of leading cross-functional teams to successful product launches.</li>
                <li>Expertise in modern frontend frameworks (React, Vue, Next.js) and backend technologies (Node.js, Go).</li>
                <li>Strong background in cloud infrastructure (AWS) and DevOps practices.</li>
            </ul>
            <div className="pt-4">
                <Button variant="outline" size="lg" asChild>
                    <Link href="/about">{t.cta}</Link>
                </Button>
            </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-100 overflow-hidden rounded-2xl bg-muted lg:mr-0">
             {/* Placeholder for an image or graphic */}
             <div className="absolute inset-0 bg-linear-to-tr from-primary/10 to-transparent flex items-center justify-center text-muted-foreground/20">
                <span className="text-9xl font-bold select-none opacity-20">TS</span>
             </div>
             <Image 
                src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2655&auto=format&fit=crop" 
                alt="Working on code"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
             />
        </div>
      </Container>
    </section>
  )
}
