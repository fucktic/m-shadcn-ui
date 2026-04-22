import * as React from "react"

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { cn } from "@/lib/utils"

const MBreadcrumb = Breadcrumb
const MBreadcrumbEllipsis = BreadcrumbEllipsis
const MBreadcrumbItem = BreadcrumbItem
const MBreadcrumbLink = BreadcrumbLink
const MBreadcrumbPage = BreadcrumbPage

function MBreadcrumbList({ className, ...props }: React.ComponentProps<typeof BreadcrumbList>) {
  return (
    <BreadcrumbList
      className={cn("text-xs sm:text-sm", className)}
      {...props}
    />
  )
}

function MBreadcrumbSeparator({ className, ...props }: React.ComponentProps<typeof BreadcrumbSeparator>) {
  return (
    <BreadcrumbSeparator
      className={cn("text-m-outline/70 [&>svg]:size-3.5", className)}
      {...props}
    />
  )
}

export {
  MBreadcrumb,
  MBreadcrumbEllipsis,
  MBreadcrumbItem,
  MBreadcrumbLink,
  MBreadcrumbList,
  MBreadcrumbPage,
  MBreadcrumbSeparator,
}
