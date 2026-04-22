import * as React from "react"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

function MAvatar({
  className,
  ...props
}: React.ComponentProps<typeof Avatar>) {
  return (
    <Avatar
      className={cn("ring-2 ring-m-outline/25 ring-offset-2 ring-offset-m-surface", className)}
      {...props}
    />
  )
}

const MAvatarImage = AvatarImage
const MAvatarFallback = AvatarFallback
const MAvatarBadge = AvatarBadge
const MAvatarGroup = AvatarGroup
const MAvatarGroupCount = AvatarGroupCount

export {
  MAvatar,
  MAvatarBadge,
  MAvatarFallback,
  MAvatarGroup,
  MAvatarGroupCount,
  MAvatarImage,
}
