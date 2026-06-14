import { useMemo, useRef, useState } from "react"
import { Send } from "lucide-react"
import { cn } from "@/lib/utils"
import { useChat } from "@/lib/chat-store"
import { ROLE_CONFIG } from "@/lib/role-config"
import { RoleAvatar } from "@/components/role-avatar"
import { Button } from "@/components/ui/button"

export function MessageInput() {
  const { groups, activeGroupId, members, sendMessage } = useChat()
  const [text, setText] = useState("")
  const [showMentions, setShowMentions] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const group = groups.find((g) => g.id === activeGroupId)
  const mentionableMembers = useMemo(
    () =>
      members.filter(
        (m) => group?.memberIds.includes(m.id) && m.role !== "user",
      ),
    [members, group],
  )

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const value = e.target.value
    setText(value)
    // 末尾输入 @ 时打开提及菜单
    setShowMentions(/@[^\s@]*$/.test(value))
  }

  function insertMention(name: string) {
    const next = text.replace(/@[^\s@]*$/, `@${name} `)
    setText(next)
    setShowMentions(false)
    inputRef.current?.focus()
  }

  function handleSend() {
    const content = text.trim()
    if (!content) return
    // 解析 @名字 -> 成员 id
    const mentionedNames = [...content.matchAll(/@([^\s@]+)/g)].map((m) => m[1])
    const mentions = members
      .filter((m) => mentionedNames.includes(m.name))
      .map((m) => m.id)
    sendMessage(content, mentions)
    setText("")
    setShowMentions(false)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="relative border-t border-border bg-card px-4 py-3">
      {showMentions && mentionableMembers.length > 0 && (
        <div className="absolute bottom-full left-4 mb-2 w-64 overflow-hidden rounded-lg border border-border bg-popover shadow-lg">
          <div className="border-b border-border px-3 py-1.5 text-xs text-muted-foreground">
            提及成员
          </div>
          {mentionableMembers.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => insertMention(m.name)}
              className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-accent"
            >
              <RoleAvatar name={m.name} role={m.role} size="sm" />
              <span className="text-sm text-popover-foreground">{m.name}</span>
              <span
                className={cn(
                  "ml-auto rounded px-1.5 py-0.5 text-[10px]",
                  ROLE_CONFIG[m.role].badgeClass,
                )}
              >
                {ROLE_CONFIG[m.role].label}
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="flex items-end gap-2">
        <textarea
          ref={inputRef}
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder="输入消息，使用 @ 提及智能体并触发回复…"
          className="max-h-32 min-h-[40px] flex-1 resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring"
        />
        <Button
          type="button"
          onClick={handleSend}
          disabled={!text.trim()}
          size="icon"
          className="h-10 w-10 shrink-0"
        >
          <Send className="h-4 w-4" />
          <span className="sr-only">发送</span>
        </Button>
      </div>
      <p className="mt-1.5 text-[11px] text-muted-foreground">
        Enter 发送 · Shift + Enter 换行 · @ 提及成员
      </p>
    </div>
  )
}
