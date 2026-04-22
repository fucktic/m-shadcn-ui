import * as React from "react"

import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

type MDividerProps = React.ComponentProps<typeof Separator>

/**
 * 分隔线：基于 `ui/separator`，使用 M3 轮廓色
 */
function MDivider({ className, ...props }: MDividerProps) {
  return <Separator className={cn("bg-m-outline/40", className)} {...props} />
}

export { MDivider }
export type { MDividerProps }
