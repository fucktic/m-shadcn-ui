import * as React from "react"

import { cn } from "@/lib/utils"

type MCarouselProps = React.ComponentProps<"div"> & { 'aria-label'?: string }

/**
 * 横向滚动 + snap 的轮播容器，无 Embla 依赖
 */
function MCarousel({ className, 'aria-label': ariaLabel, ...props }: MCarouselProps) {
  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel ?? "轮播"}
      className={cn(
        "flex snap-x snap-mandatory flex-nowrap gap-3 overflow-x-auto scroll-smooth pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
      tabIndex={0}
      {...props}
    />
  )
}

type MCarouselItemProps = React.ComponentProps<"div"> & { 'aria-label'?: string }

function MCarouselItem({ className, 'aria-label': ariaLabel, ...props }: MCarouselItemProps) {
  return (
    <div
      className={cn("min-w-0 flex-[0_0_80%] snap-center first:pl-0 last:pr-0 sm:flex-[0_0_60%]", className)}
      aria-roledescription="slide"
      aria-label={ariaLabel}
      {...props}
    />
  )
}

export { MCarousel, MCarouselItem }
export type { MCarouselItemProps, MCarouselProps }
