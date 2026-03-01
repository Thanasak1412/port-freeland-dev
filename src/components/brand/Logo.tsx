import { LogoMark } from "./LogoMark"
import { LogoLockup } from "./LogoLockup"
import { cn } from "@/lib/utils"

export type LogoVariant = "mark" | "lockup"
export type ColorMode = "light" | "dark" | "system"

export interface LogoProps {
  size?: number | string
  variant?: LogoVariant
  colorMode?: ColorMode
  className?: string
}

export function Logo({
  size = 32,
  variant = "mark",
  colorMode = "system",
  className,
}: Readonly<LogoProps>) {
  let modeClasses = ""
  
  if (colorMode === "dark") {
    modeClasses = "text-white"
  } else if (colorMode === "light") {
    modeClasses = "text-black"
  } else {
    // system / default
    modeClasses = "text-foreground"
  }

  if (variant === "lockup") {
    return (
      <LogoLockup 
        size={size} 
        className={cn(modeClasses, className)}
      />
    )
  }

  return (
    <LogoMark 
      size={size} 
      className={cn(modeClasses, className)}
    />
  )
}
