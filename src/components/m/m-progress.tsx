import * as React from "react"

import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

type MProgressProps = React.ComponentProps<typeof Progress>

/**
 * 更粗的轨道与主色条，贴近 Material 线性指示
 */
function MProgress({ className, value, ...props }: MProgressProps) {
  return (
    <Progress
      value={value}
      className={cn(
        "h-2.5 overflow-hidden rounded-full bg-m-surface-container",
        "[&_[data-slot=progress-indicator]]:rounded-full [&_[data-slot=progress-indicator]]:bg-m-primary",
        className,
      )}
      {...props}
    />
  )
}

export { MProgress }
export type { MProgressProps }
