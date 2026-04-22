import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { Button, type buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ShadcnVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>
type ShadcnSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>

const overlay = cva(
  "pointer-events-none absolute inset-0 transition-[opacity,background-color] duration-200",
  {
    variants: {
      kind: {
        onPrimary:
          "rounded-[inherit] bg-m-on-primary opacity-0 group-hover:opacity-[0.08] group-active:opacity-[0.12] group-focus-visible:opacity-[0.12]",
        onSurface:
          "rounded-[inherit] bg-m-on-surface opacity-0 group-hover:opacity-[0.08] group-active:opacity-[0.12] group-focus-visible:opacity-[0.12]",
        onError:
          "rounded-[inherit] bg-white opacity-0 group-hover:opacity-[0.1] group-active:opacity-[0.12] group-focus-visible:opacity-[0.12]",
      },
    },
  },
)

export const mButtonKinds = [
  "filled",
  "tonal",
  "outlined",
  "text",
  "elevated",
  "destructive",
] as const
export type MButtonKind = (typeof mButtonKinds)[number]

const mToShadcn: Record<
  MButtonKind,
  {
    variant: ShadcnVariant
    extra: string
    layer: VariantProps<typeof overlay>["kind"]
  }
> = {
  filled: {
    variant: "default",
    extra: "rounded-full shadow-m-1",
    layer: "onPrimary",
  },
  tonal: {
    variant: "secondary",
    extra:
      "rounded-full border-0 bg-m-primary-container text-m-on-primary-container",
    layer: "onSurface",
  },
  outlined: {
    variant: "outline",
    extra:
      "rounded-2xl border-[1.5px] border-m-outline bg-m-surface shadow-none",
    layer: "onSurface",
  },
  text: {
    variant: "ghost",
    extra: "rounded-2xl text-m-primary shadow-none",
    layer: "onSurface",
  },
  elevated: {
    variant: "default",
    extra: "rounded-full shadow-m-2",
    layer: "onPrimary",
  },
  destructive: {
    variant: "destructive",
    extra: "rounded-full shadow-m-1",
    layer: "onError",
  },
}

export type MButtonProps = Omit<React.ComponentProps<typeof Button>, "variant" | "asChild"> & {
  /** 默认 `filled` */
  m?: MButtonKind
  size?: ShadcnSize
}

/**
 * 组合 `components/ui/button`，叠加圆角、海拔与状态层
 */
function MButton({ className, m: mKind = "filled", size, children, type = "button", ...rest }: MButtonProps) {
  const { variant, extra, layer } = mToShadcn[mKind]

  return (
    <Button
      type={type}
      variant={variant}
      size={size}
      className={cn(
        "group relative inline-flex min-h-10 overflow-hidden px-5 has-[>svg]:px-4",
        "transition-transform duration-200 will-change-transform",
        "active:scale-[0.98] motion-reduce:transform-none",
        extra,
        className,
      )}
      {...rest}
    >
      <span className={overlay({ kind: layer })} aria-hidden />
      <span className="relative z-[1] inline-flex w-full items-center justify-center gap-2">
        {children}
      </span>
    </Button>
  )
}

export { MButton, overlay as mButtonStateOverlay }
