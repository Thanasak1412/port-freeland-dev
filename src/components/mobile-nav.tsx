"use client"

import * as React from "react"
import Link, { LinkProps } from "next/link"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/i18n"
import { content } from "@/content/site"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function MobileNav() {
  const [open, setOpen] = React.useState(false)
  const { language } = useLanguage()
  const t = content[language].nav

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pr-0">
        <MobileLink href="/" className="flex items-center" onOpenChange={setOpen}>
          <span className="font-bold">Portfolio</span>
        </MobileLink>
        <div className="flex flex-col space-y-3 mt-4">
          <MobileLink href="/about" onOpenChange={setOpen}>
            {t.about}
          </MobileLink>
          <MobileLink href="/projects" onOpenChange={setOpen}>
            {t.projects}
          </MobileLink>
          <MobileLink href="/contact" onOpenChange={setOpen}>
            {t.contact}
          </MobileLink>
        </div>
      </SheetContent>
    </Sheet>
  )
}

interface MobileLinkProps extends LinkProps {
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
  className?: string
}

function MobileLink({
  href,
  onOpenChange,
  className,
  children,
  ...props
}: Readonly<MobileLinkProps>) {
  return (
    <Link
      href={href}
      onClick={() => {
        onOpenChange?.(false)
      }}
      className={className}
      {...props}
    >
      {children}
    </Link>
  )
}
