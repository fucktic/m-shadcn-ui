# m-shadcn-ui

**组件库**（非应用）：`src/components/ui` 为 **shadcn CLI 生成/更新** 的原语；视觉与 Material 风格在 `src/components/m` 组合。样式由 **Tailwind CSS v4** 预编译为 `dist/m-shadcn.css`，可在 **SPA 与 SSR** 中使用。

## 构建

```bash
npm run build
```

产物：`dist/index.js`、`dist/index.d.ts`、`dist/m-shadcn.css`。

## 使用方

```bash
npm install m-shadcn-ui
```

```ts
import "m-shadcn-ui/styles.css"
```

```tsx
import { MButton, MCard, MTextField, MToaster, toast, cn } from "m-shadcn-ui"
```

- **使用文档**：[docs/USAGE.md](docs/USAGE.md)（安装、主题与令牌、`MToaster` / `next-themes`、各组件分类与**宫格布局**示例代码）。  
- **M3 官方目录 → 本库对照**：[docs/M3-COVERAGE.md](docs/M3-COVERAGE.md)（按 [m3.material.io/components](https://m3.material.io/components) 全表逐条映射与缺口说明，**非**对每页规格图做机器级「全扫」）。  
- **M3 交互示例**（本仓库内）：[examples/m3-playground](examples/m3-playground) — 根目录 `npm run dev:example` 启动，详见该目录 README；需本地开发时先 `npm run build` 以生成 `dist`。
- **主题/令牌（Tailwind v4 @theme + 单主色）**：在项目中只设 `--m-primary-seed`（`oklch` 或 `hex`），`--m-on-primary`、**辅色**（`m-secondary` / `m-tertiary` 等）与**容器/对比**由 [m-shadcn.core.css](src/styles/m-shadcn.core.css) 用 `oklch(from …)` / `color-mix` 派生，并挂到 `bg-m-*` / `text-m-*`；见 [docs/USAGE.md](docs/USAGE.md)「品牌主色与辅色」。另含 `m-text-field-chrome`、**Roboto** 字体栈等。预编译为 `dist/m-shadcn.css`。

### 已提供的 M 组件（按类）

- **基础 / 操作**：`MButton`、`MIconButton`、`MButtonGroup`、`MSplitButton`（M3 对外形 — 成组圆角/海拔与段间分隔，见[组件说明](https://m3.material.io/components/split-button/overview)）、`MChip`（`MChipLabel` 等）、`MFab`、`MExtendedFab`、`MFabMenu`（`MFabMenuTrigger` / `MFabMenuContent` / `MFabMenuAction`）
- **容器**：`MCard` 及 `MCardHeader` / `MCardTitle` 等
- **表单**：`MTextField`、`MTextarea`、`MSearchField`、`MSwitch`、`MCheckbox`、`MRadioGroup`、`MRadioGroupItem`、`MRadioField`、`MRadioItemRow`、`MSelect` 系列（`MSelectTrigger` / `MSelectContent` / `MSelectItem` 等，其余从包内与 `SelectValue` 等同名导出）
- **其他表单**：`MSlider`
- **弹层 / 反馈**：`MDialog*`、`MSheet*`、`MNavigationDrawer*`（侧栏导航，基于 `MSheet`）、`MBottomSheet*`（基于 [vaul](https://github.com/emilkowalski/vaul) 的 `Drawer`）、`MDropdownMenu*`、`MPopover*`、`MToaster` 与从 `m-toaster` 再导出的 `toast`
- **提示 / 状态**：`MTooltip` / `MTooltipContent` / `MTooltipProvider` / `MTooltipTrigger`（需在应用根包一层 `MTooltipProvider`）、`MAlert` / `MAlertTitle` / `MAlertDescription`、`MProgress`、`MCircularProgress`（确定环形）、`MLoadingIndicator`（`ui/spinner`）、`MAvatar*`（含 `MAvatarGroup` 等）、`MBadge`、`MSkeleton`
- **折叠 / 切换**：`MAccordion*`、`MCollapsible*`（原语 re-export）、`MHoverCard*`、`MToggle` / `MToggleGroup` / `MToggleGroupItem`、`MSegmentedButton` / `MSegmentedButtonItem`（与上者同实现，M3 命名）
- **导航 / 数据**：`MAppBar`、`MToolbar`、`MNavigationBar`、`MNavigationRail`、`MNavigationMenu*`（`MNavigationMenuTrigger` / `MNavigationMenuContent` 等，基于 `ui/navigation-menu`）、`MCarousel` / `MCarouselItem`（无 Embla 的 snap 容器）、`MTabs` / `MTabsList` / `MTabsTrigger` / `MTabsContent`、`MBreadcrumb*`、`MTable*`、`MList` / `MListItem`、`MSeparator` / `MDivider`（M3 色偏）
- **工具**：`cn`；样式辅助：`m-prominent-surface` 等（见 `m-shadcn.css`）

与 [M3 组件索引](https://m3.material.io/components) 中尚未单独封装的部分（如**日期/时间**、**富轮播/图表**、**时间线** 等）仍推荐通过 shadcn 原语或业务侧实现后再套 `m-*` 令牌与容器。

### 阶段 C（未默认纳入，需时再 `shadcn add`）

例如：`alert-dialog`、`calendar`、`input-otp`、`form` + `react-hook-form`、`command`、`menubar`、`pagination`、`resizable`、`chart` 等。`vaul` 已作为本包依赖，供 `ui/drawer` 与 `MBottomSheet` 使用。`ui/navigation-menu` 已存在并有 `MNavigationMenu*` 封装。纳入后在 `m/` 增加对应 M 层即可。

### 新增 shadcn 原语

在仓库内执行 `npx shadcn@latest add <name>`。勿直接手改已稳定的 `ui/` 业务逻辑；新增视觉请在 `m/` 中组合。`components.json` 已配置 Tailwind v4 与 `src/styles/m-shadcn.css`。

### Toaster 与主题（`MToaster` / `sonner`）

- `MToaster` 依赖的 `Toaster`（`ui/sonner`）使用 `next-themes` 的 `useTheme`。
- **推荐**：在应用根用 `next-themes` 的 `ThemeProvider` 包一层，使明暗与 Snackbar 一致。
- 纯 CSR 的 SPA 可不包 Provider，主题默认为 `system`。

## 脚本

- `npm run build`：打包 JS 与预编译 CSS  
- `npm run dev`：`tsup` 监听  
- `npm run dev:example`：启动 `examples/m3-playground`（Vite）  
- `npm run build:example`：构建 M3 示例为静态资源  
- `npm run lint`：ESLint
