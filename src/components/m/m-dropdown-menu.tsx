import * as React from "react"

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

function MDropdownMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      className={cn(
        "min-w-44 rounded-m-md border-m-outline/50 bg-popover p-1 shadow-m-2",
        className,
      )}
      {...props}
    />
  )
}

function MDropdownMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuItem>) {
  return (
    <DropdownMenuItem
      className={cn(
        "min-h-10 cursor-pointer gap-2 rounded-m-xs",
        "focus:bg-m-primary-container/40",
        className,
      )}
      {...props}
    />
  )
}

function MDropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuSubContent>) {
  return (
    <DropdownMenuSubContent
      className={cn("rounded-m-md border-m-outline/50 shadow-m-2", className)}
      {...props}
    />
  )
}

const MDropdownMenu = DropdownMenu
const MDropdownMenuTrigger = DropdownMenuTrigger
const MDropdownMenuCheckboxItem = DropdownMenuCheckboxItem
const MDropdownMenuGroup = DropdownMenuGroup
const MDropdownMenuLabel = DropdownMenuLabel
const MDropdownMenuPortal = DropdownMenuPortal
const MDropdownMenuRadioGroup = DropdownMenuRadioGroup
const MDropdownMenuRadioItem = DropdownMenuRadioItem
const MDropdownMenuSeparator = DropdownMenuSeparator
const MDropdownMenuShortcut = DropdownMenuShortcut
const MDropdownMenuSub = DropdownMenuSub
const MDropdownMenuSubTrigger = DropdownMenuSubTrigger

export {
  MDropdownMenu,
  MDropdownMenuCheckboxItem,
  MDropdownMenuContent,
  MDropdownMenuGroup,
  MDropdownMenuItem,
  MDropdownMenuLabel,
  MDropdownMenuPortal,
  MDropdownMenuRadioGroup,
  MDropdownMenuRadioItem,
  MDropdownMenuSeparator,
  MDropdownMenuShortcut,
  MDropdownMenuSub,
  MDropdownMenuSubContent,
  MDropdownMenuSubTrigger,
  MDropdownMenuTrigger,
}
