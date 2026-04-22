import {
  MCard,
  MCardContent,
  MCardDescription,
  MCardHeader,
  MCardTitle,
  MCheckbox,
  MRadioField,
  MRadioGroup,
  MRadioItemRow,
  MSelect,
  MSelectContent,
  MSelectItem,
  MSelectTrigger,
  MSlider,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
  MSwitch,
  MTextarea,
  MTextField,
  SelectValue,
} from "m-shadcn-ui"

export function FormsShowcase() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-medium tracking-tight">表单与选择</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          MTextField、MTextarea、MSwitch、MCheckbox、MSelect、MSlider、MRadioGroup 等
        </p>
      </div>

      <MCard>
        <MCardHeader>
          <MCardTitle>MTextField / MTextarea</MCardTitle>
        </MCardHeader>
        <MCardContent className="max-w-md space-y-6">
          <MTextField
            id="all-name"
            label="名称"
            placeholder="单行"
            autoComplete="off"
          />
          <MTextarea
            id="all-bio"
            label="简介"
            placeholder="多行"
            rows={3}
          />
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MSwitch / MCheckbox</MCardTitle>
        </MCardHeader>
        <MCardContent className="flex max-w-md flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <MSwitch id="all-notify" label="通知" defaultChecked />
          <MCheckbox id="all-agree" label="同意条款" />
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MSelect</MCardTitle>
          <MCardDescription>MSelectTrigger / MSelectContent / MSelectItem / SelectValue</MCardDescription>
        </MCardHeader>
        <MCardContent>
          <MSelect defaultValue="b">
            <MSelectTrigger className="w-[220px]">
              <SelectValue placeholder="选择" />
            </MSelectTrigger>
            <MSelectContent>
              <SelectGroup>
                <SelectLabel>组一</SelectLabel>
                <MSelectItem value="a">选项 A</MSelectItem>
                <MSelectItem value="b">选项 B</MSelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectLabel>组二</SelectLabel>
                <MSelectItem value="c">选项 C</MSelectItem>
              </SelectGroup>
            </MSelectContent>
          </MSelect>
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MSlider</MCardTitle>
        </MCardHeader>
        <MCardContent className="max-w-sm">
          <MSlider defaultValue={[40]} max={100} step={1} aria-label="音量" />
        </MCardContent>
      </MCard>

      <MCard>
        <MCardHeader>
          <MCardTitle>MRadioGroup</MCardTitle>
          <MCardDescription>MRadioField、MRadioItemRow、MRadioGroupItem</MCardDescription>
        </MCardHeader>
        <MCardContent className="max-w-md">
          <MRadioField id="all-plan" label="套餐">
            <MRadioGroup defaultValue="pro" className="gap-3">
              <MRadioItemRow value="free" id="all-free" label="免费" />
              <MRadioItemRow value="pro" id="all-pro" label="专业版" />
            </MRadioGroup>
          </MRadioField>
        </MCardContent>
      </MCard>
    </div>
  )
}
