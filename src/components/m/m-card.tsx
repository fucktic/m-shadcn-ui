import * as React from "react"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

type CardProps = React.ComponentProps<typeof Card>

type MCardProps = CardProps & {
  /** 海拔层级（视觉近似） */
  elevation?: 0 | 1 | 2
}

const elevationMap: Record<NonNullable<MCardProps["elevation"]>, string> = {
  0: "shadow-none",
  1: "shadow-m-1",
  2: "shadow-m-2",
}

function MCard({ className, elevation = 1, ...props }: MCardProps) {
  return (
    <Card
      className={cn(
        "gap-0 rounded-2xl border border-m-outline/30 bg-m-surface py-0",
        "text-m-on-surface",
        elevationMap[elevation],
        className,
      )}
      {...props}
    />
  )
}

type SectionProps = React.ComponentProps<"div">

function MCardHeader({ className, ...props }: SectionProps) {
  return (
    <CardHeader
      className={cn("border-b border-m-outline/30 pt-6 pb-4", className)}
      {...props}
    />
  )
}

function MCardTitle({ className, ...props }: React.ComponentProps<typeof CardTitle>) {
  return <CardTitle className={cn("text-base font-medium tracking-tight", className)} {...props} />
}

function MCardDescription({ className, ...props }: React.ComponentProps<typeof CardDescription>) {
  return <CardDescription className={cn("text-sm", className)} {...props} />
}

function MCardContent({ className, ...props }: SectionProps) {
  return <CardContent className={cn("py-6", className)} {...props} />
}

function MCardFooter({ className, ...props }: SectionProps) {
  return (
    <CardFooter
      className={cn("border-t border-m-outline/30 py-4", className)}
      {...props}
    />
  )
}

const MCardAction = CardAction

export {
  MCard,
  MCardAction,
  MCardContent,
  MCardDescription,
  MCardFooter,
  MCardHeader,
  MCardTitle,
}
