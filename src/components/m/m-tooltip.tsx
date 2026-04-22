import * as React from "react"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const MTooltip = Tooltip
const MTooltipProvider = TooltipProvider
const MTooltipTrigger = TooltipTrigger

function MTooltipContent({
  className,
  ...props
}: React.ComponentProps<typeof TooltipContent>) {
  return (
    <TooltipContent
      className={cn(
        "rounded-m-md border border-m-outline/25 bg-foreground px-3 py-2 text-xs text-balance text-background shadow-m-1",
        "[&_.fill-foreground]:fill-foreground",
        className,
      )}
      {...props}
    />
  )
}

export { MTooltip, MTooltipContent, MTooltipProvider, MTooltipTrigger }
