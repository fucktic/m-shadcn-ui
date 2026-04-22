# m-shadcn-ui 使用说明

本文档说明如何安装、配置主题与令牌，并给出各 M 组件分类的用途与最小示例。设计取向与 [Material 3](https://m3.material.io/) 在表面层级、主色与动效上对齐；具体 API 以 TypeScript 导出的类型为准。

**与 [M3 组件总览](https://m3.material.io/components) 的逐项对照与「未实现/部分实现」说明**见 [M3-COVERAGE.md](./M3-COVERAGE.md)（官方目录**全量**列出；**各子页 specs/动效**未声称用工具逐条自动爬取）。

## 安装与入口

```bash
npm install m-shadcn-ui
```

在应用入口引入预编译样式（由 Tailwind CSS v4 从本仓库的 `m-shadcn.css` 生成，含 M 主题变量与 `m-*` 工具类）：

```ts
import "m-shadcn-ui/styles.css"
```

在组件中从包根命名空间导入 M 层组件与工具：

```tsx
import {
  MButton,
  MCard,
  MTextField,
  MToaster,
  toast,
  cn,
  MTooltipProvider,
} from "m-shadcn-ui"
```

（按需在上方列表中加入 `MIconButton`、`MSearchField`、`MAppBar`、`MBottomSheet` 等。）

- **`cn`**：合并 `clsx` 与 `tailwind-merge`，与 shadcn 习惯一致。  
- **样式来源**：`styles.css` 仅覆盖仓库 `src` 在构建时扫描到的类名。若你的应用**自行编写**新的 Tailwind 类（例如为页面布局再写 `grid-cols-3`），需在本仓库的用法之外单独配置 Tailwind，使 `@source` 包含你的业务源码；可参照仓库内 [examples/m3-playground/src/app.css](../examples/m3-playground/src/app.css)（在 monorepo 中 `import` 共享的 [src/styles/m-shadcn.core.css](../src/styles/m-shadcn.core.css) 并扩展 `@source`）。

## 主题、明暗与 Toaster

### 品牌主色与辅色（Tailwind v4 `@theme` + 相对色）

在业务项目的全局 CSS（在引入 `m-shadcn` 的 token **之后**或**同一文件**里，覆写**一个**变量即可；不必手写辅色/容器/对比色）：

```css
@import "m-shadcn-ui/styles.css";

:root {
  /* 唯一必填的品牌源色；可写 oklch / #hex 等浏览器能解析的 <color> */
  --m-primary-seed: oklch(0.52 0.19 250);
}
```

**自动派生**（定义在 [m-shadcn.core.css](../src/styles/m-shadcn.core.css)，使用 `oklch(from …)` 与 `color-mix(in oklch, …)`，并在 `@theme inline` 里注册为 Tailwind 颜色）包括但不限于：

- `--m-primary`、`--m-on-primary`、`--m-primary-container`、`--m-on-primary-container`  
- `--m-secondary`、`--m-on-secondary`、`--m-tertiary`、`--m-on-tertiary`（M3 角色向：同主 hue 的层次与色相微偏）  
- `--m-surface-tint`：整页极浅主色染（`body` 默认 `bg-m-surface-tint`）  
- shadcn 语义色 `--primary`、`--accent` 等与 M 映射同步  

暗色在 `.dark` 下**仍读同一** `--m-primary-seed`，将 `--m-primary` 提亮并反转 on-primary 等，接近 M3 暗色面规范。

**可选覆盖**（当自动对比度不够时）：`--m-on-primary-override`、`--m-on-primary-container-override`、`--m-on-secondary-override`、`--m-on-tertiary-override`。

> 与 Google HCT/动态取色算法不同，本库为**纯 CSS、零运行时**的近似，便于在任意宿主项目里换主色；若需与 Material Theme Builder 完全一致，可导出 token 后替换对应变量。

### CSS 与类名

| 能力 | 说明 |
|------|------|
| 品牌/辅色 | `text-m-primary`、`bg-m-secondary`、`bg-m-tertiary`，及 `m-on-*` 系列（见上表变量） |
| 表面/背景 | `bg-m-surface`、`bg-m-surface-tint`、`bg-m-surface-container` |
| 海拔 | `shadow-m-0`、`shadow-m-1`、`shadow-m-2` |
| 圆角 | `rounded-m-md`、`rounded-3xl` 等，及 `rounded-m-xs` … `rounded-m-xl` |
| 轮廓 | `border-m-outline/40`、文本 `text-m-on-surface` |
| 态层与字段 | 工具类 `m-prominent-surface`、`m-text-field-chrome`（1.5px 轮廓+焦点环）、`m-field-label`（`group-focus-within` 时主色）、`m-list-item-surface`（列表行 hover/按压/焦点环）等 |

根元素使用 `.dark` 时切换为暗色令牌（`src/styles/m-shadcn.core.css` 中 `.dark` 块）。在 React 中常用 `next-themes` 的 `ThemeProvider` 包一层，并设 `attribute="class"`，以便与 Snackbar/Toast 等子树一致。

### MToaster 与 `toast`

`MToaster` 基于 `sonner`，建议在应用根与页面内容同层挂载，并从同一模块再导出 `toast`：

```tsx
import { MToaster, toast, MTooltipProvider } from "m-shadcn-ui"

function App() {
  return (
    <MTooltipProvider>
      <main>…</main>
      <MToaster position="top-center" richColors />
    </MTooltipProvider>
  )
}
```

`Toaster` 内部会读 `useTheme`；若已使用 `next-themes` 的 `ThemeProvider`，明暗将与应用一致。纯 CSR 应用可不接 Provider，此时默认为 `system` 行为。

## 按分类的 M 组件

以下与根目录 [README.md](../README.md) 列表一致，便于检索；每类可配合下方示例与 [m3-playground 的 showcase](../examples/m3-playground/src/showcase/) 使用。

- **基础 / 操作** — `MButton`（`m` 取 `filled` | `tonal` | `outlined` | `text` | `elevated` | `destructive`）、`MIconButton`、`MButtonGroup`、`MSplitButton`（[M3 split button](https://m3.material.io/components/split-button/overview)：`m` 各变体下整组单重阴影/圆角、主段与箭头条段间细分隔线、尺寸 `default` / `sm` / `lg`）、`MChip`（`MChipLabel` / `MChipIcon`）、`MFab`、`MExtendedFab`、`MFabMenu`（`MFabMenuTrigger` / `MFabMenuContent` / `MFabMenuAction`）。  
- **容器** — `MCard` 及 `MCardHeader` / `MCardTitle` / `MCardDescription` / `MCardContent` / `MCardFooter` / `MCardAction`；`elevation` 0–2 映射为无阴影与 `shadow-m-1` / `shadow-m-2`。  
- **表单** — `MTextField`、`MTextarea`、`MSearchField`（`type="search"` 的搜索条）、`MSwitch`、`MCheckbox`、`MRadioGroup` 系列、`MSelect` 系列，以及 `MSlider`。  
- **弹层 / 反馈** — `MDialog*`、`MSheet*`、`MNavigationDrawer*`（侧栏，基于 `MSheet`）、`MBottomSheet*`（基于 vaul 的 `Drawer`）、`MDropdownMenu*`、`MPopover*`、`MToaster` 与 `toast`。  
- **提示 / 状态** — `MTooltip*`（根节点需 `MTooltipProvider`）、`MAlert` / `MAlertTitle` / `MAlertDescription`（`variant`：`default` | `success` | `warning` | `destructive`；正文同色为 `foreground`，底为状态色透明叠、边框与左图标为状态纯色，大圆角与轻阴影；成/警用 `--m-state-success` / `--m-state-warning`）、`MProgress`、`MCircularProgress`（确定环形）、`MLoadingIndicator`（`Spinner` 封装）、`MAvatar*`、`MBadge`、`MSkeleton`。  
- **折叠 / 切换** — `MAccordion*`、`MCollapsible*`、`MHoverCard*`、`MToggle` / `MToggleGroup` / `MToggleGroupItem`；`MSegmentedButton` / `MSegmentedButtonItem` 与上者同型，为 M3「分段按钮」的命名别名。  
- **导航 / 数据** — `MAppBar`、`MToolbar`、`MNavigationBar`、`MNavigationRail`、`MNavigationMenu*`（主导航/下拉 megamenu 结构，见 [Radix 文档](https://www.radix-ui.com/primitives/docs/components/navigation-menu)）、`MCarousel` / `MCarouselItem`（无 Embla 的 snap 轮播壳）、`MTabs*`、`MBreadcrumb*`、`MTable*`、`MList` / `MListItem`、`MSeparator` / `MDivider`（M3 色偏的独立分隔线）。

### 顶栏、搜索、底部导航（示意）

```tsx
import { Home, Menu, User } from "lucide-react"
import { MAppBar, MIconButton, MNavigationBar, MSearchField } from "m-shadcn-ui"
import { useState } from "react"

function Shell() {
  const [v, setV] = useState("a")
  return (
    <div className="flex min-h-40 flex-col">
      <MAppBar
        title="应用"
        leading={(
          <MIconButton type="button" m="text" aria-label="打开菜单">
            <Menu className="size-5" />
          </MIconButton>
        )}
      />
      <div className="p-3">
        <MSearchField id="q" placeholder="搜索" />
      </div>
      <MNavigationBar
        className="mt-auto"
        items={[
          { value: "a", label: "首页", icon: <Home className="size-6" /> },
          { value: "b", label: "我的", icon: <User className="size-6" /> },
        ]}
        value={v}
        onValueChange={setV}
      />
    </div>
  )
}
```

### 底部动作面板（vaul / MBottomSheet）

```tsx
import {
  MBottomSheet,
  MBottomSheetContent,
  MBottomSheetHeader,
  MBottomSheetTitle,
  MBottomSheetTrigger,
  MButton,
} from "m-shadcn-ui"
import { useState } from "react"

function SheetDemo() {
  const [open, setOpen] = useState(false)
  return (
    <MBottomSheet open={open} onOpenChange={setOpen} direction="bottom">
      <MBottomSheetTrigger asChild>
        <MButton m="outlined" type="button">打开</MButton>
      </MBottomSheetTrigger>
      <MBottomSheetContent>
        <MBottomSheetHeader>
          <MBottomSheetTitle>标题</MBottomSheetTitle>
        </MBottomSheetHeader>
        <MButton m="tonal" className="mt-2 w-full" type="button" onClick={() => setOpen(false)}>
          关闭
        </MButton>
      </MBottomSheetContent>
    </MBottomSheet>
  )
}
```

**按钮示例：**

```tsx
import { MButton } from "m-shadcn-ui"

<MButton m="filled" type="button">主操作</MButton>
<MButton m="outlined" type="button">次操作</MButton>
```

**卡片与文字场示例：**

```tsx
import { MButton, MCard, MCardContent, MCardHeader, MCardTitle, MTextField } from "m-shadcn-ui"

<MCard>
  <MCardHeader>
    <MCardTitle>标题</MCardTitle>
  </MCardHeader>
  <MCardContent className="space-y-4">
    <MTextField id="x" label="名称" />
    <MButton m="tonal" type="button">保存</MButton>
  </MCardContent>
</MCard>
```

## 宫格布局（不导出 MGrid）

本库**不**提供单独的 `MGrid` 组件。页面宫格用 CSS Grid 与 M 的间距、圆角和卡片组合即可。完整可运行实现见 [GridPage.tsx](../examples/m3-playground/src/GridPage.tsx)。下面为可直接拷贝的缩减片段：

```tsx
import { MBadge, MButton, MCard, MCardContent, MCardDescription, MCardFooter, MCardHeader, MCardTitle } from "m-shadcn-ui"

export function GridPage() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
      <MCard elevation={1} className="flex flex-col" role="listitem">
        <MCardHeader>
          <div className="flex items-start justify-between gap-2">
            <MCardTitle>项目标题</MCardTitle>
            <MBadge variant="secondary">标签</MBadge>
          </div>
          <MCardDescription>与 M3 卡片表面、海拔一致的说明文案。</MCardDescription>
        </MCardHeader>
        <MCardContent className="flex-1" />
        <MCardFooter>
          <MButton m="text" className="px-0" type="button">了解详情</MButton>
        </MCardFooter>
      </MCard>
    </div>
  )
}
```

响应式列与 `gap-4` 可随设计栅格调整；`MCard` 的 `elevation` 与 `rounded-3xl` 样式体现「卡片自地上抬起」的层级。

## 与完整 M3 的边界

[Material 3 组件](https://m3.material.io/components) 中需 **强依赖** 日历、时间轴、重轮播/图表 等的部分，本包未一律单独封装为 `M*`；可先在应用侧用 shadcn 原语或业务组件实现，再复用本库的 `m-shadcn-ui/styles.css` 中的 `--m-*` 变量与 `m-text-field-chrome` 等类名，保持表面一致。

## 相关链接

- 可交互示例（本仓库内）：[examples/m3-playground](../examples/m3-playground/) — 根目录 `npm run dev:example`（需已安装依赖；首次在消费方用 `file:../..` 链本地包时，请先于仓库根执行 `npm run build` 生成 `dist`）。[ComponentShowcase.tsx](../examples/m3-playground/src/ComponentShowcase.tsx) 按块组合全部 M 层组件（[showcase/](../examples/m3-playground/src/showcase/) 下分文件）；[GridPage.tsx](../examples/m3-playground/src/GridPage.tsx) 为宫格卡片布局。根节点需配置 `MToaster` 与 `MTooltipProvider`（本示例的 `App` 中已加）。  
- 发布说明、脚本与未默认纳入的 shadcn 原语，见 [README.md](../README.md)。
