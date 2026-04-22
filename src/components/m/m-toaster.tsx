import * as React from "react"

import { Toaster } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import type { ToasterProps } from "sonner"

type MToasterProps = ToasterProps

/**
 * 基于 `ui/sonner` 的统一样式。需在根节点挂载，并在 Next.js 中可选包一层
 * `ThemeProvider`（见 README）。`toast` 从本模块再导出，便于同构导入。
 */
function MToaster({ className, toastOptions, ...props }: MToasterProps) {
  return (
    <Toaster
      className={cn("font-sans", className)}
      toastOptions={{
        ...toastOptions,
        classNames: {
          ...toastOptions?.classNames,
          toast: cn(
            "rounded-m-md border border-m-outline/40 bg-popover text-popover-foreground",
            "shadow-m-1",
            toastOptions?.classNames?.toast,
          ),
          title: cn("text-sm font-medium", toastOptions?.classNames?.title),
          description: cn("text-sm opacity-80", toastOptions?.classNames?.description),
        },
      }}
      {...props}
    />
  )
}

export { MToaster, toast }
export type { MToasterProps }
