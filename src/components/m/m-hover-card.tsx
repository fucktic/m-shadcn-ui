import * as React from "react"

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { cn } from "@/lib/utils"

const MHoverCard = HoverCard
const MHoverCardTrigger = HoverCardTrigger

function MHoverCardContent({
  className,
  ...props
}: React.ComponentProps<typeof HoverCardContent>) {
  return (
    <HoverCardContent
      className={cn(
        "w-80 max-w-[min(20rem,100vw-2rem)] rounded-m-md border-m-outline/40 bg-popover p-4 text-popover-foreground shadow-m-2",
        className,
      )}
      {...props}
    />
  )
}

export { MHoverCard, MHoverCardContent, MHoverCardTrigger }
