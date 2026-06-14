import { cn } from "@/lib/utils"
import { ROLE_CONFIG, STATUS_CONFIG } from "@/lib/role-config"
import type { Member } from "@/lib/types"
import { RoleAvatar } from "@/components/role-avatar"
import { Checkbox } from "@/components/ui/checkbox"

interface AgentSelectorProps {
  /** 可选的智能体（不含当前用户） */
  agents: Member[]
  selectedIds: string[]
  onToggle: (id: string) => void
}

/** 多选智能体列表，按角色展示头像/标签/能力，供创建群与成员管理复用 */
export function AgentSelector({ agents, selectedIds, onToggle }: AgentSelectorProps) {
  return (
    <div className="flex flex-col gap-1">
      {agents.map((agent) => {
        const roleConfig = ROLE_CONFIG[agent.role]
        const checked = selectedIds.includes(agent.id)
        return (
          <label
            key={agent.id}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors",
              checked
                ? "border-primary/50 bg-accent"
                : "border-border hover:bg-accent/50",
            )}
          >
            <Checkbox
              checked={checked}
              onCheckedChange={() => onToggle(agent.id)}
              aria-label={`选择 ${agent.name}`}
            />
            <RoleAvatar
              name={agent.name}
              role={agent.role}
              status={agent.status}
              size="md"
              showStatus
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-sm font-medium text-foreground">
                  {agent.name}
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
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {STATUS_CONFIG[agent.status].label} · {agent.capabilities.join(" / ")}
              </p>
            </div>
          </label>
        )
      })}
    </div>
  )
}
