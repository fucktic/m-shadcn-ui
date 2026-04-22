import * as React from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

const MTabs = Tabs
const MTabsContent = TabsContent

function MTabsList({
  className,
  variant = "line",
  ...props
}: React.ComponentProps<typeof TabsList>) {
  return (
    <TabsList
      variant={variant}
      className={cn(
        "h-12 w-full justify-start bg-transparent p-0",
        variant === "line" && "border-b border-m-outline/30",
        className,
      )}
      {...props}
    />
  )
}

function MTabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsTrigger>) {
  return (
    <TabsTrigger
      className={cn(
        "relative rounded-none px-4 py-2 text-sm font-medium",
        "text-muted-foreground data-[state=active]:bg-transparent",
        "data-[state=active]:text-m-primary",
        "after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-m-primary after:opacity-0",
        "data-[state=active]:after:opacity-100",
        className,
      )}
      {...props}
    />
  )
}

export { MTabs, MTabsContent, MTabsList, MTabsTrigger }
