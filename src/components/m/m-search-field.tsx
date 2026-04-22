import { SearchIcon } from "lucide-react"
import * as React from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export type MSearchFieldProps = {
  id: string
  label?: React.ReactNode
  hint?: React.ReactNode
  error?: React.ReactNode
  className?: string
  inputClassName?: string
} & Omit<React.ComponentProps<"input">, "id" | "type">

/**
 * 搜索栏：前置搜索图标，圆角容器，对应 M3 Search bar
 */
function MSearchField({
  id,
  label,
  hint,
  error,
  className,
  inputClassName,
  disabled,
  placeholder = "搜索",
  ...inputProps
}: MSearchFieldProps) {
  const invalid = Boolean(error)
  return (
    <div className={cn("group relative flex w-full min-w-0 flex-col gap-2", className)}>
      {label != null ? (
        <Label htmlFor={id} className="m-field-label">
          {label}
        </Label>
      ) : null}
      <div
        className={cn(
          "m-text-field-chrome flex min-h-12 items-center gap-2 rounded-full px-3",
          invalid && "border-destructive",
          disabled && "opacity-60",
        )}
      >
        <SearchIcon className="size-5 shrink-0 text-m-on-surface/50" aria-hidden />
        <Input
          id={id}
          type="search"
          disabled={disabled}
          aria-invalid={invalid}
          placeholder={placeholder}
          className={cn(
            "h-10 flex-1 rounded-full border-0 bg-transparent py-0 shadow-none",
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

export { MSearchField }
