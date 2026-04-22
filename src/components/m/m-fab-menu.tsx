import * as React from "react"

import { cn } from "@/lib/utils"

type MFabMenuContext = {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const FabMenuContext = React.createContext<MFabMenuContext | null>(null)

function useFabMenu() {
  const c = React.useContext(FabMenuContext)
  if (!c) throw new Error("MFabMenuAction 与 MFabMenuTrigger 需放在 MFabMenu 内使用")
  return c
}

type MFabMenuProps = {
  className?: string
  children: React.ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

/**
 * 悬浮操作菜单：主按钮 + 向上展开的次要操作（M3 Speed dial 简化版）
 */
function MFabMenu({ className, children, open: controlled, defaultOpen, onOpenChange }: MFabMenuProps) {
  const [u, su] = React.useState(Boolean(defaultOpen))
  const open = controlled !== undefined ? controlled : u
  const setOpen = React.useCallback(
    (v: boolean | ((p: boolean) => boolean)) => {
      const current = controlled !== undefined ? controlled : u
      const next = typeof v === "function" ? (v as (p: boolean) => boolean)(current) : v
      onOpenChange?.(next)
      if (controlled === undefined) su(next)
    },
    [controlled, onOpenChange, u],
  )
  const value = React.useMemo(() => ({ open, setOpen }), [open, setOpen])

  return (
    <FabMenuContext.Provider value={value}>
      <div className={cn("relative inline-flex flex-col items-end gap-0", className)}>{children}</div>
    </FabMenuContext.Provider>
  )
}

type MFabMenuTriggerProps = { className?: string; children: React.ReactNode; asChild?: boolean }

function MFabMenuTrigger({ className, children, asChild }: MFabMenuTriggerProps) {
  const { setOpen, open } = useFabMenu()
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      onClick: (e: React.MouseEvent) => {
        ;(children as React.ReactElement<{ onClick?: (e: React.MouseEvent) => void }>).props.onClick?.(e)
        setOpen(!open)
      },
      "aria-expanded": open,
    } as never)
  }
  return (
    <div className={cn(className)}>
      <button type="button" className="inline-flex" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {children}
      </button>
    </div>
  )
}

type MFabMenuContentProps = { className?: string; children: React.ReactNode }

function MFabMenuContent({ className, children }: MFabMenuContentProps) {
  const { open } = useFabMenu()
  if (!open) return null
  return (
    <ul
      className={cn("absolute bottom-full right-0 z-10 mb-2 flex w-max min-w-0 flex-col items-end gap-2", className)}
      role="menu"
    >
      {children}
    </ul>
  )
}

type MFabMenuActionProps = { className?: string; children: React.ReactNode; onSelect?: () => void }

/**
 * 子操作行：内部会关闭菜单
 */
function MFabMenuAction({ className, children, onSelect }: MFabMenuActionProps) {
  const { setOpen } = useFabMenu()
  return (
    <li className="list-none" role="none">
      <div
        className={cn(
          "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-m-primary/30",
          className,
        )}
        role="menuitem"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            onSelect?.()
            setOpen(false)
          }
        }}
        onClick={() => {
          onSelect?.()
          setOpen(false)
        }}
      >
        {children}
      </div>
    </li>
  )
}

export { MFabMenu, MFabMenuAction, MFabMenuContent, MFabMenuTrigger }
