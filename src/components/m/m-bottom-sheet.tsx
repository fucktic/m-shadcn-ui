import * as React from "react"

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { cn } from "@/lib/utils"

type MBottomSheetProps = React.ComponentProps<typeof Drawer>

/**
 * 底部动作面板：默认自底部滑入（M3 底部/侧面板在移动端常见形态之一）
 */
function MBottomSheet({ direction = "bottom", ...props }: MBottomSheetProps) {
  return <Drawer data-slot="m-bottom-sheet" direction={direction} {...props} />
}

type MBottomSheetContentProps = React.ComponentProps<typeof DrawerContent>

function MBottomSheetContent({ className, ...props }: MBottomSheetContentProps) {
  return (
    <DrawerContent
      className={cn("border-t border-m-outline/30 bg-m-surface shadow-m-2", className)}
      {...props}
    />
  )
}

const MBottomSheetTrigger = DrawerTrigger
const MBottomSheetHeader = DrawerHeader
const MBottomSheetTitle = DrawerTitle
const MBottomSheetDescription = DrawerDescription
const MBottomSheetFooter = DrawerFooter
const MBottomSheetClose = DrawerClose

export {
  MBottomSheet,
  MBottomSheetClose,
  MBottomSheetContent,
  MBottomSheetDescription,
  MBottomSheetFooter,
  MBottomSheetHeader,
  MBottomSheetTitle,
  MBottomSheetTrigger,
}

export type { MBottomSheetContentProps, MBottomSheetProps }
