import * as React from "react"

import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

type MListProps = React.ComponentProps<typeof ScrollArea>

/**
 * 基于 `ScrollArea` 的列表容器，带圆角与边框
 */
function MList({ className, children, ...props }: MListProps) {
  return (
    <ScrollArea
      className={cn("max-h-[min(70vh,28rem)] rounded-m-md border border-m-outline/30", className)}
      {...props}
    >
      <div className="flex flex-col p-1">{children}</div>
    </ScrollArea>
  )
}

type MListItemProps = React.ComponentProps<"div"> & {
  /** 非最后一项时显示底部分隔线 */
  showSeparator?: boolean
}

function MListItem({ className, showSeparator, children, ...props }: MListItemProps) {
  return (
    <>
      <div
        className={cn(
          "m-list-item-surface flex min-h-12 items-center gap-3 px-3 py-2",
          "text-m-on-surface",
          className,
        )}
        {...props}
      >
        {children}
      </div>
      {showSeparator ? <Separator className="my-0.5 bg-m-outline/30" /> : null}
    </>
  )
}

const MSeparator = Separator

export { MList, MListItem, MSeparator }
