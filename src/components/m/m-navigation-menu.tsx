import * as React from "react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"

const MNavigationMenu = NavigationMenu

function MNavigationMenuList({ className, ...props }: React.ComponentProps<typeof NavigationMenuList>) {
  return <NavigationMenuList className={cn("gap-0.5", className)} {...props} />
}

function MNavigationMenuTrigger({ className, ...props }: React.ComponentProps<typeof NavigationMenuTrigger>) {
  return (
    <NavigationMenuTrigger
      className={cn(
        "h-9 rounded-full border border-m-outline/30 bg-m-surface-container/50 px-3 text-m-on-surface",
        "data-[state=open]:bg-m-primary/12 data-[state=open]:text-m-on-surface",
        "hover:bg-m-surface-container focus-visible:ring-2 focus-visible:ring-m-primary/30",
        className,
      )}
      {...props}
    />
  )
}

function MNavigationMenuContent({ className, ...props }: React.ComponentProps<typeof NavigationMenuContent>) {
  return (
    <NavigationMenuContent
      className={cn(
        "rounded-m-md border-m-outline/50 bg-m-surface p-1.5 text-m-on-surface shadow-m-2",
        className,
      )}
      {...props}
    />
  )
}

function MNavigationMenuLink({ className, ...props }: React.ComponentProps<typeof NavigationMenuLink>) {
  return (
    <NavigationMenuLink
      className={cn(
        "min-h-10 cursor-pointer gap-2 rounded-m-xs p-2.5",
        "hover:bg-m-primary-container/30 focus:bg-m-primary-container/40",
        "data-[active=true]:bg-m-primary/10",
        className,
      )}
      {...props}
    />
  )
}

function MNavigationMenuViewport({ className, ...props }: React.ComponentProps<typeof NavigationMenuViewport>) {
  return (
    <NavigationMenuViewport
      className={cn("border-m-outline/50 bg-m-surface text-m-on-surface shadow-m-2", className)}
      {...props}
    />
  )
}

const MNavigationMenuItem = NavigationMenuItem
const MNavigationMenuIndicator = NavigationMenuIndicator

export {
  MNavigationMenu,
  MNavigationMenuContent,
  MNavigationMenuIndicator,
  MNavigationMenuItem,
  MNavigationMenuLink,
  MNavigationMenuList,
  MNavigationMenuTrigger,
  MNavigationMenuViewport,
}
export { navigationMenuTriggerStyle as mNavigationMenuTriggerStyle } from "@/components/ui/navigation-menu"
