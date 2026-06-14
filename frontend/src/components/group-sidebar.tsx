import { Cpu } from "lucide-react"
import { cn } from "@/lib/utils"
import { useChat } from "@/lib/chat-store"
import { ROLE_CONFIG } from "@/lib/role-config"

export function GroupSidebar() {
  const { groups, activeGroupId, setActiveGroupId, members, getLastMessage, getMember } =
    useChat()

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-sidebar">
      <div className="flex items-center gap-2 border-b border-border px-4 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Cpu className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold text-sidebar-foreground">
            Agent 集群协作
          </h1>
          <p className="truncate text-xs text-muted-foreground">多智能体项目群聊</p>
        </div>
      </div>

      <div className="px-3 pb-1 pt-3">
        <span className="text-xs font-medium text-muted-foreground">项目群聊</span>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 pb-3">
        {groups.map((group) => {
          const active = group.id === activeGroupId
          const onlineCount = group.memberIds.filter(
            (id) => members.find((m) => m.id === id)?.status !== "offline",
          ).length

          const last = getLastMessage(group.id)
          const lastSender = last ? getMember(last.senderId) : undefined
          let preview = "暂无消息"
          if (last) {
            const prefix =
              last.type === "system"
                ? ""
                : `${lastSender?.name ?? ""}：`
            const body =
              last.type === "code"
                ? `[代码] ${last.artifact ?? last.language ?? ""}`
                : last.content.replace(/\s+/g, " ")
            preview = `${prefix}${body}`
          }

          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setActiveGroupId(group.id)}
              className={cn(
                "mb-1 w-full rounded-lg px-3 py-2.5 text-left transition-colors",
                active
                  ? "bg-sidebar-accent"
                  : "hover:bg-sidebar-accent/50",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "truncate text-sm font-medium",
                    active ? "text-primary" : "text-sidebar-foreground",
                  )}
                >
                  {group.name}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {onlineCount}/{group.memberIds.length}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {preview}
              </p>

              {/* 成员角色色点 */}
              <div className="mt-2 flex items-center gap-1">
                {group.memberIds
                  .filter((id) => id !== "user-me")
                  .slice(0, 6)
                  .map((id) => {
                    const m = members.find((mm) => mm.id === id)
                    if (!m) return null
                    return (
                      <span
                        key={id}
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: ROLE_CONFIG[m.role].color }}
                      />
                    )
                  })}
              </div>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
