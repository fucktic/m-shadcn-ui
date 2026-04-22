# M3 组件与 `m-shadcn-ui` 覆盖对照

本文档依据 [Material 3 — Components 总览](https://m3.material.io/components) 中的**全部分类与条目**做映射，并说明本库在「**形态 / 变体 / 状态**」上的落点与**刻意未**单独封装的部分。  

**方法说明（重要）**  

- 官方站点按组件拆子页（*overview / specs* 等），含动画时长、可访问性、密度等细项，**本仓库不声称**对每页的每一张规格图、每一条 token 做机器扫描或逐行核对。  
- 下列「功能/样式」列的是各组件在 M3 文档中**常见**的区分维度；实现列对应本仓库的 `M*` 或 `ui/*` 组合方式。  
- 若需与规范 **100% 对齐某一条**（如特定轨道宽度、动效曲线），请对照相应子页的 *Specs* 在业务层微调类名或 CSS 变量。

---

## 1. Buttons（[索引](https://m3.material.io/components) 中 Buttons 区）

| M3 组件 | 功能 / 典型样式变体 | 本库 | 覆盖说明 |
|--------|---------------------|------|----------|
| [Button groups](https://m3.material.io/components/button-groups) | 成组、关联交互、可 split/connected | `MButtonGroup` | 提供 `spaced` / `linked` 布局；与规范中**复杂成组+拆分**的每一种组合**未一一对照**。 |
| [Buttons](https://m3.material.io/components/buttons) | Filled / Filled tonal / Outlined / Text / Elevation；尺寸；图标+文案；状态：hover/pressed/focus/disabled | `MButton`（`m` 映射多类） | 用 shadcn `Button` + 状态层与圆角/阴影，**不保证**与规范中**每一档高度/字重**一致。 |
| [Extended FAB](https://m3.material.io/components/extended-fab) | 大中小、图标+标签 | `MExtendedFab` | 有 `size` 阶梯；**动效/最小触控区**以通用 `min-h` 为准。 |
| [FAB menu](https://m3.material.io/components/fab-menu) | 主 FAB 展开、子操作堆叠/标签 | `MFabMenu` 及子件 | 简化 **speed dial** 行为；**与规范动效/间距完全一致**需自行加强。 |
| [FAB](https://m3.material.io/components/floating-action-button) | 大中小、无扩展 | `MFab` | 同上。 |
| [Icon buttons](https://m3.material.io/components/icon-buttons) | Standard / Filled / Tonal / Outlined；尺寸 40/48 等 | `MIconButton` | `iconSize` sm/md/lg 近似**常用 dp**；**非**规范逐 token。 |
| [Segmented buttons](https://m3.material.io/components/segmented-buttons) | 单选/多选、with icon / 无、宽度 | `MSegmentedButton` = `MToggleGroup` 别名 | 与 Radix 切换组绑定；**外观**在 `m-toggle-group` 中 M3 化，**未**单独实现 M3 文档里**全部**细粒度规格。 |
| [Split button](https://m3.material.io/components/split-button) | 主段+菜单、变体+分隔 | `MSplitButton` | 已按整组圆角/阴影/分隔线对齐[概述](https://m3.material.io/components/split-button/overview)思路；**密度/焦点整组**可继续增强。 |

---

## 2. Date & time pickers

| M3 组件 | 功能 / 典型样式 | 本库 | 覆盖说明 |
|--------|----------------|------|----------|
| [Date pickers](https://m3.material.io/components/date-pickers) | 单日/范围/输入+日历 | — | **未**接 `react-day-picker` 等，无 `MDateField`。需 `shadcn add calendar` 后再做 `M` 层。 |
| [Time pickers](https://m3.material.io/components/time-pickers) | 时钟/输入式 | — | **未**封装。 |

---

## 3. Loading & progress

| M3 组件 | 功能 / 典型样式 | 本库 | 覆盖说明 |
|--------|----------------|------|----------|
| [Loading indicator](https://m3.material.io/components/loading-indicator) | 圆形 四档/品牌色/容器上 | `MLoadingIndicator` 包 `Spinner` | 尺寸档**近似**；**非**对规范每档直径逐像素。 |
| [Progress indicators](https://m3.material.io/components/progress-indicators) | 线性/圆形、确定/不确定、缓冲 | `MProgress`（线性）、`MCircularProgress`（**确定**环形，SVG） | 不确定圆环用 `MLoadingIndicator`；**缓冲/阶梯**等未做。 |

---

## 4. Navigation

| M3 组件 | 功能 / 典型样式 | 本库 | 覆盖说明 |
|--------|----------------|------|----------|
| [Navigation bar](https://m3.material.io/components/navigation-bar) | 3–5 目的地、图标+标签、选态 | `MNavigationBar` | 行为型 API；**与规范图标尺寸/动效一一一致**需对照子页。 |
| [Navigation drawer](https://m3.material.io/components/navigation-drawer) | 标准/模态/永久；列表+标题 | `MNavigationDrawer`（= `MSheet` + 默认侧栏内容宽/内边距）+ `MList` 等 | **永久/桌面持续展开**的 drawer 与 M3 仍不同，多为模态式 Sheet。 |
| [Navigation rail](https://m3.material.io/components/navigation-rail) | 窄栏、可/badge | `MNavigationRail` | 简化；**可扩展槽位**等未全部暴露。 |

---

## 5. Sheets

| M3 组件 | 功能 / 典型样式 | 本库 | 覆盖说明 |
|--------|----------------|------|----------|
| [Bottom sheets](https://m3.material.io/components/bottom-sheets) | 模态/持久、拖拽、高度 | `MBottomSheet`（vaul）、`MSheet`（Radix） | 两套路并存；**与 M3 拖拽/锚点**差异见各库行为。 |
| [Side sheets](https://m3.material.io/components/side-sheets) | 自侧缘滑入 | `MSheetContent` `side` | 样式 M3 化于 `m-sheet`；**功能**为 Radix Sheet。 |

---

## 6. All other components

| M3 组件 | 功能 / 典型样式 | 本库 | 覆盖说明 |
|--------|----------------|------|----------|
| [App bars](https://m3.material.io/components/app-bars) | 顶栏、大中小、滚动行为 | `MAppBar` | 静态布局+槽位；**滚动折叠**等未内建。 |
| [Badges](https://m3.material.io/components/badges) | 数字/小圆点/大 | `MBadge` | 基于 shadcn。 |
| [Cards](https://m3.material.io/components/cards) | 海拔、可操作、头图 | `MCard` | `elevation` 映射 `shadow-m-*`；**可翻转等**无。 |
| [Carousel](https://m3.material.io/components/carousel) | 多页、控制、hero | `MCarousel` | 仅 **scroll-snap** 轻量壳；**非** M3+Embla 的完整 spec。 |
| [Checkbox](https://m3.material.io/components/checkbox) | 三态/错误/密度 | `MCheckbox` | 同 Radix+样式。 |
| [Chips](https://m3.material.io/components/chips) | Assist / Filter / Input / Suggestion 等 | `MChip` | `variant` 映射若干；**与规范 chip 子类型 1:1 命名**有取舍。 |
| [Dialogs](https://m3.material.io/components/dialogs) | 全屏/可滚动/按钮顺序 | `MDialog` | 标准 shadcn 对话框+皮肤。 |
| [Divider](https://m3.material.io/components/divider) | 横/纵、inset、decorative | `MDivider`、`MSeparator` | 可设 `orientation`。 |
| [Lists](https://m3.material.io/components/lists) | 单多行、头像、元数据 | `MList` / `MListItem` | 简化**一行形态**；**多行+副标题+尾图标**的每一种 list item 变体**未**穷举。 |
| [Menus](https://m3.material.io/components/menus) | 级联、checkbox/radio 项 | `MDropdownMenu` | 覆盖主要形态。 |
| [Radio button](https://m3.material.io/components/radio-button) | 组/字段 | `MRadioGroup` 等 | 有。 |
| [Search](https://m3.material.io/components/search) | 全宽/全屏、预测 | `MSearchField` | **搜索栏+图标**；**全屏/预测**未单独封装。 |
| [Sliders](https://m3.material.io/components/sliders) | 连续/离散/范围 | `MSlider` | 随 Radix。 |
| [Snackbar](https://m3.material.io/components/snackbar) | 单条/操作/堆叠 | `MToaster` + `toast` | 用 sonner；**与 M3 时长/行为**有差异。 |
| [Switch](https://m3.material.io/components/switch) | 开关+标签 | `MSwitch` | 有。 |
| [Tabs](https://m3.material.io/components/tabs) | 可滚动/图标/secondary | `MTabs` | 常见 tab 条+面板。 |
| [Text fields](https://m3.material.io/components/text-fields) | Filled/Outlined/错误/hint/前缀 | `MTextField`、`MTextarea` | **M3 两种容器形态**有取向但未逐条对 spec 表。 |
| [Toolbars](https://m3.material.io/components/toolbars) | 底/顶、滚动、overflow 菜单 | `MToolbar`（`placement`：顶/底/行内 + `role="toolbar"`） | **滚动收缩、overflow 成「更多」菜单**未内建。 |
| [Tooltips](https://m3.material.io/components/tooltips) | 富文/可交互 | `MTooltip` | 与 Radix 一致+样式。 |

### 6.1 与「全部组件」列表并列的其它 shadcn 原语（无单独 M3 名）

本库另有：`MTable`、`MBreadcrumb`、`MAccordion`、`MHoverCard`、`MSelect`、`MPopover`、`MCollapsible` 等，**不在**上述 M3 顶级导航的逐条名里一一重复，但可通过同一套 `m-shadcn` 令牌与 `M*` 皮肤使用。

---

## 7. 结论与维护方式

- 官方 [Components](https://m3.material.io/components) 目录已在本文件 **逐条**列出并映射；**子页内的每一项规格**（动效、尺寸表、可访问性）**未**在仓库内以机器方式「扫描」为代码。  
- 增加或收紧某一 M3 子能力时：在本表更新对应行，并优先在 `src/components/m` 增加/修改 **薄封装**；重依赖能力（**日期/时间/图表** 等）先评估是否 `shadcn add` 再包一层 `M*`。  
- 若你方有「必须」对齐的**具体 spec 条目**（可贴子页+段落），可据此开任务逐项关闭缺口。  
- **每次改动后的代码健康检查**（在仓库根执行）：`npm run build` + `npm run lint`；M 层应统一用 `@/components/ui/...` 与 `@/lib/utils`，避免 `../../lib` 与 `../ui` 混用，以免路径别名在消费方与本地不一致时出错。  
- **主色/辅色定制**：在引用方只改 `--m-primary-seed`；`--m-secondary`、`--m-tertiary`、on-* 与容器的自动计算见 [USAGE.md 主题节](./USAGE.md#品牌主色与辅色tailwind-v4-theme--相对色)（**非** Material Theme Builder 的 MCT 1:1，而是 CSS 相对色近似）。

---

*文档版本随仓库更新；M3 官网若有目录调整，以 [m3.material.io/components](https://m3.material.io/components) 为准。*
