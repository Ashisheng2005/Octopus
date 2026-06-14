import { cn } from "@/lib/utils"
import { ROLE_CONFIG, STATUS_CONFIG } from "@/lib/role-config"
import type { AgentRole, AgentStatus } from "@/lib/types"

interface RoleAvatarProps {
  name: string
  role: AgentRole
  status?: AgentStatus
  size?: "sm" | "md" | "lg"
  showStatus?: boolean
  className?: string
}

const sizeMap = {
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-10 w-10 text-sm",
}

export function RoleAvatar({
  name,
  role,
  status,
  size = "md",
  showStatus = false,
  className,
}: RoleAvatarProps) {
  const config = ROLE_CONFIG[role]
  const initial = name.slice(0, 1).toUpperCase()

  return (
    <div className={cn("relative shrink-0", className)}>
      <div
        className={cn(
          "flex items-center justify-center rounded-md font-semibold text-background",
          sizeMap[size],
        )}
        style={{ backgroundColor: config.color }}
        aria-hidden="true"
      >
        {initial}
      </div>
      {showStatus && status && (
        <span
          className={cn(
            "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card",
            STATUS_CONFIG[status].dotClass,
          )}
          aria-label={STATUS_CONFIG[status].label}
        />
      )}
    </div>
  )
}
