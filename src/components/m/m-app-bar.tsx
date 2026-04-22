import * as React from "react"

import { cn } from "@/lib/utils"

type MAppBarProps = React.ComponentProps<"header"> & {
  /** 左侧，如 `MIconButton` 或返回 */
  leading?: React.ReactNode
  /** 标题，可为文本或自定义节点 */
  title?: React.ReactNode
  /** 右侧，如操作图标组 */
  trailing?: React.ReactNode
  /** 是否显示底边 */
  border?: boolean
}

/**
 * 顶栏 / 工具条：M3 App bar 布局（标题区 + 前后插槽）
 */
function MAppBar({ className, leading, title, trailing, border = true, children, ...props }: MAppBarProps) {
  return (
    <header
      className={cn(
        "flex h-14 min-h-14 w-full min-w-0 items-center gap-2 px-2 sm:px-4",
        "bg-m-surface/95 text-m-on-surface backdrop-blur",
        border && "border-b border-m-outline/30",
        className,
      )}
      {...props}
    >
      <div className="flex shrink-0 items-center justify-start gap-1">{leading}</div>
      <div className="min-w-0 flex-1 px-1 text-center sm:text-left">
        {title != null ? <div className="truncate text-lg font-medium leading-none tracking-tight">{title}</div> : null}
        {children}
      </div>
      <div className="flex shrink-0 items-center justify-end gap-1">{trailing}</div>
    </header>
  )
}

export { MAppBar }
export type { MAppBarProps }
