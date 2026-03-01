"use client"

import Link from "next/link"
import { Container } from "@/components/layout/Container"
import { Icons } from "@/components/icons"
import { useLanguage } from "@/lib/i18n"
import { content } from "@/content/site"

export function Footer() {
  const { language } = useLanguage()
  const t = content[language].footer

  return (
    <footer className="w-full border-t bg-background py-6 md:py-0">
      <Container className="flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
          {t.builtWith} <br className="md:hidden" />
          <span className="hidden md:inline"> | </span>
          {t.rights}
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-foreground"
          >
            <Icons.GitHub className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-foreground"
          >
            <Icons.Twitter className="h-5 w-5 fill-current" />
            <span className="sr-only">Twitter</span>
          </Link>
          <Link
            href="mailto:hello@example.com"
            className="hover:text-foreground"
          >
            Email
          </Link>
        </div>
      </Container>
    </footer>
  )
}
