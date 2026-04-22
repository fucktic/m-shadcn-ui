import { useState } from "react"
import { Home, Menu, MoreHorizontal, Search, User, Users } from "lucide-react"
import {
  MAccordion,
  MAccordionContent,
  MAccordionItem,
  MAccordionTrigger,
  MAppBar,
  MAvatar,
  MAvatarBadge,
  MAvatarFallback,
  MAvatarGroup,
  MAvatarGroupCount,
  MAvatarImage,
  MBreadcrumb,
  MButton,
  MBreadcrumbEllipsis,
  MBreadcrumbItem,
  MBreadcrumbLink,
  MBreadcrumbList,
  MBreadcrumbPage,
  MBreadcrumbSeparator,
  MCard,
  MCardContent,
  MCardDescription,
  MCardHeader,
  MCardTitle,
  MCarousel,
  MCarouselItem,
  MCollapsible,
  MCollapsibleContent,
  MCollapsibleTrigger,
  MDivider,
  MIconButton,
  MList,
  MListItem,
  MNavigationBar,
  MNavigationMenu,
  MNavigationMenuContent,
  MNavigationMenuItem,
  MNavigationMenuLink,
  MNavigationMenuList,
  MNavigationMenuTrigger,
  MNavigationRail,
  MSearchField,
  MSeparator,
  MToolbar,
  MTable,
  MTableBody,
  MTableCaption,
  MTableCell,
  MTableFooter,
  MTableHead,
  MTableHeader,
  MTableRow,
  MTabs,
  MTabsContent,
  MTabsList,
  MTabsTrigger,
} from "m-shadcn-ui"

const navBarDemo = [
  { value: "home", label: "首页", icon: <Home className="size-6" /> },
  { value: "search", label: "搜索", icon: <Search className="size-6" /> },
  { value: "profile", label: "我的", icon: <User className="size-6" /> },
] as const

const navRailDemo = [
  { value: "a", label: "首页", icon: <Home className="size-5" /> },
  { value: "b", label: "联系人", icon: <Users className="size-5" /> },
  { value: "c", label: "更多", icon: <MoreHorizontal className="size-5" /> },
] as const

