import * as React from "react"

import {
  MSheet,
  MSheetClose,
  MSheetContent,
  MSheetDescription,
  MSheetFooter,
  MSheetHeader,
  MSheetTitle,
  MSheetTrigger,
} from "./m-sheet"
import { cn } from "@/lib/utils"

type MNavigationDrawerContentProps = React.ComponentProps<typeof MSheetContent> & {
  side?: "left" | "right"
}

/**
 * 自左（或右）缘滑入的导航抽屉，基于 `MSheet` / Radix Dialog
 */
function MNavigationDrawerContent({ className, side = "left", ...props }: MNavigationDrawerContentProps) {
  return (
    <MSheetContent
      side={side}
      className={cn(
        "flex w-full max-w-[min(100%,20rem)] flex-col gap-0 p-0 sm:max-w-sm",
        "border-m-outline/30",
        className,
      )}
      {...props}
    />
  )
}

const MNavigationDrawer = MSheet
const MNavigationDrawerTrigger = MSheetTrigger
const MNavigationDrawerHeader = MSheetHeader
const MNavigationDrawerTitle = MSheetTitle
const MNavigationDrawerDescription = MSheetDescription
const MNavigationDrawerFooter = MSheetFooter
const MNavigationDrawerClose = MSheetClose

export {
  MNavigationDrawer,
  MNavigationDrawerClose,
  MNavigationDrawerContent,
  MNavigationDrawerDescription,
  MNavigationDrawerFooter,
  MNavigationDrawerHeader,
  MNavigationDrawerTitle,
  MNavigationDrawerTrigger,
}
export type { MNavigationDrawerContentProps }
