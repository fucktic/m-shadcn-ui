import {
  MBadge,
  MButton,
  MCard,
  MCardContent,
  MCardDescription,
  MCardFooter,
  MCardHeader,
  MCardTitle,
} from "m-shadcn-ui"

const items = [
  {
    title: "表面与海拔",
    description: "使用 elevation 与圆角贴近 M3 卡片层级。",
    tag: "容器",
    elevation: 1 as const,
  },
  {
    title: "主色与强调",
    description: "Primary 与 Container 色用于按钮与标签。",
    tag: "色彩",
    elevation: 2 as const,
  },
  {
    title: "响应式宫格",
    description: "CSS Grid 随断点变化列数，无需单独宫格组件。",
    tag: "布局",
    elevation: 1 as const,
  },
  {
    title: "大纲与分隔",
    description: "边框与 outline 使用 m-outline 语义。",
    tag: "轮廓",
    elevation: 1 as const,
  },
  {
    title: "填充与留白",
    description: "gap-4 与 padding 形成 8dp 网格感。",
    tag: "间距",
    elevation: 2 as const,
  },
  {
    title: "暗色主题",
    description: "顶栏主题切换后卡片与表面同步。",
    tag: "主题",
    elevation: 1 as const,
  },
] as const

/**
 * 宫格布局示例：响应式 grid + MCard（本库不导出 MGrid，由布局类名组合即可）
 */
export function GridPage() {
  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      role="list"
    >
      {items.map((item) => (
        <MCard
          key={item.title}
          elevation={item.elevation}
          className="flex flex-col"
          role="listitem"
        >
          <MCardHeader>
            <div className="flex items-start justify-between gap-2">
              <MCardTitle>{item.title}</MCardTitle>
              <MBadge variant="secondary" className="shrink-0">
                {item.tag}
              </MBadge>
            </div>
            <MCardDescription>{item.description}</MCardDescription>
          </MCardHeader>
          <MCardContent className="flex-1" />
          <MCardFooter className="mt-auto">
            <MButton m="text" className="px-0" type="button">
              了解详情
            </MButton>
          </MCardFooter>
        </MCard>
      ))}
    </div>
  )
}
