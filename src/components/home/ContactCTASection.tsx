"use client"

import Link from "next/link"
import { Container } from "@/components/layout/Container"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ContactForm } from "@/components/contact/ContactForm"
import { Icons } from "@/components/icons"
import { useLanguage } from "@/lib/i18n"
import { content } from "@/content/site"

export function ContactCTASection() {
  const { language } = useLanguage()
  const t = content[language].contact

  return (
    <section className="py-24 section-spacing bg-primary text-primary-foreground">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-start">
        <div className="space-y-6">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
                {t.title}
            </h2>
            <p className="max-w-[600px] text-lg opacity-90 leading-relaxed">
                {t.subtitle}
            </p>
            <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:items-center">
                <Button variant="secondary" size="lg" asChild className="w-full sm:w-auto">
                    <Link href="mailto:hello@example.com">{t.emailMe}</Link>
                </Button>
                <div className="flex items-center gap-4 text-primary-foreground/80 justify-center sm:justify-start">
                    <span className="text-sm font-medium uppercase tracking-wider">{t.orVerify}</span>
                    <div className="flex gap-2">
                        <Link href="https://github.com" target="_blank" className="hover:text-white transition-colors">
                            <Icons.GitHub className="w-6 h-6" />
                            <span className="sr-only">GitHub</span>
                        </Link>
                        <Link href="https://twitter.com" target="_blank" className="hover:text-white transition-colors">
                            <Icons.Twitter className="w-6 h-6" />
                            <span className="sr-only">Twitter</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>

        <Card className="w-full max-w-md mx-auto bg-background text-foreground shadow-2xl border-none">
            <CardHeader>
                <CardTitle>{t.form.title}</CardTitle>
                <CardDescription>
                    {t.form.desc}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ContactForm />
            </CardContent>
        </Card>
      </Container>
    </section>
  )
}
