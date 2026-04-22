import * as React from "react"

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

type SheetContentProps = React.ComponentProps<typeof SheetContent> & {
  side?: "top" | "right" | "bottom" | "left"
}

function MSheetContent({ className, side = "right", ...props }: SheetContentProps) {
  return (
    <SheetContent
      side={side}
      className={cn(
        "border-m-outline/30 bg-m-surface shadow-m-2",
        side === "bottom" && "rounded-t-m-lg",
        side === "top" && "rounded-b-m-lg",
        (side === "left" || side === "right") && "sm:max-w-sm",
        className,
      )}
      {...props}
    />
  )
}

const MSheet = Sheet
const MSheetHeader = SheetHeader
const MSheetTitle = SheetTitle
const MSheetDescription = SheetDescription
const MSheetFooter = SheetFooter
const MSheetTrigger = SheetTrigger
const MSheetClose = SheetClose

export {
  MSheet,
  MSheetClose,
  MSheetContent,
  MSheetDescription,
  MSheetFooter,
  MSheetHeader,
  MSheetTitle,
  MSheetTrigger,
}
