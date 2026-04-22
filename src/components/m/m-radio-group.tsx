import * as React from "react"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"

function MRadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroup>) {
  return (
    <RadioGroup
      className={cn("gap-2", className)}
      {...props}
    />
  )
}

function MRadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupItem>) {
  return (
    <RadioGroupItem
      className={cn(
        "size-5 border-m-outline/80 text-m-primary",
        "focus-visible:ring-m-primary/30",
        className,
      )}
      {...props}
    />
  )
}

type MRadioFieldProps = {
  id: string
  label: React.ReactNode
  className?: string
  children: React.ReactNode
}

/**
 * 带标题的单选组容器（子级放 `MRadioItemRow` 或自定义）
 */
function MRadioField({ id, label, className, children }: MRadioFieldProps) {
  return (
    <fieldset
      className={cn("flex w-full min-w-0 flex-col gap-2 border-0 p-0", className)}
    >
      <legend id={id} className="m-field-label mb-0 w-full px-0 text-left">
        {label}
      </legend>
      {children}
    </fieldset>
  )
}

type MRadioItemRowProps = {
  value: string
  id: string
  label: React.ReactNode
  className?: string
}

/**
 * 单选一项：圆形指示 + 文案
 */
function MRadioItemRow({ value, id, label, className }: MRadioItemRowProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <MRadioGroupItem value={value} id={id} />
      <Label htmlFor={id} className="m-field-label cursor-pointer font-normal">
        {label}
      </Label>
    </div>
  )
}

export { MRadioField, MRadioGroup, MRadioGroupItem, MRadioItemRow }
