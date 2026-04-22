import * as React from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

type MToggleGroupProps = React.ComponentProps<typeof ToggleGroup>

function MToggleGroup({ className, ...props }: MToggleGroupProps) {
  return (
    <ToggleGroup
      className={cn(
        "inline-flex gap-0 rounded-m-md border border-m-outline/30 bg-m-surface-container/40 p-0.5",
        className,
      )}
      {...props}
    />
  )
}

type MToggleGroupItemProps = React.ComponentProps<typeof ToggleGroupItem>

function MToggleGroupItem({ className, ...props }: MToggleGroupItemProps) {
  return (
    <ToggleGroupItem
      className={cn(
        "data-[state=on]:bg-m-primary/15 data-[state=on]:text-foreground",
        "first:rounded-l-m-sm last:rounded-r-m-sm",
        className,
      )}
      {...props}
    />
  )
}

export { MToggleGroup, MToggleGroupItem }
export type { MToggleGroupItemProps, MToggleGroupProps }
