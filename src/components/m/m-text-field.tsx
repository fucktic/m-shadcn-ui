import * as React from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export type MTextFieldProps = {
  id: string
  label: React.ReactNode
  hint?: React.ReactNode
  error?: React.ReactNode
  className?: string
  inputClassName?: string
} & Omit<React.ComponentProps<"input">, "id">

/**
 * 文本场：状态层在容器上，底层仍用 `ui/input`
 */
function MTextField({ id, label, hint, error, className, inputClassName, disabled, ...inputProps }: MTextFieldProps) {
  const invalid = Boolean(error)
  return (
    <div
      className={cn(
        "group relative flex w-full min-w-0 flex-col gap-2",
        className,
      )}
    >
      <Label
        htmlFor={id}
        className="m-field-label"
      >
        {label}
      </Label>
      <div
        className={cn(
          "m-text-field-chrome",
          invalid && "border-destructive",
          disabled && "opacity-60",
        )}
      >
        <Input
          id={id}
          disabled={disabled}
          aria-invalid={invalid}
          className={cn(
            "h-12 rounded-m-md border-0 bg-transparent shadow-none",
            "focus-visible:ring-0",
            inputClassName,
          )}
          {...inputProps}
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

export { MTextField }
