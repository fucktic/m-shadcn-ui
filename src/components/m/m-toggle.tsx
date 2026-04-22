import * as React from "react"

import { Toggle, toggleVariants } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"

type MToggleProps = React.ComponentProps<typeof Toggle>

/**
 * 开启态用 `m-primary` 系；与 `MButton` 文本变体协调
 */
function MToggle({ className, ...props }: MToggleProps) {
  return (
    <Toggle
      className={cn(
        "rounded-m-md",
        "data-[state=on]:bg-m-primary-container data-[state=on]:text-m-on-primary-container",
        className,
      )}
      {...props}
    />
  )
}

export { MToggle, toggleVariants }
export type { MToggleProps }
