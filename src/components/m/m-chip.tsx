import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

const chip = cva(
  "inline-flex h-8 max-w-full items-center gap-1.5 rounded-lg border-[1.5px] text-sm font-medium leading-none transition-[background-color,box-shadow,border-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-m-primary/30 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        assist:
          "border-m-outline/60 bg-m-surface-container/80 text-m-on-surface shadow-sm hover:bg-m-surface-container hover:shadow",
        filter:
          "border-m-outline/60 bg-m-surface-container/80 pr-1.5 text-m-on-surface data-[active=true]:border-m-primary/50 data-[active=true]:bg-m-primary/12 data-[active=true]:shadow-sm",
        input: "border-m-outline/60 bg-m-surface-container/80 pl-1.5 pr-2.5 text-m-on-surface",
        suggestion:
          "border-transparent bg-m-primary-container text-m-on-primary-container shadow-sm hover:bg-m-primary-container/90 hover:shadow",
      },
    },
    defaultVariants: { variant: "assist" },
  },
)

type MChipProps = React.ComponentProps<"span"> & VariantProps<typeof chip>

/**
 * 纸片：辅助 / 筛选 / 输入等变体，对应 M3 Chip 典型形态
 */
function MChip({ className, variant, ...props }: MChipProps) {
  return <span className={cn(chip({ variant }), className)} {...props} />
}

function MChipIcon({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("inline-flex shrink-0", className)} {...props} />
}

function MChipLabel({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("min-w-0 truncate px-0.5", className)} {...props} />
}

export { MChip, MChipIcon, MChipLabel, chip as mChipVariants }
export type { MChipProps }
