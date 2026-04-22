import { useState } from "react"
import {
  MBottomSheet,
  MBottomSheetContent,
  MBottomSheetDescription,
  MBottomSheetHeader,
  MBottomSheetTitle,
  MBottomSheetTrigger,
  MButton,
  MCard,
  MCardContent,
  MCardDescription,
  MCardHeader,
  MCardTitle,
  MDialog,
  MDialogContent,
  MDialogDescription,
  MDialogFooter,
  MDialogHeader,
  MDialogTitle,
  MDropdownMenu,
  MDropdownMenuCheckboxItem,
  MDropdownMenuContent,
  MDropdownMenuGroup,
  MDropdownMenuItem,
  MDropdownMenuLabel,
  MDropdownMenuRadioGroup,
  MDropdownMenuRadioItem,
  MDropdownMenuSeparator,
  MDropdownMenuShortcut,
  MDropdownMenuSub,
  MDropdownMenuSubContent,
  MDropdownMenuSubTrigger,
  MDropdownMenuTrigger,
  MHoverCard,
  MHoverCardContent,
  MHoverCardTrigger,
  MList,
  MListItem,
  MNavigationDrawer,
  MNavigationDrawerContent,
  MNavigationDrawerHeader,
  MNavigationDrawerTitle,
  MNavigationDrawerTrigger,
  MPopover,
  MPopoverContent,
  MPopoverDescription,
  MPopoverHeader,
  MPopoverTitle,
  MPopoverTrigger,
  MSheet,
  MSheetContent,
  MSheetDescription,
  MSheetHeader,
  MSheetTitle,
  MTooltip,
  MTooltipContent,
  MTooltipTrigger,
} from "m-shadcn-ui"
import { demoTriggerClassName } from "./demoTrigger"

