import { LayoutGrid, Moon, Sparkles, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { MButton, MToaster, MTooltipProvider } from "m-shadcn-ui"

import { ComponentShowcase } from "./ComponentShowcase"
import { GridPage } from "./GridPage"

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <MButton m="outlined" size="icon" type="button" className="size-10" aria-label="主题">
        <span className="size-5" />
      </MButton>
    )
  }

  const isDark = resolvedTheme === "dark"
  return (
    <MButton
      m="outlined"
      type="button"
      size="icon"
      className="size-10"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "切换为浅色" : "切换为深色"}
    >
      {isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </MButton>
  )
}

export default function App() {
  return (
    <MTooltipProvider>
      <div className="min-h-screen bg-m-surface text-foreground">
        <header className="m-prominent-surface border-b border-m-outline/30 shadow-m-1">
          <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <div className="bg-m-primary-container text-m-on-primary-container flex size-9 shrink-0 items-center justify-center rounded-m-md shadow-m-1">
                  <LayoutGrid className="size-5" aria-hidden />
                </div>
                <div>
                  <h1 className="text-base font-medium tracking-tight sm:text-lg">M3 全组件示例</h1>
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    m-shadcn-ui M 层 · 组件总览与宫格布局
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-end gap-2 sm:mt-0">
              <MButton
                m="text"
                type="button"
                className="gap-1.5 text-xs sm:text-sm"
                title="在浏览器中打开 M3 官方站点"
                onClick={() => window.open("https://m3.material.io/", "_blank", "noopener,noreferrer")}
              >
                <Sparkles className="size-4" />
                Material 3
              </MButton>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-5xl space-y-12 px-4 py-6 sm:px-6 sm:py-8">
          <ComponentShowcase />
          <section aria-labelledby="grid-heading">
            <h2 id="grid-heading" className="mb-6 text-lg font-medium tracking-tight">
              宫格布局
            </h2>
            <GridPage />
          </section>
        </main>
      </div>
      <MToaster richColors position="top-center" />
    </MTooltipProvider>
  )
}
