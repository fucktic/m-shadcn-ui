import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import type { MFabSize } from "./m-fab"

const extFabSize: Record<MFabSize, string> = {
  small: "min-h-10 gap-1.5 rounded-2xl px-3.5 pl-2.5 text-sm",
  default: "min-h-14 gap-2 rounded-2xl px-5 pl-3.5 text-sm",
  large: "min-h-16 gap-2.5 rounded-3xl px-6 pl-4 text-base",
}

const extFabIcon: Record<MFabSize, string> = {
  small: "[&_svg]:size-5",
  default: "[&_svg]:size-6",
  large: "[&_svg]:size-7",
}

export type MExtendedFabProps = Omit<React.ComponentProps<typeof Button>, "variant" | "size" | "asChild"> & {
  size?: MFabSize
}

/**
 * 扩展悬浮按钮：主图标 + 文案的 FAB，对应 M3 Extended FAB
 */
function MExtendedFab({ className, size = "default", type = "button", children, ...rest }: MExtendedFabProps) {
  return (
    <Button
      type={type}
      variant="default"
      className={cn(
        "group relative inline-flex w-auto items-center justify-center overflow-hidden",
        "shadow-m-1",
        extFabSize[size],
        className,
      )}
      {...rest}
    >
      <span className="m-state-on-primary" aria-hidden />
      <span
        className={cn(
          "relative z-[1] flex items-center justify-center gap-2 [&>svg]:shrink-0",
          extFabIcon[size],
        )}
      >
        {children}
      </span>
    </Button>
  )
}

export { MExtendedFab }
