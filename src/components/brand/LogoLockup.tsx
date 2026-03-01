import * as React from "react"
import { cn } from "@/lib/utils"
import { LogoMark } from "./LogoMark"

export interface LogoLockupProps extends React.ComponentProps<"div"> {
  size?: number | string
  logoClassName?: string
}

export function LogoLockup({ className, size = 32, logoClassName, ...props }: Readonly<LogoLockupProps>) {
  return (
    <div className={cn("flex items-center gap-3 font-bold text-foreground", className)} {...props}>
      <LogoMark size={size} className={logoClassName} />
      <span className="text-xl tracking-tight leading-none">
        Thanasak Srisaeng
      </span>
    </div>
  )
}
