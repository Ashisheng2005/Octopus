import { Paperclip } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ChatMessage, Member } from "@/lib/types"
import { ROLE_CONFIG, TASK_STATUS_CONFIG } from "@/lib/role-config"
import { formatTime } from "@/lib/format-time"
import { RoleAvatar } from "@/components/role-avatar"
import { CodeBlock } from "@/components/code-block"

interface MessageBubbleProps {
  message: ChatMessage
  sender: Member
  isOwn: boolean
  getMemberName: (id: string) => string
}

/** 高亮文本中的 @提及 */
function renderContent(content: string) {
  const parts = content.split(/(@[^\s@]+)/g)
  return parts.map((part, i) =>
    part.startsWith("@") ? (
      <span key={i} className="font-medium text-primary">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

export function MessageBubble({ message, sender, isOwn }: MessageBubbleProps) {
  // 系统消息居中显示
  if (message.type === "system") {
    return (
      <div className="my-2 flex justify-center">
        <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
          {message.content}
        </span>
      </div>
    )
  }

  const roleConfig = ROLE_CONFIG[sender.role]

  return (
    <div className={cn("flex gap-3 px-4 py-2", isOwn && "flex-row-reverse")}>
      <RoleAvatar name={sender.name} role={sender.role} size="md" />

      <div className={cn("flex min-w-0 max-w-[78%] flex-col", isOwn && "items-end")}>
        <div className={cn("mb-1 flex items-baseline gap-2", isOwn && "flex-row-reverse")}>
          <span className="text-sm font-medium text-foreground">{sender.name}</span>
          {!isOwn && (
            <span
              className={cn(
                "rounded px-1.5 py-0.5 text-[10px] font-medium",
                roleConfig.badgeClass,
              )}
            >
              {roleConfig.label}
            </span>
          )}
          <span className="text-xs text-muted-foreground">
            {formatTime(message.timestamp)}
          </span>
        </div>

        <div
          className={cn(
            "rounded-2xl px-3 py-2 text-sm leading-relaxed",
            isOwn
              ? "rounded-tr-sm bg-primary text-primary-foreground"
              : "rounded-tl-sm bg-card text-card-foreground",
          )}
        >
          {message.type === "code" ? (
            <CodeBlock
              code={message.content}
              language={message.language}
              artifact={message.artifact}
            />
          ) : (
            <p className="whitespace-pre-wrap break-words">
              {renderContent(message.content)}
            </p>
          )}

          {message.artifact && message.type !== "code" && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Paperclip className="h-3 w-3" />
              {message.artifact}
            </div>
          )}
        </div>

        {message.taskStatus && (
          <span
            className={cn(
              "mt-1 inline-flex w-fit rounded px-1.5 py-0.5 text-[10px] font-medium",
              TASK_STATUS_CONFIG[message.taskStatus].className,
            )}
          >
            {TASK_STATUS_CONFIG[message.taskStatus].label}
          </span>
        )}
      </div>
    </div>
  )
}