export function ContentAndNavShowcase() {
  const [nav, setNav] = useState<string>("home")
  const [rail, setRail] = useState<string>("a")

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-medium tracking-tight">内容与导航</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          MAppBar、MToolbar、MSearchField、MCarousel、MDivider、MNavigationMenu、MNavigationDrawer、MNavigationBar、MNavigationRail、
          MAccordion、MCollapsible、MList、MAvatar、MBreadcrumb、MTabs、MTable、MSeparator
        </p>
      </div>

      <MCard>
        <MCardHeader>
          <MCardTitle>MAppBar / MSearchField / MCarousel / MDivider</MCardTitle>
          <MCardDescription>与 MSeparator 并列时，<code className="text-xs">MDivider</code> 更偏 M3 轮廓色
          </MCardDescription>
        </MCardHeader>
        <MCardContent className="space-y-4">
          <MAppBar
            leading={(
              <MIconButton type="button" m="text" aria-label="打开菜单" className="shrink-0 text-m-on-surface">
                <Menu className="size-5" />
              </MIconButton>
            )}
            title="页面标题"
            trailing={(
              <MIconButton type="button" m="text" aria-label="个人" className="shrink-0 text-m-on-surface">
                <User className="size-5" />
              </MIconButton>
            )}
            className="rounded-m-md border border-m-outline/20"
          />
          <MToolbar placement="top" className="rounded-m-md max-w-2xl border border-m-outline/20">
            <MButton m="text" className="px-2" type="button" size="sm">
              分享
            </MButton>
            <MButton m="text" className="px-2" type="button" size="sm">
              更多
            </MButton>
          </MToolbar>
          <MSearchField id="demo-search" className="max-w-md" placeholder="在示例中搜索" />
          <div>
            <p className="text-muted-foreground mb-2 text-sm">MCarousel（横向滑屏）</p>
            <MCarousel className="-mx-1 max-w-md rounded-m-md" aria-label="轮播图">
              <MCarouselItem className="pl-1">
                <div className="bg-m-surface-container flex h-24 items-center justify-center rounded-m-md border border-m-outline/20 text-sm">
                  1
                </div>
              </MCarouselItem>
              <MCarouselItem>
                <div className="bg-m-surface-container flex h-24 items-center justify-center rounded-m-md border border-m-outline/20 text-sm">
                  2
                </div>
              </MCarouselItem>
              <MCarouselItem className="pr-1">
                <div className="bg-m-surface-container flex h-24 items-center justify-center rounded-m-md border border-m-outline/20 text-sm">
                  3
                </div>
              </MCarouselItem>
            </MCarousel>
          </div>
          <div className="max-w-sm space-y-2">
            <p className="text-sm">MDivider</p>
            <MDivider />
            <p className="text-sm">下一块</p>
          </div>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MNavigationRail / MNavigationBar</MCardTitle>
        </MCardHeader>
        <MCardContent>
          <div className="border-m-outline/30 flex h-72 min-h-0 max-w-2xl flex-col overflow-hidden rounded-m-md border sm:flex-row">
            <MNavigationRail
              items={[...navRailDemo]}
              value={rail}
              onValueChange={setRail}
            />
            <div className="text-muted-foreground flex min-w-0 flex-1 items-center justify-center p-3 text-sm">
              主内容区（rail: {rail}）
            </div>
          </div>
          <MNavigationBar
            className="mt-3 max-w-2xl rounded-m-md"
            items={[...navBarDemo]}
            value={nav}
            onValueChange={setNav}
          />
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MNavigationMenu</MCardTitle>
          <MCardDescription>与 Radix 导航结构一致，样式叠 M3 化</MCardDescription>
        </MCardHeader>
        <MCardContent className="w-full max-w-2xl overflow-x-auto">
          <MNavigationMenu className="w-max max-w-full justify-start" viewport>
            <MNavigationMenuList>
              <MNavigationMenuItem>
                <MNavigationMenuTrigger>产品</MNavigationMenuTrigger>
                <MNavigationMenuContent>
                  <ul className="grid w-[min(20rem,90vw)] gap-0 p-0">
                    <li>
                      <MNavigationMenuLink asChild>
                        <a href="#nav-demo-1" className="no-underline">
                          子页面一
                        </a>
                      </MNavigationMenuLink>
                    </li>
                    <li>
                      <MNavigationMenuLink asChild>
                        <a href="#nav-demo-2" className="no-underline">
                          子页面二
                        </a>
                      </MNavigationMenuLink>
                    </li>
                  </ul>
                </MNavigationMenuContent>
              </MNavigationMenuItem>
              <MNavigationMenuItem>
                <MNavigationMenuLink className="inline-flex" href="https://m3.material.io" target="_blank" rel="noreferrer">
                  M3
                </MNavigationMenuLink>
              </MNavigationMenuItem>
            </MNavigationMenuList>
          </MNavigationMenu>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MAccordion</MCardTitle>
        </MCardHeader>
        <MCardContent>
          <MAccordion type="single" collapsible className="w-full max-w-md">
            <MAccordionItem value="a">
              <MAccordionTrigger>折叠项一</MAccordionTrigger>
              <MAccordionContent>MAccordionContent 文本</MAccordionContent>
            </MAccordionItem>
            <MAccordionItem value="b">
              <MAccordionTrigger>折叠项二</MAccordionTrigger>
              <MAccordionContent>更多内容</MAccordionContent>
            </MAccordionItem>
          </MAccordion>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MCollapsible</MCardTitle>
        </MCardHeader>
        <MCardContent>
          <MCollapsible className="w-full max-w-md space-y-2">
            <div className="flex items-center justify-between gap-4">
              <h4 className="text-sm font-medium">可折叠区</h4>
              <MCollapsibleTrigger className="text-m-primary text-sm">切换</MCollapsibleTrigger>
            </div>
            <MCollapsibleContent className="text-muted-foreground text-sm">MCollapsibleContent</MCollapsibleContent>
          </MCollapsible>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MList / MListItem</MCardTitle>
        </MCardHeader>
        <MCardContent>
          <MList className="w-full max-w-sm">
            <MListItem showSeparator>第一行</MListItem>
            <MListItem showSeparator>第二行</MListItem>
            <MListItem>第三行</MListItem>
          </MList>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MSeparator</MCardTitle>
        </MCardHeader>
        <MCardContent className="max-w-sm space-y-2">
          <p className="text-sm">上方区块</p>
          <MSeparator />
          <p className="text-sm">下方区块</p>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MAvatar</MCardTitle>
        </MCardHeader>
        <MCardContent className="space-y-4">
          <div className="flex items-end gap-3">
            <MAvatar>
              <MAvatarImage src="https://github.com/shadcn.png" alt="示例" />
              <MAvatarFallback>UI</MAvatarFallback>
              <MAvatarBadge className="bg-primary" />
            </MAvatar>
            <MAvatar>
              <MAvatarFallback>AB</MAvatarFallback>
            </MAvatar>
          </div>
          <MAvatarGroup>
            <MAvatar>
              <MAvatarFallback>甲</MAvatarFallback>
            </MAvatar>
            <MAvatar>
              <MAvatarFallback>乙</MAvatarFallback>
            </MAvatar>
            <MAvatarGroupCount>+2</MAvatarGroupCount>
          </MAvatarGroup>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MBreadcrumb</MCardTitle>
        </MCardHeader>
        <MCardContent className="space-y-4">
          <MBreadcrumb>
            <MBreadcrumbList>
              <MBreadcrumbItem>
                <MBreadcrumbLink href="#">首页</MBreadcrumbLink>
              </MBreadcrumbItem>
              <MBreadcrumbSeparator />
              <MBreadcrumbItem>
                <MBreadcrumbPage>当前</MBreadcrumbPage>
              </MBreadcrumbItem>
            </MBreadcrumbList>
          </MBreadcrumb>
          <MBreadcrumb>
            <MBreadcrumbList>
              <MBreadcrumbItem>
                <MBreadcrumbLink href="#">A</MBreadcrumbLink>
              </MBreadcrumbItem>
              <MBreadcrumbSeparator />
              <MBreadcrumbItem>
                <MBreadcrumbEllipsis />
              </MBreadcrumbItem>
              <MBreadcrumbSeparator />
              <MBreadcrumbItem>
                <MBreadcrumbPage>Z</MBreadcrumbPage>
              </MBreadcrumbItem>
            </MBreadcrumbList>
          </MBreadcrumb>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MTabs</MCardTitle>
        </MCardHeader>
        <MCardContent>
          <MTabs defaultValue="a" className="w-full max-w-md">
            <MTabsList>
              <MTabsTrigger value="a">标签一</MTabsTrigger>
              <MTabsTrigger value="b">标签二</MTabsTrigger>
            </MTabsList>
            <div className="pt-4">
              <MTabsContent value="a" className="text-sm">
                MTabsContent 一
              </MTabsContent>
              <MTabsContent value="b" className="text-sm">
                MTabsContent 二
              </MTabsContent>
            </div>
          </MTabs>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MTable</MCardTitle>
        </MCardHeader>
        <MCardContent className="overflow-x-auto">
          <MTable>
            <MTableCaption>MTableCaption 示例</MTableCaption>
            <MTableHeader>
              <MTableRow>
                <MTableHead>名称</MTableHead>
                <MTableHead>状态</MTableHead>
              </MTableRow>
            </MTableHeader>
            <MTableBody>
              <MTableRow>
                <MTableCell>Alpha</MTableCell>
                <MTableCell>完成</MTableCell>
              </MTableRow>
              <MTableRow>
                <MTableCell>Beta</MTableCell>
                <MTableCell>进行中</MTableCell>
              </MTableRow>
            </MTableBody>
            <MTableFooter>
              <MTableRow>
                <MTableCell colSpan={2}>MTableFooter 汇总行</MTableCell>
              </MTableRow>
            </MTableFooter>
          </MTable>
        </MCardContent>
      </MCard>
    </div>
  )
}
