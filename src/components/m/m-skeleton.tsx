import * as React from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

type MSkeletonProps = React.ComponentProps<typeof Skeleton>

function MSkeleton({ className, ...props }: MSkeletonProps) {
  return (
    <Skeleton
      className={cn("rounded-m-md bg-m-surface-container/80", className)}
      {...props}
    />
  )
}

export { MSkeleton }
export type { MSkeletonProps }
