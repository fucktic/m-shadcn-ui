import * as React from "react"

import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

export type MSwitchProps = React.ComponentProps<typeof Switch> & {
  /** 开关右侧或上下说明 */
  label?: React.ReactNode
  /** label 的 htmlFor；无则包一层不关联 */
  labelId?: string
}

/**
 * 轨道与尺寸贴近 Material；底层 `ui/switch`
 */
function MSwitch({ className, label, labelId, id, ...props }: MSwitchProps) {
  const autoId = React.useId().replace(/:/g, "")
  const controlId = id ?? labelId ?? (label ? `m-switch-${autoId}` : undefined)
  const control = (
    <Switch
      id={controlId}
      className={cn(
        "data-[state=checked]:bg-m-primary data-[state=unchecked]:bg-muted",
        "data-[size=default]:h-7 data-[size=default]:w-12",
        "border-m-outline/30",
        className,
      )}
      {...props}
    />
  )

  if (!label) {
    return control
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <Label
        htmlFor={controlId}
        className="m-field-label cursor-pointer"
      >
        {label}
      </Label>
      {control}
    </div>
  )
}

export { MSwitch }
