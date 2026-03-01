"use client"

import { motion } from "framer-motion"
import { Container } from "@/components/layout/Container"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AppWindow, Smartphone, Brain, Palette } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { content } from "@/content/site"

export function ServicesSection() {
  const { language } = useLanguage()
  const t = content[language].services

  const services = [
    {
      icon: AppWindow,
      title: t.webApp.title,
      description: t.webApp.desc,
      key: 'webApp'
    },
    {
      icon: Smartphone,
      title: t.mobile.title,
      description: t.mobile.desc,
      key: 'mobile'
    },
    {
      icon: Brain,
      title: t.consulting.title,
      description: t.consulting.desc,
      key: 'consulting'
    },
    {
      icon: Palette,
      title: t.uiux.title,
      description: t.uiux.desc,
      key: 'uiux'
    },
  ]

  return (
    <section className="py-24 section-spacing bg-background">
      <Container className="space-y-12">
        <div className="flex flex-col items-center gap-4 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
                {t.title}
            </h2>
            <p className="max-w-175 text-lg text-muted-foreground">
                {t.subtitle}
            </p>                
        </div>
        
        <div className="mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
             const Icon = service.icon
             return (
                <motion.div
                    key={service.key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                >
                    <Card className="flex h-full flex-col justify-between transition-all hover:shadow-lg hover:-translate-y-1 border-muted bg-card">
                        <CardHeader>
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Icon className="h-6 w-6" />
                            </div>
                            <CardTitle className="text-xl">{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <CardDescription className="text-base">
                                {service.description}
                            </CardDescription>
                            
                            {/* Optional: Add a subtle link */}
                            {/*
                            <Link href={service.link} className="inline-flex items-center text-sm font-medium text-primary hover:underline">
                                Learn more <ArrowRight className="ml-1 h-3 w-3" />
                            </Link>
                            */}
                        </CardContent>
                    </Card>
                </motion.div>
             )
          })}
        </div>
      </Container>
    </section>
  )
}
