import * as React from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

const MAccordion = Accordion

function MAccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionItem>) {
  return (
    <AccordionItem
      className={cn("border-b border-m-outline/30 last:border-b-0", className)}
      {...props}
    />
  )
}

function MAccordionTrigger({
  className,
  ...props
}: React.ComponentProps<typeof AccordionTrigger>) {
  return (
    <AccordionTrigger
      className={cn("rounded-m-md py-3 hover:no-underline", className)}
      {...props}
    />
  )
}

function MAccordionContent({ className, ...props }: React.ComponentProps<typeof AccordionContent>) {
  return (
    <AccordionContent
      className={cn("text-foreground/90", className)}
      {...props}
    />
  )
}

export { MAccordion, MAccordionContent, MAccordionItem, MAccordionTrigger }
