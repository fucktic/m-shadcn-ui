import * as React from "react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { cn } from "@/lib/utils"

type MAlertVariant = "default" | "destructive" | "success" | "warning"

type MAlertProps = Omit<React.ComponentProps<typeof Alert>, "variant"> & {
  variant?: MAlertVariant
}

const mAlertLayout = cn(
  "rounded-3xl px-5 py-4 text-sm",
  "gap-y-1.5",
  "has-[>svg]:grid-cols-[1.5rem_1fr] has-[>svg]:gap-x-4",
  "[&>svg]:!size-6 [&>svg]:shrink-0 [&>svg]:translate-y-0.5",
)

/** 标题与描述同色（foreground）；底 = 状态色透明叠在表面上；边与首子图标 = 状态纯色。成/警绿琥珀见 `m-shadcn.core.css` 的 `--m-state-*`。 */
const mAlertSurface: Record<MAlertVariant, string> = {
  default: cn(
    "border border-m-primary",
    "bg-m-primary/10 dark:bg-m-primary/20",
    "text-foreground",
    "[&>svg]:text-m-primary",
  ),
  destructive: cn(
    "border border-destructive",
    "bg-destructive/10 dark:bg-destructive/18",
    "text-foreground",
    "[&>svg]:text-destructive",
  ),
  success: cn(
    "border border-m-state-success",
    "bg-m-state-success/10 dark:bg-m-state-success/20",
    "text-foreground",
    "[&>svg]:text-m-state-success",
  ),
  warning: cn(
    "border border-m-state-warning",
    "bg-m-state-warning/10 dark:bg-m-state-warning/20",
    "text-foreground",
    "[&>svg]:text-m-state-warning",
  ),
}

function MAlert({ className, variant = "default", ...props }: MAlertProps) {
  return (
    <Alert
      variant={variant}
      className={cn(mAlertLayout, mAlertSurface[variant], className)}
      {...props}
    />
  )
}

function MAlertTitle({ className, ...props }: React.ComponentProps<typeof AlertTitle>) {
  return (
    <AlertTitle
      className={cn(
        "text-base! font-semibold leading-snug tracking-tight text-foreground!",
        className,
      )}
      {...props}
    />
  )
}

function MAlertDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDescription>) {
  return (
    <AlertDescription
      className={cn(
        "text-foreground! text-sm font-normal leading-relaxed [&_p]:mt-0!",
        className,
      )}
      {...props}
    />
  )
}

export { MAlert, MAlertDescription, MAlertTitle }
export type { MAlertProps }
