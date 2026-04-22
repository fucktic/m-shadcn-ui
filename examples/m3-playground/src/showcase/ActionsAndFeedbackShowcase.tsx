import {
  AlertCircle,
  Bold,
  CheckCircle2,
  Info,
  Italic,
  Menu,
  Pencil,
  Plus,
  Share2,
  TriangleAlert,
} from "lucide-react"
import {
  MAlert,
  MAlertDescription,
  MAlertTitle,
  MBadge,
  MButton,
  MButtonGroup,
  MCard,
  MCardAction,
  MCardContent,
  MCardDescription,
  MCardHeader,
  MCardTitle,
  MChip,
  MChipLabel,
  MExtendedFab,
  MFab,
  MFabMenu,
  MFabMenuAction,
  MFabMenuContent,
  MFabMenuTrigger,
  MIconButton,
  MLoadingIndicator,
  MCircularProgress,
  MProgress,
  MSkeleton,
  MSegmentedButton,
  MSegmentedButtonItem,
  MSplitButton,
  MToggle,
  MToggleGroup,
  MToggleGroupItem,
  toast,
} from "m-shadcn-ui"

const mButtonKinds = [
  "filled",
  "tonal",
  "outlined",
  "text",
  "elevated",
  "destructive",
] as const

export function ActionsAndFeedbackShowcase() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-medium tracking-tight">操作与反馈</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          MButton、MIconButton、MButtonGroup、MSplitButton、MChip、MFab、MExtendedFab、MFabMenu、MLoadingIndicator、
          MToggle、MToggleGroup、MSegmentedButton、MBadge、MAlert、MProgress、MCircularProgress、MSkeleton、toast
        </p>
      </div>

      <MCard>
        <MCardHeader>
          <MCardTitle>MButton</MCardTitle>
          <MCardDescription>
            属性 <code className="text-xs">m</code> 控制变体
          </MCardDescription>
          <MCardAction>
            <MButton m="text" className="shrink-0" type="button">
              MCardAction
            </MButton>
          </MCardAction>
        </MCardHeader>
        <MCardContent className="flex flex-wrap gap-3">
          {mButtonKinds.map((k) => (
            <MButton key={k} m={k} type="button">
              {k}
            </MButton>
          ))}
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MFab</MCardTitle>
        </MCardHeader>
        <MCardContent className="flex flex-wrap items-center gap-4">
          <MFab type="button" aria-label="添加">
            <Plus />
          </MFab>
          <MFab type="button" size="small" aria-label="添加小">
            <Plus />
          </MFab>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MIconButton / MButtonGroup / MExtendedFab / MFabMenu</MCardTitle>
        </MCardHeader>
        <MCardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <MIconButton type="button" m="outlined" aria-label="菜单">
              <Menu />
            </MIconButton>
            <MIconButton type="button" m="tonal" iconSize="sm" aria-label="分享">
              <Share2 />
            </MIconButton>
            <MButtonGroup className="items-center" mode="spaced">
              <MButton m="outlined" type="button" size="sm">
                取消
              </MButton>
              <MButton m="filled" type="button" size="sm">
                确定
              </MButton>
            </MButtonGroup>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <MExtendedFab type="button">
              <Pencil className="size-6" />
              <span>编辑</span>
            </MExtendedFab>
            <div className="flex min-h-24 items-end">
              <MFabMenu>
                <MFabMenuContent>
                  <MFabMenuAction
                    onSelect={() => {
                      toast("动作一")
                    }}
                  >
                    <MFab type="button" size="small" aria-label="子 1">
                      <Share2 className="size-5" />
                    </MFab>
                  </MFabMenuAction>
                  <MFabMenuAction
                    onSelect={() => {
                      toast("动作二")
                    }}
                  >
                    <MFab type="button" size="small" aria-label="子 2">
                      <Pencil className="size-5" />
                    </MFab>
                  </MFabMenuAction>
                </MFabMenuContent>
                <MFabMenuTrigger asChild>
                  <MFab type="button" aria-label="展开">
                    <Plus />
                  </MFab>
                </MFabMenuTrigger>
              </MFabMenu>
            </div>
          </div>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MSplitButton / MChip / MLoadingIndicator</MCardTitle>
          <MCardDescription>
            Split 整组一重阴影、段间细线，对齐{" "}
            <a
              className="text-m-primary font-medium underline-offset-2 hover:underline"
              href="https://m3.material.io/components/split-button/overview"
              target="_blank"
              rel="noreferrer"
            >
              M3 split button
            </a>
          </MCardDescription>
        </MCardHeader>
        <MCardContent className="flex flex-col flex-wrap gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-2">
            <span className="text-muted-foreground text-xs">filled</span>
            <MSplitButton
              m="filled"
              main="保存"
              items={[
                {
                  id: "save-as",
                  label: "另存为…",
                  onSelect: () => {
                    void toast("另存为")
                  },
                },
                {
                  id: "export",
                  label: "导出",
                  onSelect: () => {
                    void toast("导出")
                  },
                },
              ]}
              type="button"
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-muted-foreground text-xs">outlined</span>
            <MSplitButton
              m="outlined"
              main="另存为"
              items={[
                {
                  id: "t-pdf",
                  label: "PDF",
                  onSelect: () => {
                    void toast("PDF")
                  },
                },
                {
                  id: "t-csv",
                  label: "CSV",
                  onSelect: () => {
                    void toast("CSV")
                  },
                },
              ]}
              type="button"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <MChip>
              <MChipLabel>assist</MChipLabel>
            </MChip>
            <MChip variant="filter" data-active="true" tabIndex={0} role="button">
              <MChipLabel>filter</MChipLabel>
            </MChip>
            <MChip variant="suggestion">
              <MChipLabel>suggestion</MChipLabel>
            </MChip>
          </div>
          <div className="flex items-center gap-3">
            <MLoadingIndicator size="sm" />
            <MLoadingIndicator size="md" />
            <MLoadingIndicator size="lg" />
          </div>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MToggle / MToggleGroup / MSegmentedButton</MCardTitle>
        </MCardHeader>
        <MCardContent className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm">MSegmented</span>
            <MSegmentedButton type="single" defaultValue="a" aria-label="视图">
              <MSegmentedButtonItem value="a" aria-label="日">
                日
              </MSegmentedButtonItem>
              <MSegmentedButtonItem value="b" aria-label="周">
                周
              </MSegmentedButtonItem>
            </MSegmentedButton>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm">MToggle</span>
            <MToggle aria-label="加粗" type="button">
              <Bold className="size-4" />
            </MToggle>
            <MToggle aria-label="斜体" type="button" defaultPressed>
              <Italic className="size-4" />
            </MToggle>
          </div>
          <MToggleGroup type="single" defaultValue="left" aria-label="对齐">
            <MToggleGroupItem value="left" aria-label="左">
              左
            </MToggleGroupItem>
            <MToggleGroupItem value="center" aria-label="中">
              中
            </MToggleGroupItem>
            <MToggleGroupItem value="right" aria-label="右">
              右
            </MToggleGroupItem>
          </MToggleGroup>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MBadge</MCardTitle>
        </MCardHeader>
        <MCardContent className="flex flex-wrap gap-2">
          <MBadge>默认</MBadge>
          <MBadge variant="secondary">secondary</MBadge>
          <MBadge variant="outline">outline</MBadge>
          <MBadge variant="destructive">destructive</MBadge>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MAlert</MCardTitle>
        </MCardHeader>
        <MCardContent className="max-w-2xl space-y-3">
          <MAlert>
            <Info aria-hidden className="size-4" />
            <MAlertTitle>提示</MAlertTitle>
            <MAlertDescription>
              正文与标题同为 surface 上的前景色；底为主色透明叠、描边与图标为主色。首子节点为图标时启用左图右文版式。
            </MAlertDescription>
          </MAlert>
          <MAlert variant="success">
            <CheckCircle2 aria-hidden className="size-4" />
            <MAlertTitle>已保存</MAlertTitle>
            <MAlertDescription>成功态：绿描边/图标 + 绿透明底，字色与其它变体一致。</MAlertDescription>
          </MAlert>
          <MAlert variant="warning">
            <TriangleAlert aria-hidden className="size-4" />
            <MAlertTitle>注意</MAlertTitle>
            <MAlertDescription>注意态：琥珀描边/图标 + 琥珀透明底。</MAlertDescription>
          </MAlert>
          <MAlert variant="destructive">
            <AlertCircle aria-hidden className="size-4" />
            <MAlertTitle>错误</MAlertTitle>
            <MAlertDescription>错误态：红描边/图标 + 红透明底。</MAlertDescription>
          </MAlert>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MProgress / MCircularProgress</MCardTitle>
        </MCardHeader>
        <MCardContent className="flex max-w-sm flex-col gap-4">
          <MProgress value={45} />
          <div className="text-muted-foreground flex items-end gap-4 text-sm">
            <div className="flex flex-col items-center gap-1">
              <MCircularProgress value={60} size="sm" />
              <span>sm 60%</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <MCircularProgress value={45} size="md" />
              <span>md 45%</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <MCircularProgress value={90} size="lg" />
              <span>lg 90%</span>
            </div>
          </div>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MSkeleton</MCardTitle>
        </MCardHeader>
        <MCardContent className="space-y-2">
          <div className="flex items-center gap-3">
            <MSkeleton className="size-12 rounded-full" />
            <div className="space-y-2">
              <MSkeleton className="h-4 w-40" />
              <MSkeleton className="h-3 w-28" />
            </div>
          </div>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MToaster / toast</MCardTitle>
          <MCardDescription>根节点已挂 MToaster</MCardDescription>
        </MCardHeader>
        <MCardContent className="flex flex-wrap gap-3">
          <MButton
            m="filled"
            type="button"
            onClick={() => toast.success("已保存", { description: "sonner" })}
          >
            成功
          </MButton>
          <MButton m="outlined" type="button" onClick={() => toast("提示")}>
            普通
          </MButton>
          <MButton
            m="tonal"
            type="button"
            onClick={() => toast.error("错误", { description: "说明" })}
          >
            错误
          </MButton>
        </MCardContent>
      </MCard>
    </div>
  )
}
