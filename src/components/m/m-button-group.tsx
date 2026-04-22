import * as React from "react"

import { cn } from "@/lib/utils"

type MButtonGroupMode = "spaced" | "linked"

const modeClass: Record<MButtonGroupMode, string> = {
  spaced: "flex flex-wrap gap-2",
  linked:
    "inline-flex flex-wrap items-stretch [&>button]:rounded-none first:[&>button]:rounded-s-m-md last:[&>button]:rounded-e-m-md [&>button]:border-s-0 first:[&>button]:border-s",
}

type MButtonGroupProps = React.ComponentProps<"div"> & {
  /**
   * `spaced`：M3 常见的一组独立按钮；`linked`：视觉连成一组的扁平按钮
   * （与圆角 MButton 混用时以 `spaced` 为主）
   */
  mode?: MButtonGroupMode
}

/**
 * 按钮组：布局容器，配合多个 `MButton` / `MIconButton` 使用
 */
function MButtonGroup({ className, mode = "spaced", ...props }: MButtonGroupProps) {
  return <div className={cn("min-w-0", modeClass[mode], className)} role="group" {...props} />
}

export { MButtonGroup }
export type { MButtonGroupProps, MButtonGroupMode }
