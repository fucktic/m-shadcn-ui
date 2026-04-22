import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

const indicator = cva("shrink-0 text-m-primary", {
  variants: {
    size: {
      sm: "size-4",
      md: "size-6",
      lg: "size-8",
    },
  },
  defaultVariants: { size: "md" },
})

type MLoadingIndicatorProps = Omit<React.ComponentProps<typeof Spinner>, "size"> &
  VariantProps<typeof indicator> & { label?: string }

/**
 * 圆形转圈：封装 `Spinner` 的 M3 向尺寸
 */
function MLoadingIndicator({ className, size = "md", label = "正在加载", ...props }: MLoadingIndicatorProps) {
  return <Spinner className={cn(indicator({ size }), className)} aria-label={label} {...props} />
}

export { MLoadingIndicator, indicator as mLoadingIndicatorVariants }
export type { MLoadingIndicatorProps }
