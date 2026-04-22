import * as React from "react"

import { cn } from "@/lib/utils"

export type MNavigationRailItem = {
  value: string
  label: React.ReactNode
  icon: React.ReactNode
  disabled?: boolean
}

type MNavigationRailProps = {
  className?: string
  'aria-label'?: string
  items: MNavigationRailItem[]
  value: string
  onValueChange: (v: string) => void
}

/**
 * 侧边导航轨：固定窄栏 + 图标标签（M3 Navigation rail 简化版）
 */
function MNavigationRail({
  className,
  items,
  value,
  onValueChange,
  "aria-label": ariaLabel = "侧栏导航",
}: MNavigationRailProps) {
  return (
    <nav
      className={cn(
        "flex w-[4.5rem] shrink-0 flex-col items-stretch border-e border-m-outline/30 bg-m-surface/95 py-2",
        "backdrop-blur",
        className,
      )}
      role="tablist"
      aria-label={ariaLabel}
    >
      {items.map((item) => {
        const current = value === item.value
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            disabled={item.disabled}
            aria-selected={current}
            className={cn(
              "flex min-h-14 flex-col items-center justify-center gap-0.5 px-1.5 text-[0.65rem] font-medium leading-tight",
              "transition-colors",
              current
                ? "text-m-primary"
                : "text-m-on-surface/60 hover:bg-m-surface-container/50 hover:text-m-on-surface",
            )}
            onClick={() => onValueChange(item.value)}
          >
            <span
              className={cn(
                "inline-flex min-h-8 min-w-8 items-center justify-center rounded-full p-0.5",
                current && "bg-m-primary/10",
              )}
            >
              {item.icon}
            </span>
            <span className="w-full max-w-[3.4rem] break-words text-center leading-snug">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

export { MNavigationRail }
export type { MNavigationRailProps }
