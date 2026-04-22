import * as React from "react"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

function MDialogContent({
  className,
  ...props
}: React.ComponentProps<typeof DialogContent>) {
  return (
    <DialogContent
      className={cn(
        "rounded-m-lg border-m-outline/50 bg-m-surface shadow-m-2 sm:max-w-md",
        className,
      )}
      {...props}
    />
  )
}

function MDialogHeader({ className, ...props }: React.ComponentProps<typeof DialogHeader>) {
  return (
    <DialogHeader
      className={cn("border-b border-m-outline/20 pb-4", className)}
      {...props}
    />
  )
}

const MDialog = Dialog
const MDialogTitle = DialogTitle
const MDialogDescription = DialogDescription
const MDialogFooter = DialogFooter
const MDialogTrigger = DialogTrigger
const MDialogClose = DialogClose

export {
  MDialog,
  MDialogClose,
  MDialogContent,
  MDialogDescription,
  MDialogFooter,
  MDialogHeader,
  MDialogTitle,
  MDialogTrigger,
}
