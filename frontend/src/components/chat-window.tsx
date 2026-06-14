import { useEffect, useRef } from "react"
import { Hash } from "lucide-react"
import { useChat } from "@/lib/chat-store"
import { MessageBubble } from "@/components/message-bubble"
import { TypingIndicator } from "@/components/typing-indicator"
import { MessageInput } from "@/components/message-input"
import { MemberPanel } from "@/components/member-panel"

export function ChatWindow() {
  const {
    groups,
    activeGroupId,
    messages,
    typingAgentIds,
    currentUserId,
    getMember,
  } = useChat()

  const scrollRef = useRef<HTMLDivElement>(null)
  const group = groups.find((g) => g.id === activeGroupId)

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    })
  }, [messages, typingAgentIds])

  if (!group) return null

  return (
    <div className="flex min-w-0 flex-1 flex-col bg-background">
      {/* 群聊头部 */}
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Hash className="h-4 w-4 text-muted-foreground" />
          <div>
            <h2 className="text-sm font-semibold text-foreground">{group.name}</h2>
            <p className="text-xs text-muted-foreground">{group.description}</p>
          </div>
        </div>
        <MemberPanel />
      </header>

      {/* 消息列表 */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto py-3">
        {messages.map((message) => {
          const sender = getMember(message.senderId)
          if (!sender) return null
          return (
            <MessageBubble
              key={message.id}
              message={message}
              sender={sender}
              isOwn={message.senderId === currentUserId}
              getMemberName={(id) => getMember(id)?.name ?? ""}
            />
          )
        })}

        {typingAgentIds.map((id) => {
          const member = getMember(id)
          if (!member) return null
          return <TypingIndicator key={id} member={member} />
        })}
      </div>

      <MessageInput />
    </div>
  )
}
