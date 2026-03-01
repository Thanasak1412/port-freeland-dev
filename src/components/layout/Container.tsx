import * as React from "react"
import { cn } from "@/lib/utils"

export function Container({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("container px-4 md:px-6 lg:px-8 mx-auto max-w-7xl", className)}
      {...props}
    >
      {children}
    </div>
  )
}
