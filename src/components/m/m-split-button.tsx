import { ChevronDownIcon } from "lucide-react"
import * as React from "react"
import { type VariantProps } from "class-variance-authority"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { MButton, type MButtonKind, type MButtonProps } from "./m-button"

export type MSplitButtonMenuItem = {
  id?: string
  label: React.ReactNode
  onSelect: () => void
  disabled?: boolean
}

type ShadcnSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>
/** 纯图标的 `size` 不适用于分栏布局 */
type SplitSize = Extract<ShadcnSize, "default" | "sm" | "lg">

type MSplitButtonProps = {
  className?: string
  mainClassName?: string
  trailingClassName?: string
  /**
   * 主操作（左侧大段）
   */
  main: React.ReactNode
  m?: MButtonKind
  disabled?: boolean
  /** 与 `MButton` 一致，默认与「标准」主按钮同高 */
  size?: SplitSize
  /** 下拉内条目；至少一条时才有有效菜单 */
  items: MSplitButtonMenuItem[]
} & Pick<
  MButtonProps,
  "form" | "formAction" | "formMethod" | "formNoValidate" | "formTarget" | "name" | "type" | "value"
>

type KindSplit = {
  /** 外容器：单组阴影/圆角/裁剪，对应 M3 整体外形 */
  wrap: string
  /** 左段：取消各 `MButton` 自带阴影，只保留外拱圆角与接缝侧直角 */
  main: string
  /** 右段：箭头位；`border-s` 为两段之间的分隔线 */
  trail: string
}

/**
 * M3 Split button 分组样式：成对圆角、单组海拔、变体化分隔线
 * @see https://m3.material.io/components/split-button/overview
 */
const kindSplit: Record<MButtonKind, KindSplit> = {
  filled: {
    wrap: "inline-flex min-w-0 overflow-hidden rounded-full shadow-m-1",
    main: "!shadow-none rounded-s-full rounded-e-none",
    trail:
      "!shadow-none min-w-11 rounded-s-none rounded-e-full border-0 border-s border-m-on-primary/25 pl-2 pr-2.5",
  },
  tonal: {
    wrap: "inline-flex min-w-0 overflow-hidden rounded-full",
    main: "!shadow-none rounded-s-full rounded-e-none",
    trail:
      "!shadow-none min-w-11 rounded-s-none rounded-e-full border-0 border-s border-m-on-surface/15 pl-2 pr-2.5",
  },
  outlined: {
    wrap: "inline-flex min-w-0 overflow-hidden rounded-2xl",
    main: "!shadow-none rounded-s-2xl rounded-e-none border-r-0",
    trail: "!shadow-none min-w-11 rounded-s-none rounded-e-2xl pl-2 pr-2.5",
  },
  text: {
    wrap: "inline-flex min-w-0 overflow-hidden rounded-2xl",
    main: "!shadow-none rounded-s-2xl rounded-e-none",
    trail:
      "!shadow-none min-w-10 rounded-s-none rounded-e-2xl border-0 border-s border-m-primary/20 pl-1.5 pr-2",
  },
  elevated: {
    wrap: "inline-flex min-w-0 overflow-hidden rounded-full shadow-m-2",
    main: "!shadow-none rounded-s-full rounded-e-none",
    trail:
      "!shadow-none min-w-11 rounded-s-none rounded-e-full border-0 border-s border-m-on-primary/25 pl-2 pr-2.5",
  },
  destructive: {
    wrap: "inline-flex min-w-0 overflow-hidden rounded-full shadow-m-1",
    main: "!shadow-none rounded-s-full rounded-e-none",
    trail:
      "!shadow-none min-w-11 rounded-s-none rounded-e-full border-0 border-s border-white/30 pl-2 pr-2.5",
  },
}

/**
 * 拆分按钮：主操作 + 下拉附属，外形与 M3 split button 对齐（整体圆角/海拔、段间分隔线）
 */
function MSplitButton({
  className,
  mainClassName,
  trailingClassName,
  main,
  m: mKind = "filled",
  items,
  disabled,
  size = "default",
  type = "button",
  ...rest
}: MSplitButtonProps) {
  const s = kindSplit[mKind]

  return (
    <div className={cn("isolate max-w-full", s.wrap, className)} data-slot="m-split-button">
      <MButton
        m={mKind}
        disabled={disabled}
        size={size}
        type={type}
        className={cn("relative z-0", s.main, mainClassName)}
        {...rest}
      >
        {main}
      </MButton>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <MButton
            m={mKind}
            type={type}
            size={size}
            disabled={disabled}
            className={cn("relative z-0 shrink-0", s.trail, trailingClassName)}
            aria-label="更多操作"
            aria-haspopup="menu"
          >
            <ChevronDownIcon className="!size-4" aria-hidden />
          </MButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="border-m-outline/30" align="end" side="bottom" sideOffset={4}>
          {items.map((it) => (
            <DropdownMenuItem
              key={it.id ?? String(it.label)}
              disabled={it.disabled}
              onSelect={() => {
                it.onSelect()
              }}
            >
              {it.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { MSplitButton }
export type { MSplitButtonProps }