export function OverlaysShowcase() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [bottomOpen, setBottomOpen] = useState(false)
  const [navDrawerOpen, setNavDrawerOpen] = useState(false)

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-medium tracking-tight">弹层与提示</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          MDialog、MSheet、MNavigationDrawer、MBottomSheet（vaul）、MDropdownMenu、MPopover、MHoverCard、MTooltip
        </p>
      </div>

      <MCard>
        <MCardHeader>
          <MCardTitle>MDialog</MCardTitle>
          <MCardDescription>受控 <code className="text-xs">open</code>，避免 MButton 与 asChild</MCardDescription>
        </MCardHeader>
        <MCardContent>
          <MDialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <MButton m="outlined" type="button" onClick={() => setDialogOpen(true)}>
              打开对话框
            </MButton>
            <MDialogContent>
              <MDialogHeader>
                <MDialogTitle>确认操作</MDialogTitle>
                <MDialogDescription>MDialog、MDialogHeader、MDialogFooter 等子组件</MDialogDescription>
              </MDialogHeader>
              <MDialogFooter className="gap-2 sm:justify-end">
                <MButton m="outlined" type="button" onClick={() => setDialogOpen(false)}>
                  取消
                </MButton>
                <MButton m="filled" type="button" onClick={() => setDialogOpen(false)}>
                  确定
                </MButton>
              </MDialogFooter>
            </MDialogContent>
          </MDialog>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MSheet</MCardTitle>
        </MCardHeader>
        <MCardContent>
          <MSheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <MButton m="outlined" type="button" onClick={() => setSheetOpen(true)}>
              打开底栏
            </MButton>
            <MSheetContent side="bottom" className="px-4 pb-6 sm:px-6">
              <MSheetHeader>
                <MSheetTitle>MSheet 示例</MSheetTitle>
                <MSheetDescription>自底部滑入，<code className="text-xs">side=&quot;bottom&quot;</code></MSheetDescription>
              </MSheetHeader>
              <MButton
                m="tonal"
                className="mt-4 w-full"
                type="button"
                onClick={() => setSheetOpen(false)}
              >
                关闭
              </MButton>
            </MSheetContent>
          </MSheet>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MNavigationDrawer</MCardTitle>
          <MCardDescription>
            自左侧（默认）的导航抽屉，基于 <code className="text-xs">MSheet</code>
          </MCardDescription>
        </MCardHeader>
        <MCardContent>
          <MNavigationDrawer open={navDrawerOpen} onOpenChange={setNavDrawerOpen}>
            <MNavigationDrawerTrigger asChild>
              <MButton m="outlined" type="button">
                打开导航抽屉
              </MButton>
            </MNavigationDrawerTrigger>
            <MNavigationDrawerContent>
              <MNavigationDrawerHeader className="border-b border-m-outline/20 p-4">
                <MNavigationDrawerTitle>导航</MNavigationDrawerTitle>
              </MNavigationDrawerHeader>
              <MList className="max-h-[min(50vh,20rem)] border-0">
                <MListItem>首页</MListItem>
                <MListItem>设置</MListItem>
                <MListItem>关于</MListItem>
              </MList>
            </MNavigationDrawerContent>
          </MNavigationDrawer>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MBottomSheet</MCardTitle>
          <MCardDescription>
            基于 vaul 的 <code className="text-xs">direction=&quot;bottom&quot;</code> 包装
          </MCardDescription>
        </MCardHeader>
        <MCardContent>
          <MBottomSheet open={bottomOpen} onOpenChange={setBottomOpen}>
            <MBottomSheetTrigger asChild>
              <MButton m="outlined" type="button">
                打开底部动作面板
              </MButton>
            </MBottomSheetTrigger>
            <MBottomSheetContent className="px-4 pb-6 sm:px-6">
              <MBottomSheetHeader>
                <MBottomSheetTitle>MBottomSheet</MBottomSheetTitle>
                <MBottomSheetDescription>适用于移动端底部抽屉（与 MSheet 的 Radix 实现并存）</MBottomSheetDescription>
              </MBottomSheetHeader>
              <MButton
                m="tonal"
                className="mt-4 w-full"
                type="button"
                onClick={() => setBottomOpen(false)}
              >
                关闭
              </MButton>
            </MBottomSheetContent>
          </MBottomSheet>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MDropdownMenu</MCardTitle>
        </MCardHeader>
        <MCardContent>
          <MDropdownMenu>
            <MDropdownMenuTrigger asChild>
              <button className={demoTriggerClassName} type="button">
                打开菜单
              </button>
            </MDropdownMenuTrigger>
            <MDropdownMenuContent>
              <MDropdownMenuLabel>标签</MDropdownMenuLabel>
              <MDropdownMenuGroup>
                <MDropdownMenuItem>项一</MDropdownMenuItem>
                <MDropdownMenuItem>
                  带快捷键
                  <MDropdownMenuShortcut>⌘K</MDropdownMenuShortcut>
                </MDropdownMenuItem>
              </MDropdownMenuGroup>
              <MDropdownMenuSeparator />
              <MDropdownMenuCheckboxItem defaultChecked>MDropdownMenuCheckboxItem</MDropdownMenuCheckboxItem>
              <MDropdownMenuSeparator />
              <MDropdownMenuRadioGroup defaultValue="r1">
                <MDropdownMenuRadioItem value="r1">单选一</MDropdownMenuRadioItem>
                <MDropdownMenuRadioItem value="r2">单选二</MDropdownMenuRadioItem>
              </MDropdownMenuRadioGroup>
              <MDropdownMenuSeparator />
              <MDropdownMenuSub>
                <MDropdownMenuSubTrigger>子菜单</MDropdownMenuSubTrigger>
                <MDropdownMenuSubContent>
                  <MDropdownMenuItem>子项 A</MDropdownMenuItem>
                  <MDropdownMenuItem>子项 B</MDropdownMenuItem>
                </MDropdownMenuSubContent>
              </MDropdownMenuSub>
            </MDropdownMenuContent>
          </MDropdownMenu>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MPopover</MCardTitle>
        </MCardHeader>
        <MCardContent>
          <MPopover>
            <MPopoverTrigger asChild>
              <button className={demoTriggerClassName} type="button">
                弹层
              </button>
            </MPopoverTrigger>
            <MPopoverContent>
              <MPopoverHeader>
                <MPopoverTitle>MPopover</MPopoverTitle>
                <MPopoverDescription>MPopoverHeader / MPopoverDescription</MPopoverDescription>
              </MPopoverHeader>
              <p className="text-sm">正文</p>
            </MPopoverContent>
          </MPopover>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MHoverCard</MCardTitle>
        </MCardHeader>
        <MCardContent>
          <MHoverCard>
            <MHoverCardTrigger asChild>
              <button className={demoTriggerClassName} type="button">
                悬停查看
              </button>
            </MHoverCardTrigger>
            <MHoverCardContent>MHoverCardContent 展开说明区域</MHoverCardContent>
          </MHoverCard>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MTooltip</MCardTitle>
        </MCardHeader>
        <MCardContent>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground text-sm">将指针移到按钮上</span>
            <MTooltip>
              <MTooltipTrigger asChild>
                <button className={demoTriggerClassName} type="button">
                  提示
                </button>
              </MTooltipTrigger>
              <MTooltipContent>MTooltipContent 说明文本</MTooltipContent>
            </MTooltip>
          </div>
        </MCardContent>
      </MCard>
    </div>
  )
}
