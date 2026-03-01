import * as React from "react"
import { cn } from "@/lib/utils"

export interface LogoProps extends React.ComponentProps<"svg"> {
  size?: number | string
}

export function LogoMark({ className, size = 32, ...props }: Readonly<LogoProps>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="currentColor"
      className={cn("text-primary", className)}
      {...props}
    >
      {/* T Shape */}
      <path d="M10 20 H 55 V 32 H 40 V 80 H 28 V 32 H 10 Z" />
      
      {/* S Shape - geometric block style */}
      <path d="M60 20 H 95 V 32 H 72 V 44 H 95 V 80 H 60 V 68 H 83 V 56 H 60 Z" />
    </svg>
  )
}
