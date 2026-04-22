import * as React from "react"

import { Badge, badgeVariants } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type MBadgeProps = React.ComponentProps<typeof Badge>

/**
 * 略方角、与 `m` 字重一致
 */
function MBadge({ className, ...props }: MBadgeProps) {
  return (
    <Badge
      className={cn("rounded-m-sm text-xs font-medium leading-none", className)}
      {...props}
    />
  )
}

export { MBadge, badgeVariants }
export type { MBadgeProps }
