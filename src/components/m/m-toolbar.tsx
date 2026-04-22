import * as React from "react"

import { cn } from "@/lib/utils"

export type MToolbarPlacement = "top" | "bottom" | "inline"

type MToolbarProps = React.ComponentProps<"div"> & {
  /**
   * `top` / `bottom`：全宽条并带顶/底边；`inline`：无全宽边，用于卡片/局部内
   */
  placement?: MToolbarPlacement
}

/**
 * 工具条：常用操作横排，对应 M3 Toolbar 的简化布局壳
 */
function MToolbar({
  className,
  placement = "inline",
  children,
  ...props
}: MToolbarProps) {
  return (
    <div
      role="toolbar"
      className={cn(
        "flex min-h-12 w-full min-w-0 flex-wrap items-center gap-2 px-2 py-1.5 sm:px-3",
        "bg-m-surface/95 text-m-on-surface",
        placement === "top" && "border-b border-m-outline/30",
        placement === "bottom" && "border-t border-m-outline/30",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { MToolbar }
export type { MToolbarProps }
