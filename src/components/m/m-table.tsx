import * as React from "react"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

const MTable = Table
const MTableBody = TableBody
const MTableCaption = TableCaption
const MTableFooter = TableFooter

function MTableHeader({ className, ...props }: React.ComponentProps<typeof TableHeader>) {
  return (
    <TableHeader
      className={cn("bg-m-surface-container/60 [&_tr]:border-m-outline/40", className)}
      {...props}
    />
  )
}

function MTableHead({ className, ...props }: React.ComponentProps<typeof TableHead>) {
  return (
    <TableHead
      className={cn("h-12 px-4 text-xs font-medium uppercase tracking-wide text-muted-foreground", className)}
      {...props}
    />
  )
}

function MTableRow({ className, ...props }: React.ComponentProps<typeof TableRow>) {
  return (
    <TableRow
      className={cn(
        "min-h-12 border-m-outline/30 hover:bg-m-surface-container/40",
        className,
      )}
      {...props}
    />
  )
}

function MTableCell({ className, ...props }: React.ComponentProps<typeof TableCell>) {
  return <TableCell className={cn("px-4 py-3", className)} {...props} />
}

export {
  MTable,
  MTableBody,
  MTableCaption,
  MTableCell,
  MTableFooter,
  MTableHead,
  MTableHeader,
  MTableRow,
}
