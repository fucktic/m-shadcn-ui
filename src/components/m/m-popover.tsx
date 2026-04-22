import * as React from "react"

import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

function MPopoverContent({
  className,
  ...props
}: React.ComponentProps<typeof PopoverContent>) {
  return (
    <PopoverContent
      className={cn(
        "w-80 rounded-m-md border-m-outline/50 bg-popover p-4 text-popover-foreground shadow-m-2",
        className,
      )}
      {...props}
    />
  )
}

const MPopover = Popover
const MPopoverTrigger = PopoverTrigger
const MPopoverAnchor = PopoverAnchor
const MPopoverHeader = PopoverHeader
const MPopoverTitle = PopoverTitle
const MPopoverDescription = PopoverDescription

export {
  MPopover,
  MPopoverAnchor,
  MPopoverContent,
  MPopoverDescription,
  MPopoverHeader,
  MPopoverTitle,
  MPopoverTrigger,
}
