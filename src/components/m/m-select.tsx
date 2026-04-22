import * as React from "react"

import {
  Select,
  SelectContent as SelectContentPrimitive,
  SelectGroup,
  SelectItem as SelectItemPrimitive,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger as SelectTriggerPrimitive,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

const MSelect = Select

function MSelectTrigger({
  className,
  size,
  ...props
}: React.ComponentProps<typeof SelectTriggerPrimitive>) {
  return (
    <SelectTriggerPrimitive
      size={size}
      className={cn(
        "h-12 w-full min-w-0 rounded-m-md border-m-outline/80 bg-m-surface-container/50",
        "shadow-m-1 hover:bg-m-surface-container/80",
        "focus-visible:border-m-primary focus-visible:shadow-m-focus",
        "data-[placeholder]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  )
}

function MSelectContent({
  className,
  ...props
}: React.ComponentProps<typeof SelectContentPrimitive>) {
  return (
    <SelectContentPrimitive
      className={cn(
        "rounded-m-md border-m-outline/80 bg-popover shadow-m-2",
        className,
      )}
      {...props}
    />
  )
}

function MSelectItem({
  className,
  ...props
}: React.ComponentProps<typeof SelectItemPrimitive>) {
  return (
    <SelectItemPrimitive
      className={cn(
        "min-h-11 cursor-pointer rounded-m-xs py-2 pl-2 pr-8",
        "focus:bg-m-primary-container/50 focus:text-foreground",
        "data-[highlighted]:bg-m-primary-container/50",
        className,
      )}
      {...props}
    />
  )
}

export {
  MSelect,
  MSelectContent,
  MSelectItem,
  MSelectTrigger,
  SelectGroup,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectValue,
}
