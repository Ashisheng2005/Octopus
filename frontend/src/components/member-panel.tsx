import { useState } from "react"
import { Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { useChat } from "@/lib/chat-store"
import { ROLE_CONFIG, STATUS_CONFIG } from "@/lib/role-config"
import type { AgentRole, Member } from "@/lib/types"
import { RoleAvatar } from "@/components/role-avatar"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const GROUP_ORDER: { roles: AgentRole[]; title: string }[] = [
  { roles: ["admin"], title: "管理员" },
  { roles: ["leader"], title: "项目组长" },
  { roles: ["coder", "tester", "docs"], title: "执行成员" },
]

export function MemberPanel() {
  const { groups, activeGroupId, members } = useChat()
  const [open, setOpen] = useState(false)
  const group = groups.find((g) => g.id === activeGroupId)
  if (!group) return null

  const groupMembers = members.filter(
    (m) => group.memberIds.includes(m.id) && m.role !== "user",
  )
  const onlineCount = groupMembers.filter((m) => m.status !== "offline").length

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          />
        }
      >
        <Users className="h-3.5 w-3.5" />
        {groupMembers.length} 名成员
      </SheetTrigger>

      <SheetContent side="right" className="w-72 bg-sidebar p-0">
        <SheetHeader className="border-b border-border px-4 py-4 text-left">
          <SheetTitle className="text-sm text-sidebar-foreground">群成员</SheetTitle>
          <SheetDescription className="text-xs">
            {onlineCount} 在线 · 共 {groupMembers.length} 个智能体
          </SheetDescription>
        </SheetHeader>

        <div className="overflow-y-auto px-3 py-3">
          {GROUP_ORDER.map(({ roles, title }) => {
            const list = groupMembers.filter((m) => roles.includes(m.role))
            if (list.length === 0) return null
            return (
              <div key={title} className="mb-4">
                <span className="px-2 text-xs font-medium text-muted-foreground">
                  {title} · {list.length}
                </span>
                <div className="mt-1.5 flex flex-col gap-0.5">
                  {list.map((m) => (
                    <MemberItem key={m.id} member={m} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </SheetContent>
    </Sheet>
  )
}

function MemberItem({ member }: { member: Member }) {
  const roleConfig = ROLE_CONFIG[member.role]
  return (
    <div className="flex items-start gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-sidebar-accent/50">
      <RoleAvatar
        name={member.name}
        role={member.role}
        status={member.status}
        size="md"
        showStatus
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-medium text-sidebar-foreground">
            {member.name}
          </span>
          <span
            className={cn(
              "shrink-0 rounded px-1 py-0.5 text-[10px] font-medium",
              roleConfig.badgeClass,
            )}
          >
            {roleConfig.label}
          </span>
        </div>
        {member.currentTask ? (
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {member.status === "busy" ? "正在：" : ""}
            {member.currentTask}
          </p>
        ) : (
          <p className="mt-0.5 text-xs text-muted-foreground">
            {STATUS_CONFIG[member.status].label}
          </p>
        )}
      </div>
    </div>
  )
}
