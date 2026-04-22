import * as React from "react"

import { cn } from "@/lib/utils"

export type MNavigationBarItem = {
  value: string
  label: React.ReactNode
  icon: React.ReactNode
  disabled?: boolean
}

type MNavigationBarProps = {
  className?: string
  'aria-label'?: string
  items: MNavigationBarItem[]
  value: string
  onValueChange: (v: string) => void
}

/**
 * 底部导航栏：3–5 个目的地，高亮当前项（M3 Navigation bar）
 */
function MNavigationBar({ className, items, value, onValueChange, "aria-label": ariaLabel = "主导航" }: MNavigationBarProps) {
  return (
    <nav
      className={cn(
        "flex w-full min-w-0 items-stretch border-t border-m-outline/30 bg-m-surface/95 pb-[env(safe-area-inset-bottom,0px)]",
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
              "flex min-h-16 flex-1 flex-col items-center justify-center gap-0.5 px-1 text-[0.7rem] font-medium",
              "transition-colors",
              current ? "text-m-primary" : "text-m-on-surface/60 hover:text-m-on-surface",
            )}
            onClick={() => onValueChange(item.value)}
          >
            <span
              className={cn("inline-flex items-center justify-center", current ? "text-m-primary" : "text-m-on-surface/70")}
            >
              {item.icon}
            </span>
            <span className="max-w-full truncate leading-tight">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

export { MNavigationBar }
export type { MNavigationBarProps }
