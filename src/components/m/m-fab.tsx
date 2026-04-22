import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type MFabSize = "default" | "small" | "large"

const fabSize: Record<MFabSize, string> = {
  small: "size-10 min-w-10 rounded-2xl p-0",
  default: "size-14 min-w-14 rounded-[1.25rem] p-0",
  large: "size-16 min-w-16 rounded-[1.5rem] p-0",
}

export type MFabProps = Omit<React.ComponentProps<typeof Button>, "size" | "variant" | "asChild"> & {
  size?: MFabSize
}

/**
 * 悬浮操作按钮：基于 `ui/button`
 */
function MFab({ className, size = "default", children, type = "button", ...rest }: MFabProps) {
  return (
    <Button
      type={type}
      variant="default"
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden",
        "transition-transform duration-200 will-change-transform active:scale-[0.96] motion-reduce:transform-none",
        "shadow-m-1",
        fabSize[size],
        className,
      )}
      {...rest}
    >
      <span className="m-state-on-primary" aria-hidden />
      <span className="relative z-[1] flex items-center justify-center [&_svg]:size-6">
        {children}
      </span>
    </Button>
  )
}

export { MFab }
