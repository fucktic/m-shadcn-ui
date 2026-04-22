import * as React from "react"

import { cn } from "@/lib/utils"

const sizes = { sm: 32, md: 40, lg: 48 } as const
export type MCircularProgressSize = keyof typeof sizes

const stroke = 3

type MCircularProgressProps = {
  className?: string
  /** 0–100 确定进度 */
  value: number
  size?: MCircularProgressSize
  "aria-label"?: string
} & Omit<React.ComponentProps<"div">, "children">

/**
 * 环形**确定**进度；不确定时用 `MLoadingIndicator`
 */
function MCircularProgress({
  className,
  value,
  size = "md",
  "aria-label": ariaLabel = "进度",
  ...props
}: MCircularProgressProps) {
  const d = sizes[size]
  const r = (d - stroke) / 2
  const c = 2 * Math.PI * r
  const p = Math.min(100, Math.max(0, value))
  const offset = c * (1 - p / 100)

  return (
    <div
      className={cn("relative inline-flex shrink-0", className)}
      style={{ width: d, height: d }}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={p}
      {...props}
    >
      <svg className="size-full -rotate-90" viewBox={`0 0 ${d} ${d}`} aria-hidden>
        <circle
          className="text-m-surface-container"
          cx={d / 2}
          cy={d / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
        />
        <circle
          className="text-m-primary"
          cx={d / 2}
          cy={d / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
    </div>
  )
}

export { MCircularProgress }
export type { MCircularProgressProps }
