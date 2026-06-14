import type { Member } from "@/lib/types"
import { RoleAvatar } from "@/components/role-avatar"

export function TypingIndicator({ member }: { member: Member }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2">
      <RoleAvatar name={member.name} role={member.role} size="md" />
      <div className="flex items-center gap-2 rounded-lg bg-card px-3 py-2.5">
        <span className="text-xs text-muted-foreground">{member.name} 正在思考</span>
        <span className="flex gap-1">
          <Dot delay="0ms" />
          <Dot delay="150ms" />
          <Dot delay="300ms" />
        </span>
      </div>
    </div>
  )
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground"
      style={{ animationDelay: delay }}
    />
  )
}
