import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react"
import type { ChatMessage, Group } from "@/lib/types"
import {
  CURRENT_USER_ID,
  GROUPS,
  INITIAL_MESSAGES,
  MEMBERS,
} from "@/lib/mock-data"

interface ChatContextValue {
  groups: typeof GROUPS
  members: typeof MEMBERS
  currentUserId: string
  activeGroupId: string
  setActiveGroupId: (id: string) => void
  /** 当前群的消息 */
  messages: ChatMessage[]
  /** 正在“思考”的 agent id 集合 */
  typingAgentIds: string[]
  sendMessage: (content: string, mentions: string[]) => void
  getMember: (id: string) => (typeof MEMBERS)[number] | undefined
  /** 某个群的最近一条消息 */
  getLastMessage: (groupId: string) => ChatMessage | undefined
  /** 创建新项目群聊 */
  createGroup: (input: {
    name: string
    description: string
    memberIds: string[]
  }) => void
  /** 更新某个群的成员列表 */
  updateGroupMembers: (groupId: string, memberIds: string[]) => void
}

const ChatContext = createContext<ChatContextValue | null>(null)

/** 根据被 @ 的 agent 生成一条模拟回复 */
function buildAgentReply(agentId: string, groupId: string): ChatMessage {
  const member = MEMBERS.find((m) => m.id === agentId)
  const role = member?.role
  const replyMap: Record<string, string> = {
    admin: "收到，我来协调资源并把任务分派给合适的成员。",
    leader: "明白，我先把这个需求拆解成可执行的子任务，稍后同步进度。",
    coder: "好的，我开始实现这部分功能，完成后会把代码贴到群里。",
    tester: "我会针对这个改动补充测试用例，确保覆盖边界情况。",
    docs: "我来同步更新相关文档，保持和最新实现一致。",
  }
  return {
    id: `m-${Date.now()}-${agentId}`,
    groupId,
    senderId: agentId,
    type: "text",
    content: replyMap[role ?? ""] ?? "收到，正在处理。",
    timestamp: Date.now(),
    taskStatus: role === "coder" ? "running" : undefined,
  }
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [groups, setGroups] = useState<Group[]>(GROUPS)
  const [allMessages, setAllMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [activeGroupId, setActiveGroupId] = useState<string>(GROUPS[0].id)
  const [typingAgentIds, setTypingAgentIds] = useState<string[]>([])
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const getMember = useCallback(
    (id: string) => MEMBERS.find((m) => m.id === id),
    [],
  )

  const getLastMessage = useCallback(
    (groupId: string) => {
      const list = allMessages.filter((m) => m.groupId === groupId)
      return list[list.length - 1]
    },
    [allMessages],
  )

  const messages = useMemo(
    () => allMessages.filter((m) => m.groupId === activeGroupId),
    [allMessages, activeGroupId],
  )

  const sendMessage = useCallback(
    (content: string, mentions: string[]) => {
      const groupId = activeGroupId
      const userMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        groupId,
        senderId: CURRENT_USER_ID,
        type: "text",
        content,
        timestamp: Date.now(),
        mentions,
      }
      setAllMessages((prev) => [...prev, userMsg])

      // 仅对被 @ 的 agent 触发模拟回复
      const targets = mentions.filter((id) => id !== CURRENT_USER_ID)
      if (targets.length === 0) return

      setTypingAgentIds((prev) => [...new Set([...prev, ...targets])])

      targets.forEach((agentId, index) => {
        const delay = 1200 + index * 900 + Math.random() * 800
        const t = setTimeout(() => {
          setAllMessages((prev) => [...prev, buildAgentReply(agentId, groupId)])
          setTypingAgentIds((prev) => prev.filter((id) => id !== agentId))
        }, delay)
        timers.current.push(t)
      })
    },
    [activeGroupId],
  )

  const createGroup = useCallback(
    (input: { name: string; description: string; memberIds: string[] }) => {
      const id = `group-${Date.now()}`
      // 确保当前用户始终在群里
      const memberIds = [...new Set([CURRENT_USER_ID, ...input.memberIds])]
      const newGroup: Group = {
        id,
        name: input.name,
        description: input.description,
        memberIds,
        progress: 0,
      }
      setGroups((prev) => [...prev, newGroup])

      const agentCount = memberIds.filter((m) => m !== CURRENT_USER_ID).length
      const systemMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        groupId: id,
        senderId: "agent-admin",
        type: "system",
        content: `项目「${input.name}」已创建，已分配 ${agentCount} 个智能体加入协作。`,
        timestamp: Date.now(),
      }
      setAllMessages((prev) => [...prev, systemMsg])
      setActiveGroupId(id)
    },
    [],
  )

  const updateGroupMembers = useCallback(
    (groupId: string, memberIds: string[]) => {
      const ids = [...new Set([CURRENT_USER_ID, ...memberIds])]
      setGroups((prev) =>
        prev.map((g) => (g.id === groupId ? { ...g, memberIds: ids } : g)),
      )
    },
    [],
  )

  const value: ChatContextValue = {
    groups,
    members: MEMBERS,
    currentUserId: CURRENT_USER_ID,
    activeGroupId,
    setActiveGroupId,
    messages,
    typingAgentIds,
    sendMessage,
    getMember,
    getLastMessage,
    createGroup,
    updateGroupMembers,
  }

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export function useChat() {
  const ctx = useContext(ChatContext)
  if (!ctx) throw new Error("useChat 必须在 ChatProvider 内使用")
  return ctx
}
