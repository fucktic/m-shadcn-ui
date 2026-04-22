import * as React from "react"

import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

export type MTextareaProps = {
  id: string
  label: React.ReactNode
  hint?: React.ReactNode
  error?: React.ReactNode
  className?: string
  textareaClassName?: string
} & Omit<React.ComponentProps<"textarea">, "id">

/**
 * 多行文本场：与 `MTextField` 共享 `m-text-field-chrome`
 */
function MTextarea({
  id,
  label,
  hint,
  error,
  className,
  textareaClassName,
  disabled,
  ...textareaProps
}: MTextareaProps) {
  const invalid = Boolean(error)
  return (
    <div
      className={cn(
        "group relative flex w-full min-w-0 flex-col gap-2",
        className,
      )}
    >
      <Label htmlFor={id} className="m-field-label">
        {label}
      </Label>
      <div
        className={cn(
          "m-text-field-chrome",
          invalid && "border-destructive",
          disabled && "opacity-60",
        )}
      >
        <Textarea
          id={id}
          disabled={disabled}
          aria-invalid={invalid}
          className={cn(
            "min-h-24 resize-y rounded-m-md border-0 bg-transparent px-3 py-3 shadow-none",
            "focus-visible:ring-0",
            textareaClassName,
          )}
          {...textareaProps}
        />
      </div>
      {error ? (
        <p className="text-destructive text-sm" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-muted-foreground text-sm">{hint}</p>
      ) : null}
    </div>
  )
}

export { MTextarea }
