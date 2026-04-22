import { ActionsAndFeedbackShowcase } from "./showcase/ActionsAndFeedbackShowcase"
import { ContentAndNavShowcase } from "./showcase/ContentAndNavShowcase"
import { FormsShowcase } from "./showcase/FormsShowcase"
import { OverlaysShowcase } from "./showcase/OverlaysShowcase"

/**
 * 覆盖 `m-shadcn-ui` 包内 `src/components/m` 导出的 M 层组件（含 re-export 的 Select*、
 * Collapsible* 等）。`MToaster` 在 App 根；`MTooltipProvider` 在 App 根。
 */
export function ComponentShowcase() {
  return (
    <div className="flex flex-col gap-16">
      <div>
        <h2 className="text-xl font-medium tracking-tight">全部 M 层组件</h2>
        <p className="text-muted-foreground mt-2 max-w-3xl text-sm leading-relaxed">
          与包 exports 对齐：操作与反馈、表单、弹层、内容与导航四大块。涉及{" "}
          <code className="bg-m-surface-container rounded px-1.5 py-0.5 text-xs">toast</code> 时需根节点{" "}
          <code className="bg-m-surface-container rounded px-1.5 py-0.5 text-xs">MToaster</code>；涉及{" "}
          <code className="bg-m-surface-container rounded px-1.5 py-0.5 text-xs">MTooltip</code> 时需{" "}
          <code className="bg-m-surface-container rounded px-1.5 py-0.5 text-xs">MTooltipProvider</code>
          包裹应用（本示例已在 App 中配置）。
        </p>
      </div>
      <ActionsAndFeedbackShowcase />
      <FormsShowcase />
      <OverlaysShowcase />
      <ContentAndNavShowcase />
    </div>
  )
}
