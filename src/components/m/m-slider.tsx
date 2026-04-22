import * as React from "react"

import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

export type MSliderProps = React.ComponentProps<typeof Slider>

/**
 * 更粗的轨道与拇指，贴近 Material slider
 */
function MSlider({ className, ...props }: MSliderProps) {
  return (
    <Slider
      className={cn(
        "py-3",
        "[&_[data-slot=slider-track]]:h-2 [&_[data-slot=slider-track]]:rounded-full",
        "[&_[data-slot=slider-range]]:bg-m-primary",
        "[&_[data-slot=slider-thumb]]:size-5 [&_[data-slot=slider-thumb]]:border-m-primary [&_[data-slot=slider-thumb]]:bg-m-surface [&_[data-slot=slider-thumb]]:shadow-m-1",
        className,
      )}
      {...props}
    />
  )
}

export { MSlider }
