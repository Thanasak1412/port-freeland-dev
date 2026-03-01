"use client"

import Link from "next/link"
import { ModeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { Icons } from "@/components/icons"
import { MobileNav } from "@/components/mobile-nav"
import { Container } from "@/components/layout/Container"
import { Logo } from "@/components/brand/Logo"
import { useLanguage } from "@/lib/i18n"
import { content } from "@/content/site"

export function Navbar() {
  const { language } = useLanguage()
  const t = content[language].nav

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <Container className="flex h-14 items-center">
        <MobileNav />
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo variant="lockup" size={32} />
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60">
              {t.about}
            </Link>
            <Link href="/projects" className="transition-colors hover:text-foreground/80 text-foreground/60">
              {t.projects}
            </Link>
            <Link href="/contact" className="transition-colors hover:text-foreground/80 text-foreground/60">
              {t.contact}
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Search or extra items */}
          </div>
          <nav className="flex items-center gap-2">
            <Link href="https://github.com" target="_blank" rel="noreferrer">
              <div className="flex items-center justify-center w-9 h-9 border rounded-md hover:bg-accent transition-colors">
                <Icons.GitHub className="h-4 w-4" />
                <span className="sr-only">GitHub</span>
              </div>
            </Link>
            <Link href="https://twitter.com" target="_blank" rel="noreferrer">
              <div className="flex items-center justify-center w-9 h-9 border rounded-md hover:bg-accent transition-colors">
                <Icons.Twitter className="h-4 w-4 fill-current" />
                <span className="sr-only">Twitter</span>
              </div>
            </Link>
            <ModeToggle />
            <div className="hidden md:flex">
              <LanguageToggle />
            </div>
          </nav>
        </div>
      </Container>
    </header>
  )
}
