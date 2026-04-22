# M3 示例（m3-playground）

在本地演示 [Material 3 风格](https://m3.material.io/) 取向的顶栏、主题切换、宫格卡片与 `MToaster` 等。样式入口复用仓库存根处的 `m-shadcn.core.css`（与发布包中令牌一致），并在 [src/app.css](src/app.css) 内对库源码与本示例做双 `@source`，从而可在页面中安全使用任意 Tailwind 工具类。

## 前置条件

在仓库**根目录**已安装依赖。首次运行或拉取后若 `m-shadcn-ui` 的 `dist` 不存在，请先执行：

```bash
npm run build
```

## 开发

在仓库根目录执行（npm workspaces）：

```bash
npm run dev:example
```

或在 `examples/m3-playground` 中：

```bash
npm run dev
```

Vite 开发服务器默认指向本包；`package.json` 中通过 `m-shadcn-ui: "file:../.."` 链接到根包。

## 生产构建

在根目录执行：

```bash
npm run build:example
```

## 与文档的关系

使用说明、令牌表与宫格布局文档片段见 [docs/USAGE.md](../../docs/USAGE.md)。`M` 层组件的完整展示见 [src/ComponentShowcase.tsx](src/ComponentShowcase.tsx) 与 [src/showcase/](src/showcase/)。
