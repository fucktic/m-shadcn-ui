import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export type MCheckboxProps = React.ComponentProps<typeof Checkbox> & {
  label?: React.ReactNode
  labelClassName?: string
}

/**
 * 可选带标签行；`ui/checkbox` 的圆角用 `m` 圆角加强
 */
function MCheckbox({ className, label, id, labelClassName, ...props }: MCheckboxProps) {
  const autoId = React.useId().replace(/:/g, "")
  const fieldId = id ?? (label ? `m-cb-${autoId}` : undefined)
  const box = (
    <Checkbox
      id={fieldId}
      className={cn(
        "size-5 rounded-m-xs border-m-outline/80 data-[state=checked]:bg-m-primary",
        className,
      )}
      {...props}
    />
  )

  if (!label) {
    return box
  }

  return (
    <div className="flex items-start gap-3">
      {box}
      <Label
        htmlFor={fieldId}
        className={cn("m-field-label cursor-pointer font-normal", labelClassName)}
      >
        {label}
      </Label>
    </div>
  )
}

export { MCheckbox }
