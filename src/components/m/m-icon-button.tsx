import * as React from "react"

import { MButton, type MButtonKind, type MButtonProps } from "./m-button"
import { cn } from "@/lib/utils"

export type MIconButtonSize = "sm" | "md" | "lg"

const sizeMap: Record<MIconButtonSize, string> = {
  sm: "size-8 min-w-8 rounded-full p-0 [&>span.relative]:!gap-0",
  md: "size-10 min-w-10 min-h-10 rounded-full p-0 [&>span.relative]:!gap-0",
  lg: "size-12 min-w-12 min-h-12 rounded-full p-0 [&>span.relative]:!gap-0",
}

const iconMap: Record<MIconButtonSize, string> = {
  sm: "[&_svg]:size-5",
  md: "[&_svg]:size-6",
  lg: "[&_svg]:size-7",
}

export type MIconButtonProps = Omit<MButtonProps, "m"> & {
  m?: MButtonKind
  /** 默认 `md`（40dp 量级） */
  iconSize?: MIconButtonSize
}

/**
 * 图标按钮：圆形/方形触控目标，与 M3 Icon button 对齐
 */
function MIconButton({
  className,
  m: mKind = "tonal",
  iconSize = "md",
  children,
  ...rest
}: MIconButtonProps) {
  return (
    <MButton
      m={mKind}
      className={cn(
        "!inline-flex !min-h-0 shrink-0 items-center justify-center !px-0",
        sizeMap[iconSize],
        iconMap[iconSize],
        className,
      )}
      {...rest}
    >
      {children}
    </MButton>
  )
}

export { MIconButton }
